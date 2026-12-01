# Sarvam Harness

> [!IMPORTANT]
> ### Note to the Sarvam developer team
>
> **An Indian harness with an Indian model, from Sarvam, for Sarvam and for India.**
>
> I am Saivenkat, a student. I built this with the limited resources about Sarvam that I could find online, to show that I can do real work for Sarvam and for the nation.
>
> **What this project is**
> - A **student talent-proof project**, not an official Sarvam product
> - A **prototype** of how a harness could look if Sarvam had one
> - Built on [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (MIT license), with a new Sarvam interface and features on top
>
> **To the Sarvam team**
> - I would be very grateful if you considered my project
> - I would love to work with Sarvam in the future
>
> **Respect for your rights**
> - Sarvam names and logos belong to Sarvam AI
> - If anything here breaks a copyright, trademark, law or terms of service, I sincerely apologise and Tell me, and I am ready to delete this repository

## Demo video

[![Watch the Sarvam Harness demo video](docs/screenshots/demo-thumbnail.png)](https://github.com/saivenkat280506/Sarvam-harness/releases/download/v0.1.0/sarvam-harness-demo.mp4)

[Watch the demo](https://github.com/saivenkat280506/Sarvam-harness/releases/download/v0.1.0/sarvam-harness-demo.mp4) (about 2½ minutes, 17 MB; it downloads and plays on your computer). Private paths are blurred.

## Highlights

| What to look at | In short |
|---|---|
| **Sarvam at the centre** | Sarvam 105B chat and coding, Saaras speech recognition, Bulbul voice, translation and documents |
| **Indian by design** | Replies in Indian languages and 16 themes, including the [Tiranga flag theme](#tiranga-the-indian-flag-theme) |
| **A new interface** | Folder chooser, file tree, change review, terminal, context panel, `/` commands and `@` mentions |
| **Easy first start** | A welcome card asks for a Sarvam key, or a Groq key to try it on the free tier |
| **Installable** | Mac and Windows installers built automatically on GitHub |
| **Tested with real tasks** | In one [stress run](stress/RESULTS.md), Sarvam 105B passed 14 of 14 coding scenario runs, checked by executing the code |

## Download

### Mac: install from Terminal (no security popup)

Paste this into Terminal on a Mac with Apple Silicon. Quit Sarvam Harness first if it is already open.

```bash
cd "$(mktemp -d)" &&
curl -fLO https://github.com/saivenkat280506/Sarvam-harness/releases/latest/download/Sarvam-Harness-mac-arm64.dmg &&
curl -fLO https://github.com/saivenkat280506/Sarvam-harness/releases/latest/download/SHA256SUMS.txt &&
grep mac-arm64 SHA256SUMS.txt | shasum -a 256 -c &&
hdiutil attach -nobrowse -quiet -mountpoint volume Sarvam-Harness-mac-arm64.dmg &&
ditto "volume/Sarvam Harness.app" "/Applications/Sarvam Harness.app" &&
hdiutil detach -quiet volume &&
open "/Applications/Sarvam Harness.app"
```

- It downloads the installer from this repository, checks its checksum, copies the app to Applications and opens it
- macOS shows no popup because Terminal downloads are not flagged the way browser downloads are, so **Apple's check is skipped**: the app is still unsigned, and you are trusting this repository

### Or download in your browser

| Computer | Installer |
|---|---|
| Mac with Apple silicon (M1 or later) | [Sarvam-Harness-mac-arm64.dmg](https://github.com/saivenkat280506/Sarvam-harness/releases/latest/download/Sarvam-Harness-mac-arm64.dmg) |
| Windows 10 or 11, 64-bit | [Sarvam-Harness-windows-x64-setup.exe](https://github.com/saivenkat280506/Sarvam-harness/releases/latest/download/Sarvam-Harness-windows-x64-setup.exe) |

> [!NOTE]
> This student prototype is not code-signed, so your computer warns you the first time.
> - **Mac:** drag the app to Applications, open it once, then choose **Open Anyway** in System Settings → Privacy & Security
> - **Windows:** run the setup file, then choose **More info → Run anyway**
> - **Check your download:** compare it with [SHA256SUMS.txt](https://github.com/saivenkat280506/Sarvam-harness/releases/latest/download/SHA256SUMS.txt)

- On first start, a card asks for a [Sarvam API key](https://indus.sarvam.ai) or a [Groq API key](https://console.groq.com) (free tier available)
- With only a Groq key you can chat and code; voice, translation and documents need Sarvam
- Computer use is not included in these installers

![First start asks for an API key](docs/screenshots/24-first-run.png)

## What is in this repository

| Part | Folder | What it is |
|---|---|---|
| **Sarvam Harness** | [`sarvam-harness/`](sarvam-harness) | Web and desktop workbench, built on [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) ([MIT license](sarvam-harness/LICENSE)) with its own Sarvam interface in [`apps/web/sarvam`](sarvam-harness/apps/web/sarvam) |
| **Stress tests** | [`stress/`](stress) | Real coding tasks run through the harness and checked by executing the code |

## Features

- **Chat and code** with Sarvam 105B, in English or Indian languages
- **Voice mode** with Saaras speech recognition and Bulbul spoken replies
- **Folder chooser**, file tree, change review and a built-in terminal
- **Context panel** with context window use, tokens and an estimated cost
- **`/` commands** and **`@` mentions** for files and plugins
- **Permission modes**, plan mode and optional computer use (experimental, macOS permissions needed)
- **Sarvam tools:** translation, text to speech, speech to text and document reading
- Skills, agents, plugins, connectors and scheduled tasks

## Themes

Choose a theme in **Settings**; the sun or moon button switches between its light and dark versions.

### Tiranga, the Indian flag theme

| **Tiranga** | **Tiranga Night** |
|---|---|
| ![Tiranga theme](docs/screenshots/themes/theme-tiranga.png) | ![Tiranga Night theme](docs/screenshots/themes/theme-tiranga-night.png) |

| **Tiranga chat** | **Tiranga Night chat** |
|---|---|
| ![Tiranga chat theme](docs/screenshots/themes/theme-tiranga-chat.png) | ![Tiranga Night chat theme](docs/screenshots/themes/theme-tiranga-night-chat.png) |

### Sarvam

| **Sarvam** | **Sarvam Dark** |
|---|---|
| ![Sarvam theme](docs/screenshots/themes/theme-light.png) | ![Sarvam Dark theme](docs/screenshots/themes/theme-dark.png) |

### Kesari and Neel

| **Kesari** | **Neel** |
|---|---|
| ![Kesari theme](docs/screenshots/themes/theme-kesari.png) | ![Neel theme](docs/screenshots/themes/theme-neel.png) |

### Mayura: peacock

| **Mayura** | **Mayura Night** |
|---|---|
| ![Mayura theme](docs/screenshots/themes/theme-mayura.png) | ![Mayura Night theme](docs/screenshots/themes/theme-mayura-night.png) |

### Kamal: lotus

| **Kamal** | **Kamal Night** |
|---|---|
| ![Kamal theme](docs/screenshots/themes/theme-kamal.png) | ![Kamal Night theme](docs/screenshots/themes/theme-kamal-night.png) |

### Vana: forest

| **Vana** | **Vana Night** |
|---|---|
| ![Vana theme](docs/screenshots/themes/theme-vana.png) | ![Vana Night theme](docs/screenshots/themes/theme-vana-night.png) |

### Ratri: violet

| **Ratri** | **Ratri Night** |
|---|---|
| ![Ratri theme](docs/screenshots/themes/theme-ratri.png) | ![Ratri Night theme](docs/screenshots/themes/theme-ratri-night.png) |

### High contrast

| **High Contrast** | **High Contrast Dark** |
|---|---|
| ![High Contrast theme](docs/screenshots/themes/theme-contrast.png) | ![High Contrast Dark theme](docs/screenshots/themes/theme-contrast-night.png) |

All sixteen themes are in Settings:

![Theme picker in Settings](docs/screenshots/themes/theme-picker.png)

## Run from source

You need git, a [Sarvam API key](https://indus.sarvam.ai), [pnpm](https://pnpm.io) 11, and Node.js 24.22.3 or later in the 24 series, or 26.13.1 or later

```bash
git clone https://github.com/saivenkat280506/Sarvam-harness.git
cd Sarvam-harness
cp .env.example .env
```

Add your key to `.env` as `SARVAM_API_KEY`. Never commit that file.

Then build and start it:

```bash
cd sarvam-harness
pnpm install
pnpm run build
node --env-file-if-exists=../.env --import tsx/esm apps/cli/src/bin.ts web
```

The app opens in your browser. `pnpm install` also sets up git hooks in your clone.

One task from the command line, run inside `sarvam-harness/`:

```bash
node --env-file-if-exists=../.env --import tsx/esm apps/cli/src/bin.ts headless "Explain how this project is organised"
```

## Screenshots

Sarvam Harness on a demo project. The voice mode captures use a computer-generated voice as microphone input. The command line images are rendered from real output.

### Home and folders

| Home | Folder menu |
|---|---|
| ![Home screen](docs/screenshots/01-home.png) | ![Folder menu](docs/screenshots/02-folder-menu.png) |

![Dark mode](docs/screenshots/22-home-dark.png)

### Sarvam replies

![A reply in Hindi](docs/screenshots/11-sarvam-hindi.png)

### Voice mode

| Listening | Hearing |
|---|---|
| ![Voice mode listening](docs/screenshots/12-voice-listening.png) | ![Voice mode hearing speech](docs/screenshots/12b-voice-hearing.png) |
| **Transcribed** | **Speaking the reply** |
| ![Transcribed request about to be sent](docs/screenshots/12c-voice-heard.png) | ![Reply being spoken](docs/screenshots/12d-voice-speaking-reply.png) |

### Work panels

| Changes | File tree |
|---|---|
| ![Changes panel](docs/screenshots/04-changes.png) | ![File tree](docs/screenshots/05-file-tree.png) |
| **Context** | **Computer access** |
| ![Context panel](docs/screenshots/06-context.png) | ![Computer access panel](docs/screenshots/07-computer-access.png) |

![Terminal](docs/screenshots/08-terminal.png)

### Commands and mentions

| `/` commands | `@` mentions |
|---|---|
| ![Slash command menu](docs/screenshots/09-slash-commands.png) | ![Mention menu](docs/screenshots/10-mentions.png) |

### Command line

Sarvam Harness answering one task (final answer shown):

![Sarvam Harness command line](docs/screenshots/14-cli-harness.png)

### Sarvam tools

| Models | Translate |
|---|---|
| ![Model catalogue](docs/screenshots/19-models.png) | ![Translate](docs/screenshots/20-translate.png) |

![Text to speech](docs/screenshots/21-text-to-speech.png)

### Agents and extensions

| Skills | Agents |
|---|---|
| ![Skills](docs/screenshots/15-skills.png) | ![Agents](docs/screenshots/16-agents.png) |
| **Plugins** | **Connectors** |
| ![Plugins](docs/screenshots/17-plugins.png) | ![Connectors](docs/screenshots/18-connectors.png) |

## Safety

- **Your data goes to Sarvam:** requests, file contents the agent reads, command output and microphone audio.
- **Commands can affect your computer.** Use an ask-first permission mode on code you do not trust, and read the [harness safety notice](sarvam-harness/SAFETY.md).

## Limitations

- The harness shows estimated costs, not your Sarvam balance. Check your Sarvam dashboard for credits.
- Choosing a plugin with `@` only adds a text hint to your message.
- Voice mode has not been tested with a real microphone.

## Development

From `sarvam-harness/`:

```bash
node --test apps/web/sarvam/composer-menu.test.ts
```

See [stress/README.md](stress/README.md) for the stress suite.

## Credits

Sarvam Harness is built on DeepSeek Harness by DeepSeek, used under the MIT license. Sarvam names and logos belong to Sarvam AI.
