# Choosing Your First Local AI Models

**Written for beginners by Asdale Dynamics, LLC**  
Part of *The Massive AI Manual* series — AI explained like a friend would: plain English, step by step, never condescending.

## What this guide is for

You have Ollama installed. You have run one model. Now you want to know which models to download for different jobs: writing emails, summarizing long documents, drafting stories, maybe even help with code. You do not want to guess. You want a plain-English map of what models exist, how big they are, what they are good at, and how to pick one that your computer can actually run.

This guide walks you through model selection from zero. It covers model names and sizes, what "parameters" and "quantization" mean in plain language, how much memory different models need, and a short starter list you can copy and paste. By the end, you will know exactly which models to try first.

## What a model actually is

Think of an AI model as a recipe book that the computer uses to write text. During training, the model read enormous amounts of writing — books, articles, code, conversations — and learned patterns. The result is a file (or a set of files) stored on your hard drive. When you ask the model a question, it uses those patterns to guess what words should come next, one word at a time.

In Ollama, each model has a name, like `llama3.2`, `phi3.5`, or `qwen2.5`. When you run:

```bash
ollama run llama3.2
```

Ollama looks for a file named `llama3.2` on your computer. If it is not there, Ollama downloads it from its library. Once it is downloaded, the file stays on your machine. You can use it forever, offline, without ever downloading it again.

## The two numbers that matter: size and parameters

When you browse models, you will see two kinds of numbers:

1. **Parameter count** — for example, 3B, 7B, 8B, 13B, 70B. The "B" stands for billion. Parameters are internal settings the model learned during training. Roughly speaking, more parameters mean the model caught more subtle patterns, which usually means smarter answers. More parameters also mean a bigger file, more memory, and slower responses.
2. **File size** — for example, 2 GB, 4.7 GB, 7.8 GB. This is how much disk space the model takes. It is closely related to the parameter count, but not exactly the same, because of compression (quantization, explained below).

A helpful beginner rule of thumb:

| Parameter count | Typical file size | RAM you want | What it feels like |
|-----------------|-------------------|--------------|--------------------|
| 1B – 3B | 1–2 GB | 4 GB or more | Fast, simple, good for quick drafts and short replies |
| 7B – 8B | 4–5 GB | 8 GB or more | Solid all-rounder for emails, summaries, stories |
| 13B – 14B | 8–9 GB | 16 GB or more | Noticeably better at reasoning and longer documents |
| 32B – 70B+ | 20–80 GB | 32–128 GB+ | Strong, but slow on most home computers |

You do not need the biggest model to get good results. A 3-billion-parameter model can write a polite email or summarize a meeting notes page perfectly well. Bigger models shine at harder tasks, like spotting contradictions in a long contract or writing code.

## Quantization: smaller files, almost the same brain

You will see model names with tags at the end, like:

```
qwen2.5:7b-instruct-q4_K_M
llama3.2:3b-instruct-q8_0
phi3.5:3.8b-mini-instruct-q4_0
```

That tail end — `q4_K_M`, `q8_0`, `q4_0` — is the **quantization level**. It describes how the model's internal numbers are squeezed to make the file smaller.

Here is the plain-English version:

- **q8_0** or **q8**: High precision. Bigger file. The model's answers are closest to the original, full-size version. Good if you have plenty of disk space and RAM.
- **q4_K_M**, **q4_0**, or **q4**: Medium precision. Much smaller file. For everyday writing and chatting, the difference is hard to notice. This is the sweet spot for beginners.
- **q3_K_S**, **q2_K**: Very small file. The model loses some sharpness. It can get wordy or make silly mistakes. Only use these if you are desperate for space.

Ollama picks a sensible quantization by default when you run `ollama run <name>`. You usually do not need to think about it. If you want to be explicit, you can download a specific version:

```bash
ollama pull llama3.2:3b-instruct-q4_K_M
```

Then run it:

```bash
ollama run llama3.2:3b-instruct-q4_K_M
```

