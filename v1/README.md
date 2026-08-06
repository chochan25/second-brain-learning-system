# V1 — Interactive HTML Learning

V1 is the first complete public release of the Second Brain Learning System.

It turns selected, approved learning notes into calm offline HTML lessons where the learner makes decisions, receives explanatory feedback, reflects, checks confidence, and retains progress in the browser.

## What V1 Includes

- A Markdown-first learning workflow with explicit human approval gates
- A reusable Codex skill for previews, notes, and HTML lesson creation
- A shared quality standard for interactive learning design
- Dependency-free HTML, CSS, and JavaScript
- Applied quizzes and scenarios rather than recall-only trivia
- Explanatory feedback, reflection, confidence, and transfer practice
- Local browser progress with a reset control and safe storage fallback

## Completed Lesson

The included case study applies product judgment ideas from “Evals are the new PRDs” to six learner activities:

- Choose an evidence-producing product artifact
- Build a small evaluation golden set
- Diagnose an AI transcript failure
- Respond to a sudden capability jump
- Form a viewpoint before asking AI
- Transfer the ideas through a final quiz

Browse the lesson files in [`anthropic-product-judgment/`](anthropic-product-judgment/) or open [`anthropic-product-judgment/index.html`](anthropic-product-judgment/index.html) after cloning the repository.

To serve it locally from the repository root:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/v1/anthropic-product-judgment/
```

No framework, build step, API key, external font, or network request is required.

## Version Boundary

V1 provides authored interactive learning with deterministic feedback. AI coaching and adaptive activities belong to V2; dashboards, spaced review, and connections across lessons belong to V3.
