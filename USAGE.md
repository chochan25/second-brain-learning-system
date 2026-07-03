# How To Use This In Codex And Other Coding Agents

This project can be used in two ways:

1. As a **plain Markdown workflow** that works with any capable AI coding assistant.
2. As an optional **Codex skill** that Codex users can install or copy into their skills folder.

## Quick Start In Any Agent

Paste this prompt into a new chat:

```text
Use the Second Brain Learning System from this repository.
Turn the source into a learning preview.
Do not save anything until I approve.

Source type:
Link or pasted content:
Why I saved this:
What I want to learn:
My current level:
Desired output:
```

Example:

```text
Use the Second Brain Learning System from this repository.
Turn the source into a learning preview.
Do not save anything until I approve.

Source type: YouTube
Link: https://www.youtube.com/watch?v=example
Why I saved this: I want to understand evals for AI products
What I want to learn: practical use cases and how to apply this in my workflow
My current level: beginner/intermediate technical PM
Desired output: plain-English explanation, use cases, quiz, project idea
```

## Use In Codex

In Codex, you can use the repository directly:

```text
Read README.md and learning-vault/README.md.
Use the Second Brain Learning System for this source.
Preview first. Do not save until I approve.
```

You can also install the skill version.

Copy this folder:

```text
skills/second-brain-learning/
```

Into your Codex skills directory:

```text
~/.codex/skills/second-brain-learning/
```

Then start a new Codex chat and say:

```text
Use $second-brain-learning for this source.
Preview first. Do not save until I approve.
```

## Use In Claude Code Or Other Agents

This workflow is not Codex-only.

For other agents, use the Markdown instructions and templates:

```text
Read README.md, learning-vault/README.md, and learning-vault/templates/source-learning-note.md.
Apply this workflow to my source.
Preview first. Do not save until I approve.
```

Other agents may not understand Codex `SKILL.md` files natively, but they can still follow the Markdown workflow.

## Recommended Source Input

```text
Source type:
Link or pasted content:
Why I saved this:
What I want to learn:
My current level:
Desired output:
```

Optional:

```text
My target role:
Industry/context I care about:
Do I want this for work, portfolio, or deep learning?
Should the explanation be strict, beginner-friendly, or technical?
```

## Output The Agent Should Produce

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

## Human Gates

The workflow has two gates:

1. **Save gate**: decide whether the preview is worth saving as a Markdown note.
2. **Skill gate**: decide whether a saved note contains a repeatable workflow worth turning into a skill candidate.

Not every source should be saved.

Not every saved note should become a skill.
