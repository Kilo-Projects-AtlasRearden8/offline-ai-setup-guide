# Private Drafting with Your Local AI

**Written for beginners by Asdale Dynamics, LLC**  
Part of *The Massive AI Manual* series — AI explained like a friend would: plain English, step by step, never condescending.

## What this guide is for

You have Ollama installed. You have a model or two downloaded. Now you want to actually use the AI for real writing: emails, letters, blog posts, client messages, book drafts, social media captions, meeting notes, and more. You want to do it without creating an account, without typing your personal details into a website, and without wondering who can read what you write.

This guide shows you how to draft privately with Ollama, from opening a conversation to saving your finished text. It assumes you are not technical. If you can copy, paste, and save a file, you can do everything here.

## Why draft locally

When you use a public chatbot, your prompt travels over the internet to a company's servers. That company may store your message, use it to train future models, or share it with vendors. You usually cannot see exactly what happens to it, and you cannot truly delete it.

With Ollama running locally:

- Your prompt never leaves your computer.
- The model's answer is generated on your machine.
- No account is required.
- No email address, phone number, or credit card is ever collected.
- You can unplug the internet and keep writing.

This matters for personal letters, health-related writing, client work, unfinished book drafts, or anything you would not want posted on a public bulletin board.

## What local AI is good at — and what it is not

Local models are strong at:

- Rewriting sentences to sound friendlier, firmer, or more professional
- Summarizing notes you wrote
- Turning bullet points into a full email
- Suggesting subject lines or titles
- Checking whether a paragraph is easy to read
- Brainstorming ideas for a story or blog post
- Formatting text into lists, tables, or markdown

Local models are not:

- A replacement for your judgment. Always read the output before you send or publish it.
- Able to browse the internet or look up current events unless you paste the information in first.
- Perfect at facts. They can invent dates, names, or details. Treat them as a writing assistant, not a reference librarian.
- Medical, legal, or financial advisors. If you are drafting something related to health, law, or money, show it to a qualified professional before you act on it.

## Starting a private drafting session

Open your terminal and run a model. For everyday writing, `llama3.2` or `phi3.5` are good starting choices:

```bash
ollama run phi3.5
```

Wait for the prompt:

```
>>> Send a message (/? for help)
```

Now type what you want help with. Here is a first example:

```
Help me write a polite email to my landlord asking for a repair. The kitchen faucet leaks. Keep it short and friendly.
```

Press Enter. The model drafts an email right there in your terminal. Read it. If it is too formal, say:

```
Make it sound more casual, like I'm texting a neighbor.
```

Press Enter again. The model revises it in the same conversation. It remembers what you said earlier in this session, so you can keep refining.

When you have a draft you like, you need to get it out of the terminal and into a file. The easiest way is to select the text with your mouse, copy it (Ctrl + C on Windows/Linux, Command + C on Mac), and paste it into a text editor:

- **Windows:** Notepad, Notepad++, or VS Code
- **Mac:** TextEdit (choose Format > Make Plain Text) or Notes
- **Linux:** gedit, Kate, nano, or VS Code

Save the file with a clear name, like `landlord-email-draft.txt`.

To end the session, type:

```
/bye
```

## Copying text out of the terminal

Terminals can be finicky with copying. Here is how to do it reliably:

- **Windows Command Prompt or PowerShell:** Click the icon in the top-left corner of the window, choose **Edit > Mark**, select the text with your mouse, press Enter to copy. Or right-click the selected text and choose **Copy**. In newer Windows Terminal, just select with the mouse and press Ctrl + Shift + C.
- **Mac Terminal:** Select the text with your mouse, then press Command + C. Or choose Edit > Copy from the menu.
- **Linux:** Select the text with your mouse; it is often copied automatically. Press Ctrl + Shift + C to be sure, or right-click and choose Copy.

If the terminal only shows part of a long answer, ask the model to break its reply into chunks, or ask it to write directly to a file using the method below.

## Saving drafts directly to a file

Copying and pasting works, but for longer drafts it is easier to save straight to a file. Ollama does not have a built-in "save to file" button, but you can use your terminal to send a prompt and save the answer.

