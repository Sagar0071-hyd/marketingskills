# Marketing Skills — Claude Memory

This repository contains **Agent Skills** for AI agents and a **Claude Code plugin marketplace**. Skills are content-only markdown files following the [Agent Skills spec](https://agentskills.io/specification.md).

## Key Facts

- **36 marketing skills** in `skills/` covering CRO, SEO, copywriting, paid ads, email, and more
- **51 CLI tools** in `tools/clis/` (zero-dependency Node.js, Node 18+)
- Plugin marketplace manifest: `.claude-plugin/marketplace.json`
- Full agent guidelines: `AGENTS.md`

## Repository Structure

```
marketingskills/
├── .claude-plugin/marketplace.json   # Claude Code plugin manifest
├── skills/                           # Agent Skills (one dir per skill)
│   └── <skill-name>/SKILL.md
├── tools/
│   ├── clis/                         # 51 zero-dependency Node.js tools
│   ├── composio/                     # Composio integration layer
│   ├── integrations/                 # Per-tool API guides
│   └── REGISTRY.md                   # Tool index
├── AGENTS.md                         # Full agent guidelines
├── CONTRIBUTING.md
└── VERSIONS.md
```

## Skill File Rules

Each skill lives at `skills/<name>/SKILL.md` with required YAML frontmatter:

```yaml
---
name: skill-name          # must match directory name exactly
description: ...          # 1-1024 chars, include trigger phrases
---
```

- Name: lowercase `a-z`, numbers, hyphens only; 1-64 chars; no `--`; no leading/trailing hyphens
- Keep `SKILL.md` under 500 lines; move details to `references/`
- No build step — validate with manual YAML + naming checks

## CLI Tool Verification

```bash
node --check tools/clis/<name>.js   # syntax check
node tools/clis/<name>.js           # show usage
node tools/clis/<name>.js <cmd> --dry-run  # preview without sending
```

## Git Conventions

- Branch: `feature/skill-name`, `fix/skill-name-description`, `docs/description`
- Commits: Conventional Commits (`feat:`, `fix:`, `docs:`)

## Available Skill Categories

ab-test-setup, ad-creative, ai-seo, analytics-tracking, aso-audit, churn-prevention, cold-email, community-marketing, competitor-alternatives, content-strategy, copy-editing, copywriting, customer-research, email-sequence, form-cro, free-tool-strategy, launch-strategy, lead-magnets, marketing-ideas, marketing-psychology, onboarding-cro, page-cro, paid-ads, paywall-upgrade-cro, popup-cro, pricing-strategy, product-marketing-context, programmatic-seo, referral-program, revops, sales-enablement, schema-markup, seo-audit, signup-flow-cro, site-architecture, social-content

## MCP-Enabled Tools

ga4, stripe, mailchimp, google-ads, resend, zapier, zoominfo, clay, supermetrics, coupler, outreach, crossbeam, introw, composio

For HubSpot, Salesforce, Meta Ads, LinkedIn Ads, Google Sheets, Slack, Notion → use Composio (`tools/integrations/composio.md`).

## Plugin Installation

```bash
/plugin marketplace add coreyhaines31/marketingskills
/plugin install marketing-skills
```

See `AGENTS.md` for full guidelines including writing style, Claude Code-specific enhancements, and update-checking behavior.
