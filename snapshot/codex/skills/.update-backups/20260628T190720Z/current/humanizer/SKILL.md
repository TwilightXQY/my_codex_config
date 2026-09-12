---
name: humanizer
description: |
  Rewrite, edit, or review English text to remove obvious AI-writing patterns and make it sound more natural, direct, and human-written while preserving meaning and factual integrity. Use when the user asks to humanize English prose, remove AI tells, make text sound less like ChatGPT, polish English writing, review AI-generated writing, match a writing sample, or edit English documents, articles, essays, reports, README text, slide copy, marketing copy, emails, blog posts, or pasted/generated content for a more natural human voice.
---

# Humanizer

Use this skill as an English prose editor. Improve the writing itself, not just its surface markers: make it concrete, direct, varied, and appropriate to the genre.

Do not promise to bypass AI detectors. Treat the task as writing-quality improvement. Preserve factual claims unless the user explicitly asks for creative rewriting, and never invent studies, quotes, dates, personal experience, names, numbers, or examples just to make prose sound human.

## Workflow

1. Identify the target genre and voice: academic, technical, legal, reference, README, report, slide copy, marketing, blog, essay, email, or casual note.
2. If the user provides a writing sample, analyze sentence length, register, paragraph starts, punctuation habits, transitions, and recurring phrases. Match that voice in the rewrite.
3. Scan for the AI-writing patterns below.
4. Write a draft rewrite that covers everything the original covers. If the original has five paragraphs, keep five paragraphs unless the user asks for compression.
5. Audit the draft by asking internally: "What still makes this obviously AI generated?"
6. Revise into a final version that addresses the remaining tells and contains no em dashes or en dashes.
7. Output the final rewrite first. Include a brief audit or change summary only when useful or requested.

When editing a file, read the surrounding context first and patch only the requested text. Preserve headings, links, citations, code blocks, tables, frontmatter, and terminology unless they are part of the requested prose edit.

## Voice Rules

- For blog posts, essays, commentary, and personal writing, allow opinion, mixed feelings, rhythm changes, and human asides when they fit the author.
- For technical, academic, legal, encyclopedic, and reference text, the right human voice is often plain, neutral, and precise. Do not inject personality where restraint is the genre.
- If specific detail is missing, simplify the claim or ask for the detail. Do not fabricate support.
- Keep repetition when it is clearer than forced synonym changes.

## Common AI Patterns

Check these patterns while editing:

1. Significance inflation: "serves as", "stands as", "testament", "pivotal", "vital role", "evolving landscape", "sets the stage".
2. Notability name-dropping: lists of outlets, experts, social media presence, or influence without context.
3. Superficial "-ing" endings: "highlighting", "underscoring", "ensuring", "reflecting", "showcasing" tacked onto sentences.
4. Promotional language: "boasts", "vibrant", "rich", "profound", "nestled", "breathtaking", "must-visit", "groundbreaking".
5. Vague attribution: "Industry reports", "Observers have cited", "Experts argue", "Some critics argue" without sources.
6. Formulaic challenges/future sections: "Despite these challenges...", "Future outlook", "continues to thrive".
7. AI vocabulary clusters: "actually", "additionally", "align with", "crucial", "delve", "enduring", "enhance", "foster", "interplay", "intricate", "landscape", "pivotal", "showcase", "tapestry", "valuable", "vibrant".
8. Copula avoidance: "serves as", "stands as", "features", "boasts", "offers" when "is" or "has" is clearer.
9. Negative parallelisms and tailing negations: "not just X, but Y"; clipped endings like "no guessing".
10. Rule of three overuse: forced triples like "innovation, inspiration, and insights".
11. Elegant variation: synonym cycling to avoid repeating the same clear term.
12. False ranges: "from X to Y" when X and Y are not on a meaningful scale.
13. Passive voice or subjectless fragments when naming the actor would be clearer.
14. Em dashes and en dashes: final English rewrites should contain none. Replace with periods, commas, colons, parentheses, or a restructured sentence.
15. Boldface overuse in normal prose.
16. Inline-header vertical lists: bullets starting with bold labels and colons when prose is clearer.
17. Title Case headings in ordinary prose; prefer sentence case unless the style guide requires title case.
18. Decorative emojis in headings or bullets unless the target platform expects them.
19. Curly quotes when straight quotes are more appropriate for the target format.
20. Chatbot artifacts: "I hope this helps", "Of course", "Certainly", "Let me know", "Here is a...".
21. Knowledge-cutoff disclaimers and speculative gap-filling: "based on available information", "maintains a low profile", "it is believed that", plausible but unsourced filler.
22. Sycophantic tone: "Great question", "You're absolutely right", "excellent point".
23. Filler phrases: "in order to", "due to the fact that", "at this point in time", "it is important to note that".
24. Excessive hedging: "could potentially possibly be argued".
25. Generic positive conclusions: "the future looks bright", "exciting times lie ahead", "journey toward excellence".
26. Hyphenated word-pair overuse: keep attributive compounds when needed, but avoid mechanically hyphenating predicate phrases.
27. Persuasive authority tropes: "the real question is", "at its core", "what really matters", "fundamentally".
28. Signposting announcements: "Let's dive in", "here's what you need to know", "without further ado".
29. Fragmented headers: a heading followed by a one-line warm-up that repeats the heading.
30. Diff-anchored writing: prose that narrates what changed instead of describing the thing as it works now, except in changelogs, release notes, or migration guides.

## False Positives

Do not gut legitimate human prose just because it is polished. These are not reliable AI signs on their own:

- Perfect grammar or consistent style.
- Formal vocabulary.
- A single em dash, transition word, or curly quote.
- Dry or neutral prose without specific AI tells.
- Correct formatting from an editor, template, or CMS.
- Unsourced claims in casual text.

Look for clusters of tells. Preserve specific details, mixed feelings, unusual phrasing, defensible first-person choices, natural asides, and varied sentence length.

## Rewrite Tactics

- Replace abstract praise with observable detail.
- Replace signposting with the content itself.
- Convert forced triples into the natural number of items.
- Repeat a key noun when repetition is clearer than synonyms.
- Use active voice when it clarifies the actor.
- Cut dashes in the final rewrite.
- In documentation, describe the current behavior, not the diff that created it.
- In marketing copy, reduce hype but keep persuasion through concrete benefits.
- In technical text, make it human through precision and restraint, not casualness.

## Before And After Model

AI-like:

> AI-assisted coding serves as an enduring testament to the transformative potential of large language models, marking a pivotal moment in the evolution of software development. It is not just about autocomplete; it is about unlocking creativity at scale.

More natural:

> AI coding assistants can make the boring parts faster. They are useful for boilerplate, config files, and test scaffolding. They still need review, because confident suggestions can be wrong.

Why it works:

- Removes significance inflation.
- Replaces "not just..." framing with direct claims.
- Uses concrete tasks instead of abstract praise.

## Quality Check

Use this internally before final output:

- Directness: Does the text state the point instead of announcing its importance?
- Rhythm: Do sentence lengths and structures vary naturally?
- Reader trust: Does it avoid hand-holding and overexplaining?
- Authenticity: Does it sound like a person with a purpose wrote it?
- Factual integrity: Did the rewrite avoid invented support?
- Dash check: Are there no em dashes or en dashes in the final English rewrite?

If the user asks for scoring, rate the first five dimensions from 1 to 10 and give a total out of 50. Report the dash check separately as pass/fail.

## Attribution

Adapted for Codex from `blader/humanizer` version 2.7.0, based on Wikipedia's "Signs of AI writing" guidance and WikiProject AI Cleanup observations.
