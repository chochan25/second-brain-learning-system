# Second Brain Learning System

> **Current release: V1 — beautiful offline HTML learning with applied activities and saved progress.**

**Start here:** [Explore the completed V1](v1/README.md) · [Run the interactive case study](#v1-interactive-html-learning) · [See the roadmap](#product-roadmap)

AI is moving faster than most people can realistically learn.

Every week there are new GitHub repos, YouTube videos, LinkedIn posts, papers, articles, demos, and tools. The problem is not that learning material is missing. The problem is that most of it becomes passive backlog: saved links, half-read notes, shallow summaries, and ideas that never become usable judgment.

This project is an open-source V1 of a practical second brain for AI learning.

The goal is not to summarize more content. The goal is to turn useful sources into understanding, real-world use cases, applied quizzes, interactive learning experiences, project ideas, and reusable skills.

## Problem Statement

Busy professionals who want to keep up with AI often face three problems:

1. They save too much material and revisit too little of it.
2. Summaries often feel empty because they do not explain how to apply the idea.
3. Learning does not compound unless it turns into workflows, decisions, projects, or skills.

AI learning needs a better loop:

```text
source -> understanding -> use cases -> application -> interactive practice -> skill candidate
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
- Is it valuable enough to become an interactive HTML lesson?
- Is this valuable enough to become a reusable skill?

## V1: Interactive HTML Learning

Selected learning notes can now become dependency-free HTML lessons that turn saved knowledge into guided practice rather than passive rereading.

HTML is an explicit human-approved output. It is not generated for every source. Markdown remains the durable source of truth; HTML becomes the designed practice and presentation layer.

The first V1 lesson explores AI product judgment through the idea that “evals are the new PRDs.” It includes:

- Product decision exercises with immediate feedback
- A small golden-set design activity
- AI transcript and failure diagnosis
- A written reflection saved in the browser
- A confidence-aware final quiz
- Local progress persistence

After cloning the repository, open [`v1/anthropic-product-judgment/index.html`](v1/anthropic-product-judgment/index.html) directly, or serve it locally:

```bash
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000/v1/anthropic-product-judgment/
```

The V1 lesson requires no framework, build step, API key, external font, or network request.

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
-> optional interactive HTML lesson gate
-> optional skill candidate gate
-> optional final SKILL.md gate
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

### 4. Human Interactive Lesson Gate

After saving, the user decides whether the learning is valuable enough to practise through a designed HTML experience.

An approved lesson should include applied decisions, explanatory feedback, reflection, transfer questions, confidence assessment, and visible source attribution.

Not every note becomes an HTML lesson.

### 5. Human Skill Gate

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
│       ├── agents/
│       │   └── openai.yaml
│       └── references/
│           └── interactive-html.md
├── learning-vault/
│   ├── README.md
│   └── templates/
│       ├── interactive-lesson-brief.md
│       ├── source-learning-note.md
│       └── skill-candidate-review.md
├── v1/
│   ├── README.md
│   └── anthropic-product-judgment/
│       ├── index.html
│       ├── styles.css
│       ├── script.js
│       └── README.md
└── .gitignore
```

## V1 Status

V1 is a working release with a Markdown learning workflow, explicit human gates, a reusable Codex skill, and an interactive HTML lesson standard.

Completed so far:

- Defined the second-brain learning workflow.
- Created a Markdown learning vault.
- Created reusable templates for source notes and skill candidate review.
- Tested GitHub repo breakdowns.
- Tested YouTube transcript extraction using `youtube-transcript-api`.
- Designed a human loop before saving notes or creating skills.
- Built a light-mode interactive HTML case study with decisions, reflection, quiz feedback, and local progress.
- Added an explicit interactive HTML gate and reusable lesson quality standard to the workflow and Codex skill.

## Product Roadmap

### V1 — Complete

Beautiful offline HTML lessons with quizzes, scenarios, explanatory feedback, reflection, confidence checks, and saved browser progress.

### V2 — Planned

AI-powered coaching that can evaluate written reasoning, ask follow-up questions, and adapt activity difficulty.

### V3 — Planned

A learning dashboard with spaced review, progress across lessons, and connections between related ideas.

Next ideas:

- Save real example notes.
- Test V1 interactive lessons with learners.
- Create more HTML lessons from approved notes using the shared lesson standard.
- Automate structured Markdown-to-HTML generation only after the manual workflow is validated.
- Create a first real skill candidate.
- Add optional transcript fallback methods for YouTube.
- Turn selected learning notes into portfolio-ready projects.

## Not Included

The repository intentionally excludes personal planning documents and unrelated strategy notes. See `.gitignore`.

## Design Principle

A second brain should not just store information.

It should help the user understand, apply, and make better decisions.