For your first models, accept Ollama's default. It is already chosen to balance quality and size.

## Instruct models vs. base models

You will see two flavors of many models:

- **Instruct** (or **chat**) models — trained to follow instructions and answer questions. These are what you want for almost everything: drafting emails, answering questions, summarizing text.
- **Base** models — trained to predict text but not specifically to chat. They can ramble or continue your text instead of answering it. Beginners should avoid base models unless a guide specifically asks for one.

When you see `llama3.2:3b-instruct`, the `instruct` part means it is ready to answer your questions. Use instruct models.

## The context window: how much the model can remember

Each model has a **context window** — how much text it can keep in mind at once, including your question and its answer. It is measured in tokens (roughly pieces of words; 1,000 tokens is about 750 words).

- Small older models: 2,000–4,000 tokens (about 1,500–3,000 words)
- Many current models: 8,000–130,000 tokens (about 6,000–100,000 words)

For beginner tasks — emails, short articles, letters — even a 4,000-token window is plenty. If you want to summarize a long document, paste it in chunks or use a model with a larger context window. You do not need to memorize this number; just know that very long documents may need to be split into pieces.

## How much RAM does your computer have?

Before downloading, check your computer's memory. Ollama loads models into RAM. If you try to run a model bigger than your available memory, your computer will slow to a crawl or Ollama will refuse to start it.

**Windows:** Press Ctrl + Shift + Esc to open Task Manager. Click **Performance**, then **Memory**. Look at the top-right number — that is your total RAM, like 8.0 GB or 16.0 GB. Also note how much is "In use" right now.

**Mac:** Click the Apple menu in the top-left corner, choose **About This Mac** (or **System Settings > General > About**), and find **Memory**. It says something like 8 GB or 16 GB unified memory.

**Linux:** Open the terminal and type:

```bash
free -h
```

Look at the `Mem:` line. The `total` column is your RAM.

### Matching models to your RAM

These are conservative beginner targets. Leave room for your operating system and other programs:

| Your RAM | Safe models to start | Stretch goal |
|----------|---------------------|--------------|
| 4 GB | 1B–3B models | none — upgrade RAM for bigger models |
| 8 GB | 3B–8B models | 13B if you close other programs |
| 16 GB | 8B–13B models | 32B with care |
| 32 GB+ | 13B–70B models | anything in Ollama's library |

If you are unsure, start with a 3-billion model like `llama3.2` or `phi3.5`. They run on almost anything.

## The Ollama model library