### On Mac and Linux

The terminal has a command called `curl` that can talk to Ollama directly. Ollama runs a small web server on your computer at `http://localhost:11434`. You can send it a prompt and save the reply to a file.

Create a file named `prompt.txt` with your request:

```text
Write a thank-you note to a client who hired me for a photography project. Keep it warm and under 150 words.
```

Then run:

```bash
curl http://localhost:11434/api/generate -d "{
  \"model\": \"phi3.5\",
  \"prompt\": \"$(cat prompt.txt)\",
  \"stream\": false
}" | grep -o '"response":"[^"]*"' | sed 's/"response":"//;s/"$//' > thank-you-note.txt
```

Open `thank-you-note.txt` in your text editor. The model's answer is saved there.

That command looks intimidating, but you only need to change two things:

1. `"model": "phi3.5"` — use whichever model you like.
2. The text inside `prompt.txt` — your actual request.

Save the whole command in a file named `draft.sh` so you can reuse it:

```bash
bash draft.sh
```

### On Windows

PowerShell has a similar approach. Create `prompt.txt`, then run:

```powershell
$body = @{ model = "phi3.5"; prompt = (Get-Content prompt.txt -Raw); stream = $false } | ConvertTo-Json
Invoke-RestMethod -Uri http://localhost:11434/api/generate -Method Post -Body $body -ContentType "application/json" | Select-Object -ExpandProperty response | Out-File -FilePath thank-you-note.txt -Encoding utf8
```

Open `thank-you-note.txt` in Notepad to read the draft.

### A simpler Windows option

If the PowerShell command feels like too much, there is nothing wrong with copy and paste. Many beginners draft in the terminal and paste into Notepad. Use whichever method feels comfortable.

## Prompting: how to ask for what you want

The model does not know what you need unless you tell it. Good prompts include four ingredients:

1. **Who you are writing to** (a landlord, a client, a friend, a blog reader)
2. **What you want** (an email, a letter, a summary, a social media post)
3. **Tone** (friendly, formal, apologetic, enthusiastic)
4. **Length** (short, one paragraph, 300 words, under 100 words)

### Example: asking for a rewrite

You wrote a rough email to a client and want it polished. Paste your draft into the prompt:

```
Rewrite this email to sound professional and kind. The client paid late. Ask them to pay by Friday without being rude:

"hey sorry about the invoice i know youre busy can u pay soon thx"
```

The model might return:

```
Subject: Invoice reminder

Hi [Client Name],

I hope you're doing well. I'm writing to follow up on the invoice sent on [date], which is now past due. Could you please arrange payment by this Friday?

Let me know if you have any questions or if there is an issue I can help with.

Best regards,
[Your Name]
```

### Example: turning notes into a message

You took messy notes after a meeting. Turn them into a clear update:

```
Turn these meeting notes into a short update email for the team:

- Met with the printer on Tuesday
- They need the final files by next Monday
- Paper stock is available in white or cream
- Cost is $240, deposit already paid
- Need someone to approve the proof
```

### Example: writing from scratch

```
Write a 200-word blog post about why I keep a paper planner. Tone: warm and personal. Audience: other people who feel overwhelmed by apps.
```

## Refining a draft in the same session

The model remembers what you said earlier in the current Ollama session. Use that. If the first draft is too long:

```
Make it half as long.
```

Too stiff:

```
Sound more like a real person talking, less like a robot.
```

Missing something:

```
Add a sentence offering to answer questions.
```

Wrong audience:

```
Rewrite this for a customer who is not technical.
```

Each time, the model builds on the previous draft. When you are happy, copy the final version into your text editor and save it.

## Keeping drafts organized

Create one folder for your local AI drafts. On your computer, make a folder like:

- **Windows:** `C:\Users\<YourName>\Documents\AI-Drafts`
- **Mac:** `/Users/<YourName>/Documents/AI-Drafts`
- **Linux:** `/home/<YourName>/Documents/AI-Drafts`

Inside it, keep subfolders by project:

```
AI-Drafts/
  Clients/
  Personal/
  Book/
  Blog/
  Templates/
```

