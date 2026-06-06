# Pletor

AI creative infrastructure platform for marketing teams. Build and deploy custom creative agents that generate on-brand images, videos, and ad creatives at scale. Integrates multiple AI models (Gemini, Runway, OpenAI, ElevenLabs) within a unified workflow.

## Capabilities

| Integration | Available | Notes |
|-------------|-----------|-------|
| API | ✓ | Workflows, Agents, Runs |
| MCP | ✓ | pletor-mcp server |
| CLI | - | Use API or MCP |
| SDK | - | REST API only |

## Authentication

- **Type**: API Key
- **Header**: `Authorization: Bearer {api_key}`
- **Env var**: `PLETOR_API_KEY`
- **Get key**: Account Settings > API Keys at https://app.pletor.ai

## MCP Setup

Pletor ships a native MCP server for agent orchestration. Configure it in your MCP client:

```json
{
  "mcpServers": {
    "pletor": {
      "command": "npx",
      "args": ["-y", "@pletor/mcp"],
      "env": {
        "PLETOR_API_KEY": "your_api_key_here"
      }
    }
  }
}
```

Full setup guide: https://docs.pletor.ai/automate/pletor-mcp

## Common Agent Operations

### List Workflows

```bash
GET https://api.pletor.ai/v1/workflows
Authorization: Bearer {api_key}
```

### Get Workflow Details

```bash
GET https://api.pletor.ai/v1/workflows/{workflow_id}
```

### Trigger a Workflow Run

```bash
POST https://api.pletor.ai/v1/workflows/{workflow_id}/runs

{
  "inputs": {
    "product_name": "Summer Collection",
    "brand_tone": "energetic",
    "format": "meta_ad"
  }
}
```

### Get Run Status

```bash
GET https://api.pletor.ai/v1/runs/{run_id}
```

### List Apps (Deployed Agents)

```bash
GET https://api.pletor.ai/v1/apps
```

### Trigger an App

```bash
POST https://api.pletor.ai/v1/apps/{app_id}/trigger

{
  "inputs": {
    "brief": "Create 5 Meta ad variants for our new product launch",
    "reference_image_url": "https://example.com/product.jpg"
  }
}
```

## Key Data Fields

### Workflow
- `id` - Workflow identifier
- `name` - Workflow name
- `description` - What the workflow does
- `inputs` - Expected input schema
- `status` - active / draft

### Run
- `id` - Run identifier
- `workflow_id` - Parent workflow
- `status` - pending, running, completed, failed
- `inputs` - Inputs provided
- `outputs` - Generated assets (image URLs, video URLs, copy)
- `created_at` - Start timestamp
- `completed_at` - Completion timestamp

## When to Use

- Generating on-brand ad creatives at scale (Meta, Google, LinkedIn)
- Automated product photography from reference images
- Static ad creative variations for A/B testing
- Video ad generation from briefs or winning ad patterns
- Competitor creative analysis
- Performance-informed creative: feed winning ad data → generate new variants
- Brand-consistent social content production

## Rate Limits

- Limits vary by plan (credits-based)
- Free tier: 200 starter credits
- Check usage at https://app.pletor.ai/account

## Relevant Skills

- ad-creative
- paid-ads
- social-content
- content-strategy
- ab-test-setup
