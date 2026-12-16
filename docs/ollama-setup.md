# Setting Up Ollama: Your Private, Offline AI

**Written for beginners by Asdale Dynamics, LLC**  
Part of *The Massive AI Manual* series — AI explained like a friend would: plain English, step by step, never condescending.

## What this guide is for

You want to use AI without sending your writing, your client notes, your drafts, or your personal information to a public chatbot on the internet. You do not want to make an account. You do not want a credit card requirement. You want the AI to run on your own computer, and you want it to keep working even if your internet goes down.

This guide shows you how to install Ollama, run your first local AI model, and keep everything private and offline. It assumes you have never used a terminal before. If you can copy and paste, you can do this.

Ollama is a free, open-source program that downloads and runs AI models directly on your computer. When Ollama is running, your prompts and the model's answers never leave your machine unless you explicitly choose to share them. No account. No cloud. No subscriptions.

## What you need before you start

### A computer

Ollama runs on:

- Windows 10 or 11
- macOS 11 or newer (Apple Silicon or Intel)
- Most Linux distributions

Almost any computer bought in the last five to seven years can run at least one small AI model locally. You do not need a gaming PC or an expensive graphics card to get started. A small model runs fine on a regular laptop.

### Internet access (just for the first download)

You need internet once, to download Ollama and your first model. After that, everything works fully offline. You can turn off Wi-Fi, unplug the ethernet cable, and the AI will still answer your prompts.

### About ten gigabytes of free disk space

A small model takes about two to five gigabytes. Larger models take more. Make sure you have at least ten gigabytes free so you have room to try a couple of different models.

## Step 1: Download and install Ollama

### On Windows

