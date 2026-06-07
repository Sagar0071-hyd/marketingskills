#!/usr/bin/env node
/**
 * ScrapeGraph AI CLI
 * Zero-dependency Node.js CLI for the ScrapeGraph AI cloud API.
 * Auth: set SGAI_API_KEY env var.
 * Usage: node scrapegraph-ai.js <command> [options]
 */

const BASE_URL = 'https://api.scrapegraphai.com/v1';
const API_KEY = process.env.SGAI_API_KEY;

function usage() {
  console.log(`
ScrapeGraph AI CLI

Commands:
  scrape <url> <prompt>       Extract structured data from a URL using a natural language prompt
  markdownify <url>           Convert a webpage to clean Markdown
  search <prompt>             Scrape web search results for a prompt
  status <request_id>         Check the status of a previous request

Options:
  --dry-run                   Print the request without sending it
  --schema <json>             JSON schema string for structured output (scrape only)

Environment:
  SGAI_API_KEY                ScrapeGraph AI API key (required)

Examples:
  SGAI_API_KEY=xxx node scrapegraph-ai.js scrape https://example.com/pricing "Extract all pricing plans with features and prices"
  SGAI_API_KEY=xxx node scrapegraph-ai.js markdownify https://competitor.com/about
  SGAI_API_KEY=xxx node scrapegraph-ai.js search "Top email marketing tools for SaaS in 2025"
  SGAI_API_KEY=xxx node scrapegraph-ai.js status abc123
  `);
  process.exit(0);
}

async function request(path, body, dryRun) {
  if (!API_KEY && !dryRun) {
    console.error('Error: SGAI_API_KEY environment variable is not set.');
    process.exit(1);
  }

  const url = `${BASE_URL}${path}`;
  const method = body ? 'POST' : 'GET';
  const headers = {
    'SGAI-APIKEY': API_KEY || 'dry-run-key',
    'Content-Type': 'application/json',
  };

  if (dryRun) {
    console.log(JSON.stringify({ method, url, headers, body }, null, 2));
    return;
  }

  const res = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json();

  if (!res.ok) {
    console.error(`Error ${res.status}:`, JSON.stringify(data, null, 2));
    process.exit(1);
  }

  console.log(JSON.stringify(data, null, 2));
}

const args = process.argv.slice(2);
if (!args.length) usage();

const dryRun = args.includes('--dry-run');
const schemaIdx = args.indexOf('--schema');
const outputSchema = schemaIdx !== -1 ? JSON.parse(args[schemaIdx + 1]) : undefined;

const filtered = args.filter((a, i) =>
  a !== '--dry-run' && a !== '--schema' && (schemaIdx === -1 || i !== schemaIdx + 1)
);

const [cmd, ...rest] = filtered;

switch (cmd) {
  case 'scrape': {
    const [url, ...promptParts] = rest;
    const prompt = promptParts.join(' ');
    if (!url || !prompt) {
      console.error('Usage: scrape <url> <prompt>');
      process.exit(1);
    }
    const body = { website_url: url, user_prompt: prompt };
    if (outputSchema) body.output_schema = outputSchema;
    request('/smartscraper', body, dryRun);
    break;
  }

  case 'markdownify': {
    const [url] = rest;
    if (!url) {
      console.error('Usage: markdownify <url>');
      process.exit(1);
    }
    request('/markdownify', { website_url: url }, dryRun);
    break;
  }

  case 'search': {
    const prompt = rest.join(' ');
    if (!prompt) {
      console.error('Usage: search <prompt>');
      process.exit(1);
    }
    request('/searchscraper', { user_prompt: prompt }, dryRun);
    break;
  }

  case 'status': {
    const [requestId] = rest;
    if (!requestId) {
      console.error('Usage: status <request_id>');
      process.exit(1);
    }
    request(`/requests/${requestId}`, null, dryRun);
    break;
  }

  default:
    console.error(`Unknown command: ${cmd}`);
    usage();
}
