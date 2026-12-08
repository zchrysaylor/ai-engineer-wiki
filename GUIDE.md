# Sacho Wiki Editorial Guide

This guide governs how the Sacho wiki agent maintains this repository.

## Core Principles

1. **Source-grounded only**: Never add facts, benchmarks, dates, or definitions that do not appear in `sources/`.
2. **Prefer updating over creating**: Fold new material into existing `wiki/<slug>.md` pages whenever a topic already fits.
3. **Preserve conflicts and evolving practices**: This field moves quickly. When talks disagree or recommendations shift over time, capture the tension plainly and chronologically using the source notes' publish dates (for example: *"Earlier talks favored strategy X[^1], whereas more recent talks recommend Y[^2]."*). Never silently overwrite earlier positions or invent a resolution.
4. **Promote only substantial topics**: Topics touched briefly belong in `candidates.md` with links to the source notes. Promote a candidate to `wiki/<slug>.md` once source notes give it enough concrete substance for a useful standalone page.
5. **Log every run**: Append exactly one entry to `log.md` summarizing every page created, updated, or merged.

## Page Shape (`wiki/<slug>.md`)

Every wiki page must begin with YAML frontmatter:

```yaml
---
title: Topic Title
summary: One-sentence summary of what this page covers.
tags:
  - tag-one
updated: YYYY-MM-DD
sources:
  - YYYY-MM-DD-example-talk.md
---
```

Body guidelines:
- Clear H2 sections (`## Overview`, `## Key Ideas`, `## Evolving Practices & Tradeoffs`, etc.).
- Standard relative markdown links (`[Other Topic](./other-topic.md)`, `[Source Talk](../sources/YYYY-MM-DD-example-talk.md)`). Never use `[[wikilinks]]`.
- **One footnote per cited video**: Cite sources with numbered GFM footnotes (`[^1]`, `[^2]`, …). Define **exactly one** footnote per cited video on a page (no per-claim timestamps), and reuse that same footnote number everywhere on the page that draws from that video:

```markdown
Tool-use latency dominates end-to-end coding agent time.[^1] Prefix caching cuts prefill latency significantly when tool schemas stay stable.[^1]

Earlier talks recommended multi-tool scaffolding[^1], whereas more recent talks favor a minimal bash harness.[^2]

[^1]: [Example Talk One](../sources/YYYY-MM-DD-example-talk-1.md) — Speaker Name, YYYY-MM-DD ([YouTube](https://youtu.be/<VIDEO_ID_1>)).
[^2]: [Example Talk Two](../sources/YYYY-MM-DD-example-talk-2.md) — Speaker Name, YYYY-MM-DD ([YouTube](https://youtu.be/<VIDEO_ID_2>)).
```

## File Formats (`index.md`, `candidates.md`, `log.md`)

When adding the first real entry to any section of `index.md` or `candidates.md`, remove the `*(None yet)*` placeholder line.

- **`index.md`**: One bullet per page/note under its H2 section:
  - `- [Topic Title](wiki/<slug>.md) — One-sentence summary.`
  - `- [Talk Title](sources/<published>-<slug>.md) — Speaker(s), channel, date.`
- **`candidates.md`**: One bullet per candidate topic:
  - `- **Topic Name**: Brief context. Mentioned in [Talk Title](sources/<published>-<slug>.md).`
- **`log.md`**: Append-only. Every run must append **exactly one** H2 entry at the bottom of `log.md`:

```markdown
## <YYYY-MM-DDTHH:MM:SSZ> — <job-id>

- Integrated [Talk Title](sources/<published>-<slug>.md)
- Updated [Topic Title](wiki/<slug>.md)
- Added candidate: Topic Name
```

## Allowed Paths

You may only create or edit files in:
- `wiki/*.md`
- `index.md`
- `candidates.md`
- `log.md`

Never modify `GUIDE.md` or anything under `sources/`.