1. Open your web browser and go to [ollama.com](https://ollama.com).
2. Click the big **Download** button.
3. Choose **Windows**.
4. The installer file downloads. Open it (usually named something like `OllamaSetup.exe`).
5. Follow the prompts. Accept the license agreement. Choose the default installation folder.
6. Click **Install**, then click **Finish** when it is done.

Ollama installs as a background service. That means it starts automatically when you turn on your computer and keeps running quietly in the background. You do not need to open it manually.

To confirm it installed, open the Command Prompt or PowerShell. Press the Windows key, type `cmd`, and press Enter. In the black window that opens, type:

```bash
ollama --version
```

Then press Enter.

You should see something like:

```
ollama version is 0.6.x
```

The exact number may be newer. If you see a version number, Ollama is installed. If you see `"ollama" is not recognized`, restart your computer and try again. If it still does not work, reinstall from ollama.com.

### On Mac

1. Open your web browser and go to [ollama.com](https://ollama.com).
2. Click **Download**.
3. Choose **macOS**.
4. The file downloads (usually named `Ollama-darwin.zip`). Open it.
5. Drag the Ollama app into your **Applications** folder.
6. Open Ollama from your Applications folder or Spotlight.

The first time you open Ollama, macOS may warn you that it is an app you downloaded from the internet. That is normal. Click **Open**. Ollama adds an icon to your menu bar (near the clock at the top right of your screen). Click that icon to see whether Ollama is running.

Open the Terminal. Press Command + Space, type `Terminal`, and press Enter. Type:

```bash
ollama --version
```

Then press Enter. You should see a version number like `ollama version is 0.6.x`.

### On Linux

1. Open your terminal.
2. Run the official install script:

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

This downloads and runs Ollama's installer. You may be asked for your computer password. Type it and press Enter. Note that when you type a password in the terminal, nothing appears on the screen — no stars, no dots. That is normal. Just type it and press Enter.

3. When the installer finishes, check the version:

```bash
ollama --version
```

You should see a version number.

If the `curl` command is not found, install it first. On Ubuntu or Debian:

```bash
sudo apt update && sudo apt install curl -y
```

Then run the Ollama install script again.

### What "running as a service" means

On Windows and Mac, Ollama runs as a background service after installation. You do not need to keep an Ollama window open to use it. It starts when your computer starts. On Linux, the install script usually sets up Ollama as a system service too. You can check whether it is running with:

```bash
ollama serve
```

If Ollama is already running, this command says the port is already in use. That is fine — it means Ollama is up. If nothing happens and the command seems to hang, Ollama is running and serving on port 11434. Press Ctrl + C to stop the manual serve command without stopping Ollama itself.

## Step 2: Run your first model

Open your terminal (Command Prompt, PowerShell, Terminal, or your Linux terminal). Type:

```bash
ollama run llama3.2
```

Then press Enter.

### What happens next

1. Ollama checks whether you already have the `llama3.2` model. You do not, so it says it is downloading.
2. A progress bar appears. The `llama3.2` model is about two gigabytes. On a typical home connection, this takes a few minutes.
3. When the download finishes, Ollama prints a prompt like this:

```
>>> Send a message (/? for help)
```

### Your first conversation

Type something simple, like:

```
Hello! Can you tell me a short joke?
```

Press Enter. The model answers right there in your terminal. Everything you type and everything it answers stays on your computer. Nothing went to a public chatbot.

Try another one:

```
Write a three-sentence bedtime story about a sleepy otter.
```

Press Enter. Read the answer. Notice that it came back quickly and that your internet could have been unplugged the whole time after the download finished.

To end the session and return to the normal command prompt, type:

```
/bye
```

Then press Enter. Or press Ctrl + D.

## Step 3: Try a few more models (optional)

Ollama lets you swap models easily. Each model has a name and a size. Try a smaller, faster one:

```bash
ollama run phi3.5
```

`phi3.5` is about two gigabytes and answers quickly on modest hardware. When you are done, type `/bye`.

To see which models you have downloaded:

```bash
ollama list
```

You will see a table with the model name, size, and when you last used it.

To remove a model you no longer want (to free up disk space):

```bash
ollama rm llama3.2
```

Replace `llama3.2` with whatever model name you want to delete. The model is removed from your computer. Nothing is sent anywhere.

## Step 4: Confirm everything is offline

Here is a simple test so you can see for yourself that your data stays local.

1. With Ollama running, turn off your Wi-Fi or unplug your internet.
2. Open your terminal and run:

```bash
ollama run phi3.5
```

3. Ask it a question:

```
What is the capital of Japan?
```

4. It answers instantly, with no internet.

5. Type `/bye` to exit.

Because the model file lives on your hard drive, Ollama does not need the internet to think. Your prompts never travel over the network. This is the core idea of private, local AI.

## Understanding models, sizes, and your computer's memory

Before you download more models, it helps to know a few basics.

### Models are files

An AI model in Ollama is just a file (or a set of files) stored on your computer. When you run `ollama run <name>`, Ollama loads that file into your computer's memory and uses it to generate text.

### Size and RAM

Bigger models are smarter but need more memory (RAM) and disk space. Here is a rough beginner's guide:

| Model size | Disk space | RAM needed | Best for |
|------------|------------|------------|----------|
| Small (1–3 billion parameters) | 2–4 GB | 4–8 GB | Quick answers, emails, simple drafting, older laptops |
| Medium (7–8 billion parameters) | 4–5 GB | 8–16 GB | Most writing tasks, good all-rounder |
| Large (13–70 billion parameters) | 8–40 GB | 16–64 GB+ | Complex reasoning, coding, long documents |

"Parameters" are just the number of internal settings the model learned during training. More parameters usually means smarter answers, but also more memory and slower responses.

### Start small

For your first week, stick to small models like `llama3.2` (2 GB) or `phi3.5` (2 GB). They are friendly to older or modest computers and they download quickly. You can always try a bigger model later.

### Your computer's RAM

If you are not sure how much RAM your computer has:

- **Windows:** Press Ctrl + Shift + Esc to open Task Manager. Click **Performance**, then **Memory**. It shows how many gigabytes you have and how much is in use.
- **Mac:** Click the Apple menu, choose **About This Mac**, then look for **Memory**.
- **Linux:** In the terminal, type `free -h`. The `Mem:` line shows your total memory.

If Ollama feels slow, close other programs (web browsers with many tabs, especially) to free up memory, or switch to a smaller model.

## Where Ollama stores models

Ollama keeps downloaded models in a folder on your computer. You do not need to touch this folder, but it is useful to know where it is in case you want to back it up (see the backups guide).

- **Windows:** `C:\Users\<YourName>\.ollama\models`
- **Mac:** `~/.ollama/models`
- **Linux:** `/usr/share/ollama/.ollama/models` or `~/.ollama/models` depending on how you installed

Do not delete files inside this folder manually. Use `ollama rm <modelname>` to remove models safely.

## Keeping Ollama updated

New versions of Ollama come out occasionally with fixes and improvements.

- **Windows and Mac:** Go to ollama.com and download the installer again. Run it. It updates Ollama while keeping your models.
- **Linux:** Run the install script again:

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

Your downloaded models stay in place. You do not lose anything.

## Common beginner problems and fixes

### "Command not found: ollama"

This means the terminal cannot find the Ollama program.

- **Windows:** Restart your computer. The installer adds Ollama to your system path, but the change sometimes takes effect only after a restart.
- **Mac:** Make sure you dragged Ollama into your Applications folder and opened it at least once. Then restart your terminal.
- **Linux:** The install script usually handles this. If not, log out and log back in, or restart.

### Downloads are very slow

Model files are large (two to five gigabytes for small models). Your download speed depends on your internet connection. If a download seems stuck, wait a few minutes. If it fails, run the same `ollama run <name>` command again — Ollama resumes downloads where they left off.

### Ollama is slow to answer

Close browser tabs and other programs to free up RAM. Switch to a smaller model like `phi3.5`. On older computers, the first answer after starting a model can take ten to thirty seconds while the model loads into memory. Later answers are faster.

### macOS says Ollama cannot be opened

Right-click (or Control-click) the Ollama app in your Applications folder, choose **Open**, and click **Open** in the dialog that appears. This tells macOS you trust the app.

## Your offline AI checklist

Print this page or copy it into a notes app. Check each box when you finish it.

- [ ] I downloaded and installed Ollama from ollama.com.
- [ ] `ollama --version` shows a version number in my terminal.
- [ ] I ran `ollama run llama3.2` and had a short conversation.
- [ ] I typed `/bye` to exit the conversation.
- [ ] I ran `ollama list` and saw my downloaded model.
- [ ] I tested that Ollama answers while my Wi-Fi is turned off.
- [ ] I know how much RAM my computer has.
- [ ] I know where to find the backups guide to save my models.

## Your first week with Ollama

- Day 1: Install Ollama and confirm `ollama --version` works.
- Day 2: Run `ollama run llama3.2` and ask it one question.
- Day 3: Try a second short conversation and type `/bye` to exit.
- Day 4: Unplug your Wi-Fi and confirm the model still answers.
- Day 5: Run `ollama list` and see your downloaded model.

After that, you are ready for the **Choosing Your First Models** guide.

## Keeping your sessions tidy

Each time you run `ollama run <model>`, you start a conversation. The model remembers what you said earlier in that same conversation, which is helpful when you are refining a draft. But it also means the model's memory fills up over a long chat, and answers can get slower or forgetful.

Beginner habit: start a fresh conversation for each new task. Type `/bye` to end the current session, then run the model again for the next task. This keeps each conversation short and focused.

If you are working on several projects in one day — say, a client email in the morning and a blog post in the afternoon — use separate sessions so the model does not mix up details from one project with the other.

## Ollama on an older or limited computer

You do not need a new or expensive computer to run local AI. If your computer is older or has modest memory, try these tips:

- **Use the smallest models.** `llama3.2` and `phi3.5` (about 2 GB each) are designed to run well on ordinary laptops.
- **Close other programs.** Web browsers with many tabs use a lot of memory. Close them before running a model so Ollama has more RAM to work with.
- **Expect a slow first answer.** The first response after starting a model can take ten to thirty seconds while the model loads into memory. Later answers in the same session are faster.
- **Keep answers short.** Ask the model to keep replies brief ("in three sentences," "under 100 words"). Short answers generate faster than long ones.
- **Restart occasionally.** If Ollama feels sluggish after many sessions, restart your computer. This clears memory and gives Ollama a fresh start.

If even a 2 GB model feels too slow, your computer may benefit from more RAM, but for everyday writing the small models usually work fine.

## Uninstalling Ollama

If you ever want to remove Ollama completely:

- **Windows:** Go to Settings > Apps > Installed apps, find Ollama, and click Uninstall. Then delete the `.ollama` folder in your user folder if you also want to remove your models.
- **Mac:** Drag Ollama from your Applications folder to the Trash. Then, in Terminal, run `rm -rf ~/.ollama` if you want to delete your models and settings. Be careful with this command — it deletes everything inside `.ollama` permanently.
- **Linux:** Remove Ollama with your package manager or run the uninstall steps for your distribution, then delete `~/.ollama` if you no longer need the models.

Uninstalling Ollama does not affect anything else on your computer. Your documents, emails, and other files are safe.

## Glossary: words you will see in this guide

- **Model:** A file (or set of files) that contains an AI's learned patterns. Running a model means loading that file into memory so it can answer questions.
- **Parameters:** Internal settings the model learned during training, counted in billions (3B, 7B, etc.). More parameters usually mean smarter answers but more memory and disk use.
- **Quantization:** A way of shrinking a model file so it takes less space, with a small trade-off in precision. Tags like `q4_K_M` describe the level of shrinking.
- **Context window:** How much text the model can keep in mind at once, measured in tokens (roughly word pieces).
- **Terminal:** The text-based app where you type commands (Command Prompt, PowerShell, Terminal, or a Linux terminal).
- **Local / offline:** Running on your own computer without sending data over the internet.
- **RAM:** Your computer's short-term memory. Models are loaded into RAM to run.

## Printable quick-reference card

Copy this into a notes app or print it and tape it near your computer:

```
Ollama quick reference
----------------------
Check version:       ollama --version
List models:         ollama list
Run a model:         ollama run <name>
Exit a chat:         /bye
Remove a model:      ollama rm <name>
Test offline:        unplug Wi-Fi, run ollama run <name>, ask a question
Update Ollama:       re-run the installer from ollama.com
```

Keep this card handy. Most of what you will ever do with Ollama fits on these seven lines.

## What comes next

You now have a private AI running on your own computer. The next guide, **Choosing Your First Models**, helps you pick models for different tasks like writing, summarizing, and coding. After that, **Private Drafting** shows you how to use Ollama for real writing projects without ever creating an account. Finally, **Backing Up Your Local AI** shows you how to keep copies of your models so you never lose them.

Take your time. There is no rush, no account to manage, and no one watching what you type. Your AI stays on your computer, where it belongs.

---

**About Asdale Dynamics, LLC**  
This guide is published by Asdale Dynamics, LLC (Indiana, formed October 2026), founded by Dylan Asdale, a registered nurse turned AI author. Dylan writes *The Massive AI Manual* and runs dylanasdale.github.io, explaining AI "like a friend would": plain English, step by step, never condescending. This guide is educational material about running software locally. It is not medical advice.
