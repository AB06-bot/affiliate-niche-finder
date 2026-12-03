# MCP Girl Plugin Marketplace

This repository is the self-hosted Claude plugin marketplace from [MCP Girl](https://mcpgirl.com). It currently ships one plugin, **Affiliate Niche & Keyword Gap Finder**, which helps affiliate marketers, niche-site builders, and solo content creators find low-competition buyer keywords, score zero-click AI Overview risk, compare affiliate networks neutrally, and plan a three-page starter site. It needs no API keys and makes no network requests.

## Install

```
/plugin marketplace add AB06-bot/affiliate-niche-finder
/plugin install affiliate-niche-finder@mcpgirl
```

Or in one step on recent Claude Code versions:

```
/plugin install affiliate-niche-finder --marketplace AB06-bot/affiliate-niche-finder
```

Then run `/niche-gap <seed topic or domain>`.

## Repository layout

```
.claude-plugin/marketplace.json            Marketplace catalog
plugins/affiliate-niche-finder/
  .claude-plugin/plugin.json               Plugin manifest
  skills/niche-gap-finder/SKILL.md         4-step workflow skill
  commands/niche-gap.md                    /niche-gap slash command
  logo.png  README.md  LICENSE
scripts/verify.mjs                         Local compliance checks
```

## Verify

```
node scripts/verify.mjs
claude plugin validate .
claude plugin validate plugins/affiliate-niche-finder
```

See the [plugin README](plugins/affiliate-niche-finder/README.md) for full documentation and the privacy disclosure. Licensed under the MIT License.
