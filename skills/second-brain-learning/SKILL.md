---
name: second-brain-learning
description: Turn GitHub repos, YouTube videos, transcripts, LinkedIn posts, articles, screenshots, and raw notes into practical second-brain learning previews with plain-English explanations, real-world use cases, applied quizzes, project ideas, source-confidence labels, and human save/skill gates. Use when the user asks to learn from a source, build a learning note, convert AI material into applied understanding, or decide whether a source should become a Markdown note or reusable skill.
---

# Second Brain Learning

## Core Rule

Create a learning preview first. Do not save a Markdown note, create a skill candidate, or write a `SKILL.md` unless the user explicitly approves that next gate.

Use this flow:

```text
source -> learning preview -> ask to save -> saved note -> ask skill candidate -> optional skill
```

## Source Handling

For GitHub repos or code:

- Explain what the repo/file does in plain English.
- Identify likely users and real problems.
- Break down key architecture or files without drowning the user in code.
- Convert technical ideas into practical product/workflow use cases.

For YouTube videos:

- Prefer transcript extraction when tools are available.
- If transcript extraction fails, use description/chapters only and mark the analysis as partial.
- Do not provide a full copyrighted transcript in the response. Use short excerpts only when necessary and focus on summary, transformation, and analysis.

For LinkedIn posts, articles, visuals, and raw notes:

- Extract the main claim or idea.
- Identify real-world user problems and practical applications.
- Mark visual or contextual uncertainty clearly.

## Learning Preview Format

Use this structure by default:

```markdown
## Plain-English Explanation

## Code / Content Breakdown

## Real-World User Problems

## Practical Use Cases

## What I Learned

## How I Apply This In My Workflow

## Portfolio Proof
### Project Idea

## Quiz

## Confidence And Uncertainty

## Human Review
```

## Confidence Labels

Label important claims as:

- `Source-backed`: directly supported by the source.
- `Inference`: reasonable interpretation, not directly stated.
- `Uncertain`: needs more source access, testing, or human review.

## Quiz Requirements

Make quizzes applied, not trivia.

Include questions that test:

- explain-back understanding
- real-world application
- transfer to another domain
- product/workflow thinking
- next practice step

## Save Gate

After the preview, ask:

```text
Do you want to save this as a Markdown learning note?
```

If yes, create a focused note using the local learning-vault template if present. If no, do not save.

## Skill Gate

After saving, ask:

```text
Is this worth turning into a skill candidate?
```

Only create a skill candidate if the pattern is repeatable, useful, and specific enough to improve future work.

Do not create a final `SKILL.md` without separate explicit approval.

## Quality Bar

A useful output should help the user answer:

- What is this?
- Why does it matter?
- Who would use it?
- What real problem does it solve?
- How can I apply it?
- What project or public learning angle could come from it?
- Is it worth saving, practicing, or turning into a skill?
