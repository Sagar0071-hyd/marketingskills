#!/usr/bin/env node

// Supports HF_KEY="key:secret" or separate HF_API_KEY + HF_API_SECRET
const HF_KEY = process.env.HF_KEY
const HF_API_KEY = process.env.HF_API_KEY
const HF_API_SECRET = process.env.HF_API_SECRET

let AUTH_HEADER
if (HF_KEY) {
  AUTH_HEADER = `Bearer ${HF_KEY}`
} else if (HF_API_KEY && HF_API_SECRET) {
  AUTH_HEADER = `Bearer ${HF_API_KEY}:${HF_API_SECRET}`
} else {
  console.error(JSON.stringify({ error: 'Set HF_KEY or both HF_API_KEY and HF_API_SECRET' }))
  process.exit(1)
}

const BASE_URL = 'https://cloud.higgsfield.ai'

async function api(method, path, body) {
  if (args['dry-run']) {
    return { _dry_run: true, method, url: `${BASE_URL}${path}`, body: body || undefined }
  }
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      'Authorization': AUTH_HEADER,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  const text = await res.text()
  try {
    return JSON.parse(text)
  } catch {
    return { status: res.status, body: text }
  }
}

function parseArgs(argv) {
  const result = { _: [] }
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg.startsWith('--')) {
      const key = arg.slice(2)
      const next = argv[i + 1]
      if (next && !next.startsWith('--')) {
        result[key] = next
        i++
      } else {
        result[key] = true
      }
    } else {
      result._.push(arg)
    }
  }
  return result
}

const args = parseArgs(process.argv.slice(2))
const [cmd, sub, ...rest] = args._

async function main() {
  let result

  switch (cmd) {
    case 'generate':
      switch (sub) {
        case 'image': {
          if (!args.prompt) { result = { error: '--prompt required' }; break }
          const body = { prompt: args.prompt }
          if (args.model) body.model = args.model
          if (args['aspect-ratio']) body.aspect_ratio = args['aspect-ratio']
          if (args.width) body.width = Number(args.width)
          if (args.height) body.height = Number(args.height)
          const model = args.model || 'seedream'
          result = await api('POST', `/bytedance/${model}/v4/text-to-image`, body)
          break
        }
        case 'video': {
          if (!args.prompt) { result = { error: '--prompt required' }; break }
          const body = { prompt: args.prompt }
          if (args.model) body.model = args.model
          if (args.duration) body.duration = Number(args.duration)
          if (args['image-url']) body.image_url = args['image-url']
          if (args['camera-move']) body.camera_move = args['camera-move']
          if (args['aspect-ratio']) body.aspect_ratio = args['aspect-ratio']
          const endpoint = args['image-url'] ? '/video/image-to-video' : '/video/text-to-video'
          result = await api('POST', endpoint, body)
          break
        }
        case 'status': {
          const requestId = rest[0] || args['request-id']
          if (!requestId) { result = { error: 'Request ID required: generate status <id>' }; break }
          result = await api('GET', `/requests/${requestId}`)
          break
        }
        default:
          result = { error: 'Unknown generate subcommand. Use: image, video, status' }
      }
      break

    case 'models':
      switch (sub) {
        case 'list':
          result = await api('GET', '/models')
          break
        case 'get': {
          const modelId = rest[0] || args.id
          if (!modelId) { result = { error: 'Model ID required: models get <id>' }; break }
          result = await api('GET', `/models/${modelId}`)
          break
        }
        default:
          result = { error: 'Unknown models subcommand. Use: list, get' }
      }
      break

    case 'account':
      switch (sub) {
        case 'balance':
          result = await api('GET', '/account/balance')
          break
        default:
          result = { error: 'Unknown account subcommand. Use: balance' }
      }
      break

    case 'soul-id':
      switch (sub) {
        case 'list':
          result = await api('GET', '/soul-ids')
          break
        case 'get': {
          const id = rest[0] || args.id
          if (!id) { result = { error: 'Soul ID required: soul-id get <id>' }; break }
          result = await api('GET', `/soul-ids/${id}`)
          break
        }
        case 'create': {
          if (!args.name) { result = { error: '--name required' }; break }
          const body = { name: args.name }
          if (args['image-urls']) {
            try { body.image_urls = JSON.parse(args['image-urls']) } catch {
              body.image_urls = args['image-urls'].split(',')
            }
          }
          result = await api('POST', '/soul-ids', body)
          break
        }
        case 'delete': {
          const id = rest[0] || args.id
          if (!id) { result = { error: 'Soul ID required: soul-id delete <id>' }; break }
          result = await api('DELETE', `/soul-ids/${id}`)
          break
        }
        default:
          result = { error: 'Unknown soul-id subcommand. Use: list, get, create, delete' }
      }
      break

    case 'requests':
      switch (sub) {
        case 'get': {
          const id = rest[0] || args.id
          if (!id) { result = { error: 'Request ID required: requests get <id>' }; break }
          result = await api('GET', `/requests/${id}`)
          break
        }
        case 'list': {
          const params = new URLSearchParams()
          if (args.limit) params.set('limit', args.limit)
          if (args.status) params.set('status', args.status)
          result = await api('GET', `/requests?${params}`)
          break
        }
        case 'cancel': {
          const id = rest[0] || args.id
          if (!id) { result = { error: 'Request ID required: requests cancel <id>' }; break }
          result = await api('POST', `/requests/${id}/cancel`)
          break
        }
        default:
          result = { error: 'Unknown requests subcommand. Use: get, list, cancel' }
      }
      break

    default:
      result = {
        usage: {
          'generate image': 'generate image --prompt <text> [--model <model>] [--aspect-ratio <ratio>]',
          'generate video': 'generate video --prompt <text> [--image-url <url>] [--camera-move <move>] [--duration <sec>]',
          'generate status': 'generate status <request-id>',
          'models list': 'models list',
          'models get': 'models get <id>',
          'account balance': 'account balance',
          'soul-id list': 'soul-id list',
          'soul-id get': 'soul-id get <id>',
          'soul-id create': 'soul-id create --name <name> [--image-urls <json-array-or-csv>]',
          'soul-id delete': 'soul-id delete <id>',
          'requests list': 'requests list [--status pending|processing|done|failed] [--limit <n>]',
          'requests get': 'requests get <id>',
          'requests cancel': 'requests cancel <id>',
        },
        env: 'HF_KEY=key:secret  OR  HF_API_KEY=key + HF_API_SECRET=secret',
      }
  }

  console.log(JSON.stringify(result, null, 2))
}

main().catch(err => {
  console.error(JSON.stringify({ error: err.message }))
  process.exit(1)
})
