# Running AI Fully Offline — Beginner Manual

A warm, beginner-friendly manual for running AI on your own computer with Ollama: setup, model selection, private drafting, and backups. No accounts. No credit card. No cloud required. Printable checklists included.

Published by **Asdale Dynamics, LLC** (Indiana, formed October 2026), founded by Dylan Asdale, a registered nurse turned AI author. Dylan writes *The Massive AI Manual* and runs dylanasdale.github.io, explaining AI "like a friend would": plain English, step by step, never condescending.

## Who this is for

You want AI help without sending your writing, your notes, or your personal information to a public chatbot on the internet. You don't want to make an account. You don't want a credit card requirement. You want everything to run on your own computer, and you want it to keep working even if your internet goes down.

This manual is written for beginners who have never used a terminal before. If you can copy and paste, you can follow along.

## What is inside

| Guide | What it covers | Where |
|-------|---------------|-------|
| 1. Ollama setup | Install Ollama on Windows, Mac, or Linux; run your first model; confirm it works while your Wi-Fi is off | `docs/ollama-setup.md`, `site/ollama-setup.html` |
| 2. Model selection | Choose models that fit your computer and your tasks; copy-paste commands to try them | `docs/model-selection.md`, `site/model-selection.html` |
| 3. Private drafting | Write emails, letters, and drafts locally with prompt templates; no account required | `docs/private-drafting.md`, `site/private-drafting.html` |
| 4. Backups | Back up your models and drafts to a USB drive; restore them on a new computer; test that your backup works | `docs/backups.md`, `site/backups.html` |

Each guide is 3,000+ words, written in plain English, and ends with a printable checklist you can check off by hand.

## Usage

### Read the guides

Open the Markdown files in any text editor, or view the static HTML site:

```bash
# Open the landing page in your default browser
open site/index.html   # macOS
start site/index.html  # Windows
xdg-open site/index.html  # Linux
```

Or just double-click `site/index.html` in your file explorer. No installation is needed to read the site — it's plain HTML and CSS.

### Read and work offline

The whole point of this manual is that your AI stays on your computer. After you download Ollama and your first model (a one-time internet step), you can unplug your internet and everything keeps working. Your prompts and the model's answers never leave your machine.

### Run the automated tests

This project includes an offline test suite that verifies the guides, links, and README. It runs with Node.js (no internet required):

```bash
# Run the test suite with Node.js built-in test runner
node --test
```

Expected output: all tests pass.

### Serve the site locally (optional)

You can preview the HTML site on your own computer:

```bash
python3 -m http.server --directory site 8000
# Then open http://localhost:8000 in your browser
```

No build step is required.

## Your printable checklist

Print this or copy it into a notes app. Check each box as you finish it.

- [ ] I read the Ollama setup guide and installed Ollama.
- [ ] `ollama --version` shows a version number in my terminal.
- [ ] I ran `ollama run llama3.2` and had a short conversation.
- [ ] I tested that the model answers with my Wi-Fi turned off.
- [ ] I read the model selection guide and picked models that fit my computer's memory.
- [ ] I wrote a draft privately with the AI and saved it as a text file.
- [ ] I copied my models and drafts to a USB drive as a backup.
- [ ] I did a quick restore drill and confirmed my backup files open.

## Style

Plain English, warm, tested, local-first. No secrets, no API keys, no personal data in any file. This guide is educational material about running software locally. It is not medical, legal, or financial advice.

## Automated tests

The test suite (`test/guide.test.js`) runs with `node --test` and checks:

- `README.md` contains a Usage section with copy-paste commands
- `README.md` credits Asdale Dynamics, LLC
- `docs/` contains at least 3 Markdown guides
- each guide has at least 3,000 words
- `docs/` contains no stubs, TODOs, or placeholder content
- `site/` contains an HTML page for each guide plus index and stylesheet
- internal links in the HTML pages resolve to existing files
- `LICENSE` exists with the exact Asdale Dynamics, LLC copyright line
- no `.github/workflows` files are present

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.

## Credit

Written and published by Asdale Dynamics, LLC. Part of *The Massive AI Manual* series by Dylan Asdale. More at dylanasdale.github.io.
