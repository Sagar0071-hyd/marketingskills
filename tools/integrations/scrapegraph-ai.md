# ScrapeGraph AI

AI-powered web scraping library and cloud API that uses LLMs to extract structured data from any website using natural language prompts.

## Capabilities

| Integration | Available | Notes |
|-------------|-----------|-------|
| API | ✓ | Cloud API at api.scrapegraphai.com |
| MCP | - | Not available natively |
| CLI | ✓ | [scrapegraph-ai.js](../clis/scrapegraph-ai.js) |
| SDK | ✓ | Python library (`scrapegraphai`) |

## Authentication

- **Type**: API Key
- **Header**: `SGAI-APIKEY: {api_key}`
- **Get key**: https://dashboard.scrapegraphai.com

## Common Agent Operations

### Smart Scraper — Extract structured data from a URL

```bash
POST https://api.scrapegraphai.com/v1/smartscraper

Headers:
  SGAI-APIKEY: {api_key}
  Content-Type: application/json

{
  "website_url": "https://example.com/pricing",
  "user_prompt": "Extract all pricing plans with their features and prices"
}
```

Response:
```json
{
  "result": {
    "plans": [
      { "name": "Starter", "price": "$29/mo", "features": ["..."] }
    ]
  },
  "request_id": "abc123"
}
```

### Markdownify — Convert a webpage to clean Markdown

```bash
POST https://api.scrapegraphai.com/v1/markdownify

{
  "website_url": "https://competitor.com/about"
}
```

### Search Scraper — Scrape web search results

```bash
POST https://api.scrapegraphai.com/v1/searchscraper

{
  "user_prompt": "Find the top SaaS tools for email marketing in 2025"
}
```

### Check request status

```bash
GET https://api.scrapegraphai.com/v1/requests/{request_id}
```

## Python SDK Usage

Install:
```bash
pip install scrapegraphai
```

Basic usage:
```python
from scrapegraphai.graphs import SmartScraperGraph

graph_config = {
    "llm": {
        "api_key": "your-openai-key",
        "model": "openai/gpt-4o-mini",
    },
}

scraper = SmartScraperGraph(
    prompt="Extract the product name, price, and key features",
    source="https://example.com/product",
    config=graph_config,
)

result = scraper.run()
```

With the cloud API via SDK:
```python
from scrapegraphai.clients import Client

client = Client(api_key="your-sgai-api-key")
result = client.smartscraper(
    website_url="https://example.com",
    user_prompt="Extract pricing plans and features"
)
```

## Key Output Fields

- `result` — LLM-structured JSON matching your prompt schema
- `request_id` — Use for async status polling
- `status` — `completed`, `processing`, or `failed`
- `error` — Error message if status is `failed`

## Parameters

### SmartScraper
- `website_url` — Target URL to scrape
- `user_prompt` — Natural language description of what to extract
- `output_schema` — Optional JSON schema for structured output

### SearchScraper
- `user_prompt` — Search query and extraction instructions
- `num_results` — Number of search results to include (default: 5)

## When to Use

- **Competitor research** — Extract pricing, features, and positioning from competitor sites
- **Content monitoring** — Track changes to competitor pages or industry blogs
- **Lead data extraction** — Pull contact info or company data from directories
- **Product research** — Gather reviews, specs, and comparisons from review sites
- **SEO content** — Extract structured data (FAQs, schemas) from top-ranking pages
- **Market research** — Aggregate data from multiple sources with a single prompt

## Rate Limits

- Rate limits vary by plan; check https://dashboard.scrapegraphai.com
- Requests are async for large pages — poll via request ID
- Python SDK supports local execution with your own LLM API key (no rate limits)

## Relevant Skills

- competitor-alternatives
- customer-research
- content-strategy
- ai-seo
- programmatic-seo