Ollama hosts a free library of models at [ollama.com/library](https://ollama.com/library). You can browse it in your web browser. Each model page shows:

- The model name (what you type after `ollama run`)
- The parameter count
- The file size
- A short description of what it is good at
- Example commands

You do not need an account to browse or download. Everything in the library is free to run locally.

To download a model without starting a conversation, use `pull`:

```bash
ollama pull phi3.5
```

This downloads the model so it is ready the next time you run it. `ollama run` does the same thing — it pulls the model first if needed, then starts chatting.

## A starter list: copy and paste these

Here are four beginner-friendly models to try, in order. Each command below downloads the model (if you do not have it) and starts a chat.

### 1. llama3.2 (3 billion parameters) — the friendly all-rounder

About 2 GB. Fast. Good for emails, short summaries, everyday questions.

```bash
ollama run llama3.2
```

Try asking: *"Rewrite this email to sound polite but firm: [paste your draft]"*

When you are done, type `/bye`.

### 2. phi3.5 (3.8 billion parameters) — quick and capable

About 2 GB. Made by Microsoft. Strong for its size, good at reasoning and coding help.

```bash
ollama run phi3.5
```

Try asking: *"Explain how a mortgage works in three sentences."*

### 3. qwen2.5 (7 billion parameters) — stronger writing

About 4.7 GB. Good for stories, longer articles, and non-English languages.

```bash
ollama run qwen2.5
```

Try asking: *"Write a 300-word product description for a handmade wooden cutting board."*

### 4. llama3.1 (8 billion parameters) — step up in reasoning

About 4.9 GB. Better at following multi-step instructions and spotting mistakes.

```bash
ollama run llama3.1
```

Try asking: *"Here are two versions of a refund policy. List three differences between them: [paste both]"*

If any of these feel slow on your computer, go back to #1 or #2. If they feel instant and you want smarter answers, try #3 or #4.

## How to download and try models, step by step

1. Open your terminal.
2. Type `ollama run <modelname>` and press Enter. Example:

   ```bash
   ollama run llama3.2
   ```

3. Wait for the download bar to finish. First time is the slowest.
4. When you see `>>> Send a message (/? for help)`, type your question and press Enter.
5. Read the answer. Ask follow-up questions in the same session.
6. Type `/bye` and press Enter to return to your normal prompt.
7. Run `ollama list` to see every model you have downloaded:

   ```bash
   ollama list
   ```

8. To delete a model and free space:

   ```bash
   ollama rm llama3.2
   ```

   Replace `llama3.2` with the model you want to remove.

## Matching models to tasks

Here is a plain-English task guide:

| Task | Suggested model | Why |
|------|-----------------|-----|
| Quick email reply | llama3.2, phi3.5 | Small, fast, cheap to run |
| Polishing your own writing | llama3.2, qwen2.5 | Good sense of tone |
| Summarizing a meeting page | llama3.2, llama3.1 | Fits the context easily |
| Short story or blog post | qwen2.5, llama3.1 | Stronger creative writing |
| Explaining a complex topic | llama3.1, phi3.5 | Better reasoning |
| Help with code or scripts | phi3.5, llama3.1 | Trained on programming text |
| Long document (many pages) | Any model, in chunks | Split the document into parts |

You do not need a different model for every task. One or two models cover 90 percent of beginner work.

## Non-English languages

If you write in a language other than English, qwen2.5 and llama-family models both support many languages. Try your language with:

```bash
ollama run qwen2.5
```

Ask a question in your language and see how it answers. If the results are good, you are set. If they feel off, try a different model or ask the model to reply in your language explicitly:

```
Answer in Spanish: ¿Cómo estás hoy?
```

## Multimodal models (images)

Some Ollama models can look at images as well as read text. These are called multimodal or vision models. Examples include `llava` and `bakllava`. As a beginner, you do not need these right away. If you ever want to describe a photo or read text from an image offline, come back to this section and search the Ollama library for vision models.

## Keeping your model library tidy

Models take disk space. A habit worth building:

- Every few months, run `ollama list`.
- Delete models you have not used in a while with `ollama rm <name>`.
- Before downloading a big model (13B+), confirm you have enough free disk space. On Windows, open File Explorer and look at "Free space" on your C: drive. On Mac, choose Apple menu > System Settings > General > Storage. On Linux, type `df -h` in the terminal.

## What to expect: speed and quality

Local models are not as fast or as polished as the big public chatbots you may have used. That is the trade-off for privacy. On a modest laptop:

- A 3B model answers a short question in a few seconds.
- A 7B model takes five to fifteen seconds for a paragraph.
- The first answer after starting Ollama can take longer because the model loads into memory.

Quality is impressive for everyday writing, but local models can make mistakes, invent facts, or miss nuance. Always read what the model writes before you use it, especially for anything important.

## Your model-selection checklist

Print this or copy it into a notes app.

- [ ] I know how much RAM my computer has.
- [ ] I downloaded and tried `llama3.2`.
- [ ] I downloaded and tried `phi3.5`.
- [ ] I tried `qwen2.5` if I have 8 GB of RAM or more.
- [ ] I typed `ollama list` to see my downloaded models.
- [ ] I removed at least one model I do not need with `ollama rm`.
- [ ] I tested one writing task (email, summary, or story).
- [ ] I confirmed the model works with my Wi-Fi turned off.

## Quick reference: popular models at a glance

Here is a beginner-friendly shortlist from Ollama's library. All are free, and all run offline once downloaded.

| Model | Size | Best for | Try it with |
|-------|------|----------|-------------|
| llama3.2 | ~2 GB | Everyday questions, emails, short summaries | `ollama run llama3.2` |
| phi3.5 | ~2 GB | Reasoning, explaining topics, coding help | `ollama run phi3.5` |
| qwen2.5 | ~4.7 GB | Stories, articles, many languages | `ollama run qwen2.5` |
| llama3.1 | ~4.9 GB | Multi-step instructions, comparing documents | `ollama run llama3.1` |
| nemotron-mini | ~2 GB | Very fast short answers on modest hardware | `ollama run nemotron-mini` |

You do not need all of these. Start with `llama3.2`, add one or two more as you get comfortable.

## Your first week with models: a simple plan

- Day 1: Run `llama3.2`. Ask it one question you would normally type into a search engine.
- Day 2: Ask it to rewrite something you wrote (an email, a message, a paragraph).
- Day 3: Try `phi3.5` for a reasoning question ("explain this topic like I'm five").
- Day 4: Try `qwen2.5` if you have 8 GB of RAM or more.
- Day 5: Run `ollama list`, remove any model you did not like, and save your favorite draft to your `AI-Drafts` folder.

After that, you know more about local AI than most people. Move on to **Private Drafting** when you are ready.

## When to upgrade to a bigger model

Stick with small models (3B) until you notice a limitation. Signs you are ready for a bigger model (7B–8B):

- The small model's answers feel vague or miss the point of your question.
- You need the model to follow several instructions at once.
- You are writing longer pieces and want more coherent structure.
- Your computer has 8 GB of RAM or more and answers feel fast enough to try something bigger.

Bigger models are not always better for simple tasks. A 3B model writing a short email is just as good as a 70B model, and it answers in a fraction of the time. Use the smallest model that does the job well.

## Models for coding and technical writing

If you write code, scripts, or technical documentation, `phi3.5` and `llama3.1` are good starting points. Try prompts like:

```
Write a Python script that renames all .txt files in a folder to .bak.
```

or:

```
Explain what this command does, line by line: curl -fsSL https://ollama.com/install.sh | sh
```

Local models can help with code, but always test any script or command the model suggests before you run it, especially commands that delete files or change settings.

## Non-English and multilingual models

qwen2.5 and the llama family support many languages. To try your language:

```bash
ollama run qwen2.5
```

Then ask a question in your language:

```
¿Cuál es la capital de Japón?
```

or:

```
Parlez-moi de la cuisine italienne en trois phrases.
```

If the answers feel natural, you are set. If they seem off, try asking the model to reply explicitly in your language:

```
Answer in German: Was ist dein Lieblingsbuch?
```

## Keeping track of model versions

Ollama updates its library occasionally, and new versions of models appear. If you download a model today and a better version comes out next year, you can download the new one alongside it:

```bash
ollama pull llama3.2
```

Then run the one you prefer. Old models stay on your computer until you remove them with `ollama rm`, so you never lose access to a version you like.

## What comes next

You have Ollama installed and a shortlist of models to try. The next guide, **Private Drafting**, shows you how to use these models for real writing projects — letters, blog posts, client emails, book drafts — without creating an account and without sending anything to the cloud. After that, **Backing Up Your Local AI** shows you how to keep copies of your models so you never lose them.

Take your time trying models. There is no cost per message, no subscription, and no one watching. Your AI stays on your computer.

---

**About Asdale Dynamics, LLC**
This guide is published by Asdale Dynamics, LLC (Indiana, formed October 2026), founded by Dylan Asdale, a registered nurse turned AI author. Dylan writes *The Massive AI Manual* and runs dylanasdale.github.io, explaining AI "like a friend would": plain English, step by step, never condescending. This guide is educational material about running software locally. It is not medical advice.