Name files with dates so you can find them later:

```
2026-01-15 landlord-faucet-email.txt
2026-01-16 client-thank-you-note.txt
2026-01-17 blog-paper-planner-draft.txt
```

## Working with sensitive information

This is the reason to run AI locally. You can paste details you would never put in a public chatbot:

- A client's project description (without their name, if you want to be extra careful)
- A draft of a personal letter about health or family matters
- Notes from a shift at work (change names first, just in case)
- A draft resignation letter or negotiation email

Even though everything stays on your computer, practice good habits:

- Do not type actual passwords, credit card numbers, or Social Security numbers into the model.
- If you are writing about real people, consider changing names and identifying details in the draft you paste in.
- Remember that anything you type is stored only on your computer, but your computer itself should be protected with a password or login.

This guide is educational. It is not medical advice, legal advice, or financial advice. If you are drafting something related to health, law, or money, have a qualified professional review it before you act.

## A real example: drafting a client email end to end

Here is a full beginner walkthrough. Imagine you are a freelance photographer, and a client wants to reschedule a shoot.

1. Start Ollama:

   ```bash
   ollama run llama3.2
   ```

2. Paste your request:

   ```
   Write a friendly email to a wedding client. They want to move their shoot from next Saturday to the following Sunday. I still have availability. Ask them to confirm the new time and remind them the deposit is already paid. Keep it under 120 words.
   ```

3. Read the draft. It might look like:

   ```
   Hi [Client Name],

   Thanks for reaching out. I can move your shoot to the following Sunday — I have availability that day.

   Please let me know if that new time works for you, and I'll update the calendar. Your deposit is already paid, so nothing else is needed on that end.

   Looking forward to it!

   [Your Name]
   ```

4. Refine:

   ```
   Add a line asking for their phone number in case of weather changes.
   ```

5. Copy the final version into a text editor, save it as `2026-01-20 wedding-reschedule-email.txt` in your `AI-Drafts/Clients` folder, and type `/bye` to end the session.

You drafted a real client message without creating an account, without uploading anything, and with no one but you seeing the words.

## Prompt templates to copy and paste

Save these in a notes file and fill in the blanks:

**Rewrite for tone:**

```
Rewrite the following to sound [friendly / professional / apologetic / enthusiastic]. Keep it under [100] words:

"[paste your draft]"
```

**Turn notes into a message:**

```
Turn these notes into a [email / letter / message] for [who]. Include [key detail 1] and [key detail 2]. Tone: [tone].

[paste your notes]
```

**Summarize:**

```
Summarize the following in [three bullet points]. Use plain language:

"[paste text]"
```

**Write from scratch:**

```
Write a [length] [email / letter / post] to [who] about [topic]. Tone: [tone].
```

**Simplify:**

```
Rewrite the following so an eighth-grader can understand it:

"[paste text]"
```

## Longer projects: book chapters and articles

For longer writing, work in pieces. A model's context window limits how much it can remember at once, so do not paste an entire book chapter and ask for a rewrite all at once. Instead:

1. Paste one section at a time (a few paragraphs).
2. Ask for a rewrite or feedback on just that section.
3. Save each revised section into its own file.
4. Combine the files later in your word processor.

Example workflow for a blog post:

- Session 1: `Write an outline for a blog post about keeping a paper planner. Include an introduction, three sections, and a conclusion.` Save the outline.
- Session 2: Paste the introduction section. `Rewrite this introduction to be warmer and more personal.` Save it.
- Session 3: Paste section one. `Expand this with a specific example.` Save it.
- Repeat for each section.
- Combine all files into `blog-paper-planner-final.txt`.

## What to do when the model gets it wrong

Local models can:

- Invent facts or dates
- Miss the tone you asked for
- Get wordy or repetitive
- Forget instructions partway through a long reply

If that happens:

1. Do not use the output as-is.
2. Tell the model what was wrong and ask again: `Too formal. Rewrite like a casual email.`
3. If it keeps struggling, start a new session (`/bye`, then `ollama run <model>`) and try a simpler prompt.
4. Always read the final text yourself before sending or publishing.

