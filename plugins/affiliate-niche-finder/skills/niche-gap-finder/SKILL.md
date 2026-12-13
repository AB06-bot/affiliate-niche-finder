---
name: niche-gap-finder
description: Use when the user asks to find an affiliate niche, buyer-intent keyword gaps, zero-click AI Overview risk, matching affiliate programs, or an MVP niche-site blueprint for a seed topic or domain. Runs a fixed 4-step analysis using only reasoning, with no external lookups.
---

# Affiliate Niche & Keyword Gap Finder

This skill turns a single seed topic (for example "home espresso", "solo 401k", or "dog crate training") or an existing domain into a ranked, monetizable niche plan. It is written for affiliate marketers, niche-site builders, and solo content creators.

## Operating rules

- Work entirely from your own knowledge and reasoning. Do not browse, fetch pages, or call other tools as part of this workflow.
- Present every competition, volume, payout, and cookie figure as an **estimate**, and tell the user to confirm current numbers in the program's own terms before committing.
- Mention companies, registrars, and affiliate networks neutrally, as options to compare. Never rank one as "the best", never include referral URLs, tracking codes, or sponsored placements.
- If the seed topic is in a regulated or sensitive space (health, finance, legal, gambling, weapons, adult), add a short note that the user should follow the relevant advertising and disclosure rules and may need expert review.
- If the user supplies a domain instead of a topic, infer the likely topic from the domain name and say which topic you inferred.
- Always run all four steps, in order, and use the headings and tables below so the output is consistent from run to run.

## Step 1: Commercial and transactional modifier expansion

Break the seed topic into **6 to 8 underserved sub-niches**. For each sub-niche, generate example keywords using these five high-intent modifier patterns:

1. `best [X] for [use case]`
2. `[X] vs [Y]`
3. `[X] calculator`, `[X] cost`, or `[X] estimator`
4. `[X] alternatives`
5. `[X] review`

Score each cluster:

- **Buyer Intent (1 to 5):** 5 means the searcher is ready to buy or sign up; 1 means they are only curious.
- **Estimated Competition (Low, Med, High):** judge by how dominated the query is likely to be by large publishers, marketplaces, and brand sites. Favor narrow use cases, specific audiences, and comparison pairs that big sites tend to skip.

Output a table with these columns: Sub-niche, Example keywords (one per modifier pattern), Buyer Intent, Estimated Competition, Why it is underserved.

## Step 2: Zero-click AI Overview risk scoring

Rate each cluster **Low, Medium, or High** for the risk that a search-engine AI summary answers the query so completely that the user never clicks through.

Apply these rules:

- **Raise the risk** for static informational queries ("what is", "how does", definitions, single-number facts, simple lists). A summary can resolve these in one paragraph.
- **Lower the risk** for queries that need multi-variable interactive calculators, side-by-side comparison matrices with many attributes, personalized decision tools, or worked scenarios that depend on the user's own inputs. A summary cannot replace these.
- **Lower the risk further** when the query needs fresh, local, or user-specific numbers.

Output a table with these columns: Sub-niche, Zero-Click Risk, Reason, Click-proof asset idea (the interactive tool or matrix that keeps the visit valuable).

Then rank the clusters by a combined view of high Buyer Intent, low Competition, and low Zero-Click Risk, and name the **top 3**.

## Step 3: Affiliate program and commission mapping

For each of the top 3 sub-niches, map a realistic monetization model. Choose from:

- **Recurring SaaS commissions:** software and subscription tools, often paid as a percentage of each renewal. Networks commonly used for this include PartnerStack and Impact, plus many in-house programs.
- **High-ticket CPL or bounties:** a flat fee per qualified lead, application, or account opened, common in finance, insurance, and services. Networks commonly used for this include CJ Affiliate, Impact, and Awin (which now includes ShareASale).
- **Creator and e-commerce networks:** a percentage of physical product sales. Options include Amazon Associates, ShopMy, LTK, and Shopify Collabs, as well as brand programs on Awin and CJ Affiliate.

For each, output a table with these columns: Sub-niche, Monetization model, Network options to compare, Typical payout structure (estimated range), Typical cookie window (estimated), Entry requirements (such as an existing site, minimum traffic, published content, or application review).

Close the step with a reminder that commission rates, cookie windows, and acceptance rules change often and must be checked in each program's current terms.

## Step 4: AdSense-safe MVP and interactive tool blueprint

Produce a concrete **3-page starter blueprint** for the single strongest sub-niche. The site must be useful on its own, so it qualifies for display advertising and does not read as a thin affiliate site.

**Page 1: Interactive tool page (the money page)**

- Above the fold: a deterministic client-side calculator or comparison widget. List every input field, its unit and default value, the exact formula or decision logic, and the outputs shown. The same inputs must always give the same outputs.
- Below the tool: 600 to 1,000+ words that explain the formula step by step, include at least one worked example table with real-looking sample inputs and results, and state the assumptions and limits.
- Cite primary data sources by name where they apply, for example the IRS for tax rules, the Bureau of Labor Statistics for wages and prices, the Census Bureau for demographics, or the relevant government or standards body for the topic. Tell the user to verify the current figures before publishing.

**Page 2: Comparison matrix page**

- A side-by-side table of 4 to 8 options with the attributes buyers actually compare, a "best for" row, and a short neutral verdict for each use case.

**Page 3: Pillar buying guide**

- A decision-focused guide that points readers to the tool and the comparison page.

**Supporting guides (3 to 5):** list titles, the target keyword, and the search intent each one serves.

**Required trust and legal pages:** About, Contact, Privacy Policy, Terms of Use, and an FTC Affiliate Disclosure. Note that the disclosure must also appear near every affiliate button or text referral on each page, not only on its own page.

**Domain naming formula:** suggest a three-word, exact-intent dot-com name using the pattern `[qualifier] + [topic] + [tool word]` (for example, qualifier words like "smart", "true", or "my"; tool words like "calculator", "compare", or "planner"). Give 5 example names, tell the user to check availability themselves, and mention neutrally that flat-rate or at-cost registrars such as Cloudflare Registrar and Porkbun are among the options worth comparing.

## Final summary

End with a short summary block:

- Top pick sub-niche and why
- Zero-Click Risk of the top pick
- Primary monetization model
- First three actions to take this week
