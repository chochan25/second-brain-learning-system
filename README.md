# Second Brain Learning System

AI is moving faster than most people can realistically learn.

Every week there are new GitHub repos, YouTube videos, LinkedIn posts, papers, articles, demos, and tools. The problem is not that learning material is missing. The problem is that most of it becomes passive backlog: saved links, half-read notes, shallow summaries, and ideas that never become usable judgment.

This project is an early attempt to build a practical second brain for AI learning.

The goal is not to summarize more content. The goal is to turn useful sources into understanding, real-world use cases, applied quizzes, project ideas, and reusable skills.

## Problem Statement

Busy professionals who want to keep up with AI often face three problems:

1. They save too much material and revisit too little of it.
2. Summaries often feel empty because they do not explain how to apply the idea.
3. Learning does not compound unless it turns into workflows, decisions, projects, or skills.

AI learning needs a better loop:

```text
source -> understanding -> use cases -> application -> quiz -> skill candidate
```

## What This Project Does

This project defines a Markdown-first workflow for turning learning sources into structured notes.

Supported source types:

- GitHub repos and code
- YouTube videos and transcripts
- LinkedIn posts or articles
- Screenshots and visuals
- Raw notes
- Articles and essays

Each source is first analyzed as a preview. Nothing is saved automatically.

The user then decides:

- Should this become a Markdown learning note?
- Should this be practiced?
- Is this valuable enough to become a reusable skill?

## Interactive Learning Prototype

The repository now includes a dependency-free HTML learning experience that turns a saved source into guided practice rather than a passive summary.

The first prototype explores AI product judgment through the idea that “evals are the new PRDs.” It includes:

- Product decision exercises with immediate feedback
- A small golden-set design activity
- AI transcript and failure diagnosis
- A written reflection saved in the browser
- A confidence-aware final quiz
- Local progress persistence

After cloning the repository, open [`prototype/anthropic-product-judgment/index.html`](prototype/anthropic-product-judgment/index.html) directly, or serve it locally:

```bash
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000/prototype/anthropic-product-judgment/
```

The prototype requires no framework, build step, API key, external font, or network request.

## Who Can Use This

This project is not limited to Codex.

Anyone can use the Markdown workflow with a capable AI assistant by giving the assistant the instructions in `USAGE.md` and the templates in `learning-vault/templates/`.

For installation steps, see `INSTALL.md`.

Codex users can also use the optional skill in:

```text
skills/second-brain-learning/
```

The skill version makes the workflow easier to invoke inside Codex:

```text
Use $second-brain-learning for this source.
Preview first. Do not save until I approve.
```

## Why Markdown First

Markdown keeps the system simple, portable, and inspectable.

Markdown remains the durable source of truth. Selected high-value notes can also become interactive HTML learning experiences for practice and sharing.

The system still does not require a web app, database, vector store, or automation layer. It needs a strong learning loop and a clear human review gate.

This makes the system easy to use inside Codex or any AI coding assistant:

```text
Use my Second Brain Learning System for this source.
Preview first.
Do not save until I approve.
```

## Workflow

```text
input
-> learning preview
-> save decision
-> Markdown note
-> optional interactive lesson
-> skill candidate decision
-> optional SKILL.md
```

### 1. Input

The user provides a source:

```text
Source type:
Link or pasted content:
Why I saved this:
What I want to learn:
My current level:
Desired output:
```

### 2. Learning Preview

The assistant creates a preview with:

- Plain-English explanation
- Code or content breakdown
- Real-world user problems
- Practical use cases
- What I learned
- How I apply this in my workflow
- Project idea
- Applied quiz
- Confidence and uncertainty notes

### 3. Human Save Gate

The user decides whether the source is worth saving.

Not every source becomes a note.

### 4. Human Skill Gate

The user decides whether a saved note is repeatable and valuable enough to become a skill candidate.

Not every note becomes a skill.

## Current Repository Structure

```text
.
├── README.md
├── INSTALL.md
├── USAGE.md
├── second-brain-learning-system-plan.md
├── skills/
│   └── second-brain-learning/
│       ├── SKILL.md
│       └── agents/
│           └── openai.yaml
├── learning-vault/
│   ├── README.md
│   └── templates/
│       ├── source-learning-note.md
│       └── skill-candidate-review.md
├── prototype/
│   └── anthropic-product-judgment/
│       ├── index.html
│       ├── styles.css
│       ├── script.js
│       └── README.md
└── .gitignore
```

## Current Status

This is an early working system design.

Completed so far:

- Defined the second-brain learning workflow.
- Created a Markdown learning vault.
- Created reusable templates for source notes and skill candidate review.
- Tested GitHub repo breakdowns.
- Tested YouTube transcript extraction using `youtube-transcript-api`.
- Designed a human loop before saving notes or creating skills.
- Built a light-mode interactive HTML case study with decisions, reflection, quiz feedback, and local progress.

Next ideas:

- Save real example notes.
- Test the interactive case study with learners.
- Generate future HTML lessons from structured Markdown.
- Create a first real skill candidate.
- Add optional transcript fallback methods for YouTube.
- Turn selected learning notes into portfolio-ready projects.

## Not Included

The repository intentionally excludes personal planning documents and unrelated strategy notes. See `.gitignore`.

## Design Principle

A second brain should not just store information.

It should help the user understand, apply, and make better decisions.