## More worked examples

Here are three additional situations beginners commonly face, with the exact kind of prompt to use.

### Example A: A difficult conversation with a neighbor

You need to ask a neighbor to park their car so it does not block your driveway. You want to be firm but keep things friendly.

```
Write a short, friendly note to a neighbor. Ask them not to park in front of my driveway because I need to get in and out for work. Offer to talk if there is a problem. Keep it under 80 words.
```

### Example B: Turning a rough idea into a blog post

You have a half-written idea about gardening and want structure.

```
I want to write a blog post about growing tomatoes in containers. Create an outline with an introduction, four sections, and a conclusion. Then write the introduction in a warm, encouraging tone. Keep the introduction under 120 words.
```

Save the outline and introduction as separate files, then work through the sections one at a time in new sessions.

### Example C: Summarizing a long article you wrote

You wrote a long newsletter draft and want a short version for social media.

```
Summarize the following text into three short paragraphs suitable for a Facebook post. Keep the tone upbeat:

[paste your newsletter text]
```

## Building a personal template library

Save the prompts that work well for you in a file named `prompt-templates.txt` inside your `AI-Drafts` folder. Over time you will build a small library you can reuse:

```
EMAIL-REQUEST: Rewrite the following to sound polite and professional. Keep it under 100 words:

"[draft]"

SUMMARY: Summarize the following in three bullet points, plain language:

"[text]"

BLOG-INTRO: Write a warm, encouraging introduction for a blog post about [topic]. Under 120 words.
```

When you need a draft, open this file, copy the right template, paste in your content, and send it to Ollama. Templates save you from typing the same instructions over and over.

## Keeping versions of your drafts

AI drafts improve as you refine them, but sometimes you like an earlier version better. Keep simple version numbers in your filenames:

```
2026-01-15 landlord-email-v1.txt
2026-01-15 landlord-email-v2.txt
2026-01-15 landlord-email-final.txt
```

Storage is cheap, and text files are tiny. Keeping versions means you can always go back if a revision takes the draft in a direction you do not like.

## Reading the model's output critically

Local models are writing assistants, not authorities. Before you use anything the model writes:

- Read every word. Does it say what you meant?
- Check names, dates, and numbers. Models can invent them.
- Make sure the tone fits the person you are writing to.
- Remove anything that does not sound like you.

The model's job is to give you a starting point. Your job is to decide what stays and what goes.

## When to ask a human instead of the AI

Some things should not be drafted by AI alone, or at all:

- Legal documents (contracts, wills, leases): have a lawyer review.
- Medical or health-related decisions: talk to a qualified healthcare professional.
- Financial or tax decisions: talk to an accountant or financial advisor.
- Anything where getting it wrong could hurt someone: pause and ask a person you trust.

This guide is educational material. It is not medical, legal, or financial advice.

## Your private drafting checklist

- [ ] I ran `ollama run <model>` and had a conversation.
- [ ] I copied a draft out of the terminal and saved it as a text file.
- [ ] I used at least one prompt template from this guide.
- [ ] I refined a draft by asking the model to change tone or length.
- [ ] I created an `AI-Drafts` folder and saved at least two files in it.
- [ ] I drafted something I would not paste into a public chatbot.
- [ ] I read the final draft myself before using it.
- [ ] I know that this guide is educational, not professional advice.

## What comes next

You can now write privately on your own computer. The final guide in this series, **Backing Up Your Local AI**, shows you how to save copies of your Ollama models and your drafts so you never lose them, even if your computer breaks or you reinstall everything.

Take your time. There is no per-message fee, no subscription, and no one watching what you type. Your words stay yours.

---

**About Asdale Dynamics, LLC**  
This guide is published by Asdale Dynamics, LLC (Indiana, formed October 2026), founded by Dylan Asdale, a registered nurse turned AI author. Dylan writes *The Massive AI Manual* and runs dylanasdale.github.io, explaining AI "like a friend would": plain English, step by step, never condescending. This guide is educational material about running software locally. It is not medical, legal, or financial advice.
