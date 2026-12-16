# Backing Up Your Local AI

**Written for beginners by Asdale Dynamics, LLC**  
Part of *The Massive AI Manual* series — AI explained like a friend would: plain English, step by step, never condescending.

## What this guide is for

You have Ollama installed, models downloaded, and drafts saved. Now you want to make sure none of it disappears if your computer breaks, gets lost, or you need to reinstall everything. You want a simple, offline backup routine that does not require an account, a credit card, or uploading anything to the cloud.

This guide shows you how to back up your Ollama models and your writing drafts, how to restore them on the same computer or a new one, and how to make the process a habit. It assumes no technical background beyond copying and pasting.

## What you should back up

There are two separate things to protect:

1. **Your Ollama models** — the AI files you downloaded (like `llama3.2`, `phi3.5`). These can be several gigabytes each. You can re-download them from Ollama's library anytime you have internet, but backing them up saves time and lets you work offline on a new computer.
2. **Your drafts and notes** — the text files you wrote with the AI's help (emails, letters, blog posts, book drafts). These are irreplaceable. Back these up most often.

You do not need to back up the Ollama program itself. You can always reinstall Ollama from [ollama.com](https://ollama.com) for free.

## Where Ollama stores models

Ollama keeps downloaded models in a hidden folder on your computer. You do not need to open it normally, but you do need to know where it is to back it up.

- **Windows:** `C:\Users\<YourName>\.ollama\models`
- **Mac:** `~/.ollama/models` (inside your home folder)
- **Linux:** `~/.ollama/models` or `/usr/share/ollama/.ollama/models`, depending on how you installed

The `.ollama` folder name starts with a dot, which makes it hidden on Mac and Linux. On Windows, you may need to turn on "Show hidden files, folders, and drives" in File Explorer to see it.

Do not rename or move files inside this folder by hand. To remove a model safely, always use:

```bash
ollama rm <modelname>
```

## Backing up models by copying the folder

The simplest backup is to copy the whole `models` folder to another place, like an external USB drive or a second folder on your computer.

### On Windows

Open File Explorer. Go to:

```
C:\Users\<YourName>\.ollama\models
```

Select everything in that folder, right-click, and choose **Copy**. Plug in your USB drive, open it, right-click, and choose **Paste**. Safely eject the drive when the copy finishes.

### On Mac

Open the Terminal. Copy the models folder to your Documents folder:

```bash
cp -r ~/.ollama/models ~/Documents/ollama-models-backup
```

To copy to a USB drive (usually mounted under `/Volumes`):

```bash
cp -r ~/.ollama/models "/Volumes/<YourUSBName>/ollama-models-backup"
```

### On Linux

```bash
cp -r ~/.ollama/models ~/Documents/ollama-models-backup
```

Or to a USB drive:

```bash
cp -r ~/.ollama/models /media/<YourName>/<USBName>/ollama-models-backup
```

The `cp -r` command means "copy recursively," which copies the folder and everything inside it.

## Restoring models from a folder backup

If you reinstall Ollama on the same computer or set it up on a new one, you can copy the backed-up `models` folder back into place.

1. Install Ollama from ollama.com if it is not installed yet.
2. Run Ollama once so it creates a fresh `.ollama` folder.
3. Close Ollama.
4. Copy your backed-up `models` folder into `~/.ollama/` (overwriting the empty one).
5. Start Ollama and run:

```bash
ollama list
```

You should see all your models. You can use them immediately, offline, without re-downloading.

## Exporting and importing individual models

Ollama also has built-in commands to save one model as a single file and load it later. This is handy for sharing a model between computers without copying the whole folder.

### Exporting a model

To save a model as a file:

```bash
ollama save llama3.2 -o ~/Documents/llama3.2.ollama
```

This creates `llama3.2.ollama` in your Documents folder. It is one file containing the model.

### Importing a model

To load that file back into Ollama (on the same computer or a new one with Ollama installed):

```bash
ollama load -i ~/Documents/llama3.2.ollama
```

After it finishes, run `ollama list` to confirm, then `ollama run llama3.2` to use it.

These commands work on Windows (PowerShell or Command Prompt), Mac, and Linux. The `-o` means output (save to file), and `-i` means input (load from file).

## Backing up your drafts

Your drafts are more important than your models because you cannot re-download them. Back them up often.

### The simple way

Copy your `AI-Drafts` folder (or wherever you save writing) to a USB drive:

- **Windows:** Copy the folder in File Explorer and paste it onto the USB drive.
- **Mac:** In Terminal:

  ```bash
  cp -r ~/Documents/AI-Drafts "/Volumes/<YourUSBName>/AI-Drafts-backup"
  ```

- **Linux:**

  ```bash
  cp -r ~/Documents/AI-Drafts /media/<YourName>/<USBName>/AI-Drafts-backup
  ```

### Backing up to a second folder on the same computer

If you do not have a USB drive, copy your drafts to a different folder:

```bash
cp -r ~/Documents/AI-Drafts ~/Documents/AI-Drafts-backup
```

This protects you against accidental deletion, but not against a broken computer. For real protection, use a USB drive, an external hard drive, or copy the folder to another computer you own.

## Making a backup habit

Backups only help if you actually do them. Here is a simple routine:

**After each writing session:**
- Save your draft files. (You are already doing this if you save to your `AI-Drafts` folder.)

**Once a week:**
- Copy your `AI-Drafts` folder to your USB drive or external drive.
- Verify the copy opened and your files are there.

**Once a month, or before a big change (new computer, OS reinstall):**
- Back up your Ollama `models` folder.
- Test `ollama list` after restoring.

## A simple backup script you can reuse

You can save these commands in a small script file so you never have to type them from memory.

### On Mac and Linux

Create a file named `backup-ai.sh` in your Documents folder:

```bash
#!/bin/bash
# Backs up Ollama models and AI drafts to a backup folder.
# Run this with: bash backup-ai.sh

MODELS_BACKUP="$HOME/Documents/ollama-models-backup"
DRAFTS_BACKUP="$HOME/Documents/AI-Drafts-backup"

echo "Backing up Ollama models..."
cp -r "$HOME/.ollama/models" "$MODELS_BACKUP"

echo "Backing up AI drafts..."
cp -r "$HOME/Documents/AI-Drafts" "$DRAFTS_BACKUP"

echo "Done. Backups are in:"
echo "  $MODELS_BACKUP"
echo "  $DRAFTS_BACKUP"
```

Make it runnable and run it:

```bash
chmod +x ~/Documents/backup-ai.sh
bash ~/Documents/backup-ai.sh
```

### On Windows (PowerShell)

Save a file named `backup-ai.ps1` in your Documents folder:

```powershell
$modelsBackup = "$HOME\Documents\ollama-models-backup"
$draftsBackup = "$HOME\Documents\AI-Drafts-backup"

Write-Host "Backing up Ollama models..."
Copy-Item -Path "$HOME\.ollama\models" -Destination $modelsBackup -Recurse -Force

Write-Host "Backing up AI drafts..."
Copy-Item -Path "$HOME\Documents\AI-Drafts" -Destination $draftsBackup -Recurse -Force

Write-Host "Done. Backups are in:"
Write-Host "  $modelsBackup"
Write-Host "  $draftsBackup"
```

Run it in PowerShell:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
$HOME\Documents\backup-ai.ps1
```

You only need to change the execution policy once on your computer.

## Moving to a new computer

Here is the full checklist for taking your local AI to a new machine:

1. On the old computer, back up `~/.ollama/models` and your `AI-Drafts` folder to a USB drive.
2. On the new computer, install Ollama from ollama.com.
3. Run Ollama once, then close it.
4. Copy the `models` folder from the USB drive into `~/.ollama/` on the new computer.
5. Copy your `AI-Drafts` folder to `~/Documents/` on the new computer.
6. Start Ollama and run `ollama list`. Your models should appear.
7. Run `ollama run llama3.2` to test that everything works.

Nothing uploads to the internet during this move (except the initial Ollama download). Your models and drafts travel only on your USB drive.

## Testing that your backup works

A backup you have never tested is not really a backup. Once in a while, do a restore drill:

1. Copy your backed-up `models` folder to a temporary folder on your desktop.
2. Temporarily rename your real models folder:

   - **Mac/Linux:** `mv ~/.ollama/models ~/.ollama/models-backup-test`
   - **Windows:** rename the folder in File Explorer to `.ollama/models-backup-test`

3. Copy your backup into place:
   - **Mac/Linux:** `cp -r ~/Desktop/models ~/.ollama/models`
   - **Windows:** copy the backup folder back to `C:\Users\<YourName>\.ollama\models`

4. Start Ollama and run `ollama list`. If your models show up, the backup works.
5. When you are satisfied, delete the test folder and rename the real one back if needed.

## How much space do backups take?

- A 3-billion model like `llama3.2` is about 2 GB.
- A 7-billion model like `qwen2.5` is about 4.7 GB.
- Text drafts are tiny — thousands of pages of writing take less space than one photo.

A USB flash drive of 32 GB or 64 GB is more than enough for several models and all your writing. You can buy one at any office or electronics store.

## Cloud sync is optional — and you can skip it

You might be tempted to back up to Dropbox, Google Drive, iCloud, or OneDrive. That works, but it means your files leave your computer and live on someone else's servers. For a privacy-first setup, a USB drive or external hard drive kept in your desk is the simplest choice. If you do use cloud sync, understand that your drafts and model files are then stored by that service, not just by you.

## Your offline backup checklist

Print this or copy it into a notes app.

- [ ] I know where my Ollama models folder is.
- [ ] I copied the `models` folder to a USB drive or external drive.
- [ ] I ran `ollama list` and know which models I have.
- [ ] I exported at least one model with `ollama save` and imported it with `ollama load`.
- [ ] I copied my `AI-Drafts` folder to a backup location.
- [ ] I opened a backup draft file to confirm it is readable.
- [ ] I set a reminder to back up again next week.
- [ ] I have a plan for moving to a new computer (install Ollama, copy models, copy drafts).

## What this means

You now have a complete, private, offline AI setup:

1. Ollama installed and running on your computer (**Setup**)
2. Models chosen for your tasks and your computer's memory (**Model Selection**)
3. Private writing and drafting without accounts (**Private Drafting**)
4. Backups so nothing is lost (**Backups**)

Everything stays on your computer and on the drives you control. No accounts, no subscriptions, no cloud required.

If you ever feel stuck, come back to these guides. They are written to be read slowly, one step at a time.

## Automating backups on a schedule

Copying by hand works, but it is easy to forget. You can set your computer to run the backup automatically once a week.

### On Windows (Task Scheduler)

1. Open the Start menu, type **Task Scheduler**, and open it.
2. Click **Create Basic Task** on the right side.
3. Name it "Local AI Backup" and click Next.
4. Choose **Weekly**, pick a day and time, and click Next.
5. Choose **Start a program**, click Next.
6. For "Program/script," enter `powershell.exe`.
7. For "Add arguments," enter:

   ```
   -File "$HOME\Documents\backup-ai.ps1"
   ```

8. Click Next, then Finish.

Your computer will now run the PowerShell backup script once a week at the time you chose.

### On Mac

Macs use a system called `launchd` for scheduled tasks. The simplest beginner approach is to set a repeating Calendar reminder to run `bash ~/Documents/backup-ai.sh` once a week. Advanced users can create a LaunchAgent file in `~/Library/LaunchAgents/`; Apple's documentation covers that under "Creating Launch Daemons and Agents."

### On Linux (cron)

Open the terminal and type:

```bash
crontab -e
```

Add this line at the end of the file:

```
0 9 * * 0 bash $HOME/Documents/backup-ai.sh
```

This runs the backup every Sunday at 9:00 AM. Save and exit. Your system will run it automatically.

## Backup rotation: keeping older copies

If you overwrite the same backup folder every week, you only ever have the most recent copy. If you accidentally delete a draft and do not notice for two weeks, the older version is gone.

Simple rotation: keep weekly backups named by date:

```bash
cp -r ~/Documents/AI-Drafts ~/Documents/AI-Drafts-backup-$(date +%Y-%m-%d)
```

This creates folders like `AI-Drafts-backup-2026-01-18`. Old folders take almost no space because text files are tiny. Every few months, delete the oldest ones you no longer need.

## Where to store your backup drive

Keep your USB drive or external hard drive in a safe, dry place — a desk drawer or a firebox works. If you keep it plugged in all the time, it is protected against accidental deletion but not against fire, theft, or a computer failure that damages the desk. For the safest setup, unplug the drive after each backup and store it somewhere separate from your computer.

## What if the backup drive fails?

No storage lasts forever. The best protection is having copies in more than one place:

1. The originals on your computer.
2. A copy on a USB drive.
3. Optionally, a copy on a second computer you own, or on a different USB drive kept elsewhere (a relative's house, a safe deposit box).

You do not need all three. Even one USB backup puts you ahead of most people.

## A quick restore drill (test your backup)

Do this once so you know your backup actually works:

1. On your computer, make a temporary empty folder on your desktop named `restore-test`.
2. Copy one draft file from your backup drive into `restore-test`.
3. Open that file in your text editor. Can you read it? If yes, the backup is readable.
4. For models, copy your backed-up `models` folder to a temporary location and verify `ollama list` shows your models after restoring (see the "Restoring models from a folder backup" section earlier in this guide).
5. Delete the `restore-test` folder when you are done.

A backup you have tested is a backup you can trust.

## Your offline backup checklist

Print this or copy it into a notes app.

- [ ] I know where my Ollama models folder is.
- [ ] I copied the `models` folder to a USB drive or external drive.
- [ ] I ran `ollama list` and know which models I have.
- [ ] I exported at least one model with `ollama save` and imported it with `ollama load`.
- [ ] I copied my `AI-Drafts` folder to a backup location.
- [ ] I opened a backup draft file to confirm it is readable.
- [ ] I set a weekly reminder or scheduled task to back up again.
- [ ] I have a plan for moving to a new computer (install Ollama, copy models, copy drafts).
- [ ] I did a quick restore drill and confirmed my backup files open.

## How much space backups take

| What you are backing up | Typical size |
|-------------------------|--------------|
| One small model (llama3.2, phi3.5) | ~2 GB |
| One medium model (qwen2.5, llama3.1) | ~4–5 GB |
| Several models | 10–20 GB |
| All your text drafts | Usually under 100 MB |

A 32 GB or 64 GB USB flash drive is more than enough for several models and all your writing. You can buy one at any office or electronics store.

## A sample monthly backup routine

If you want a concrete schedule to follow, here is one that takes about fifteen minutes:

- Week 1: Copy your `AI-Drafts` folder to your USB drive. Open one file to confirm it reads correctly.
- Week 2: Copy your `AI-Drafts` folder again to a differently named folder (for example, add the date to the folder name) so you keep an older copy too.
- Week 3: Copy your `AI-Drafts` folder again, and copy your Ollama `models` folder if you downloaded new models since last month.
- Week 4: Restore drill — open a draft from your USB drive and run `ollama list` to confirm your models are still where you expect.

Repeat every month. The whole routine protects years of writing and all your models on one small USB drive. You do not need anything more complicated than this, and a fifteen-minute habit beats a perfect system you never use. If you miss a week, just start again the next week. Consistency matters more than perfection.

## Frequently asked questions

**Do I need to back up every day?**
No. Back up your drafts once a week, or after any writing session that matters to you. Models only need backing up when you download a new one you want to keep.

**Does the backup include my chat conversations?**
Ollama does not keep a permanent log of your chats by default. What you should back up are the draft files you save to your text editor — those are your writing.

**Can I back up to the cloud instead of a USB drive?**
You can, but it means your files leave your computer and live on a company's servers. For a privacy-first setup, a USB drive kept in your desk is the simplest choice.

**What if I get a new computer?**
Install Ollama, copy your backed-up `models` folder into `~/.ollama/`, copy your `AI-Drafts` folder, and run `ollama list` to confirm everything arrived.

## What this means

You now have a complete, private, offline AI setup:

1. Ollama installed and running on your computer (**Setup**)
2. Models chosen for your tasks and your computer's memory (**Model Selection**)
3. Private writing and drafting without accounts (**Private Drafting**)
4. Backups so nothing is lost (**Backups**)

Everything stays on your computer and on the drives you control. No accounts, no subscriptions, no cloud required.

---

**About Asdale Dynamics, LLC**  
This guide is published by Asdale Dynamics, LLC (Indiana, formed October 2026), founded by Dylan Asdale, a registered nurse turned AI author. Dylan writes *The Massive AI Manual* and runs dylanasdale.github.io, explaining AI "like a friend would": plain English, step by step, never condescending. This guide is educational material about running software locally. It is not medical, legal, or financial advice.
