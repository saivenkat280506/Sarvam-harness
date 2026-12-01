# Sarvam frontend: build from scratch on the existing backend

Status: first version built on 2026-11-30. See "Built so far".

## Built so far

Code: `sarvam-harness/apps/web/sarvam/` (one small app, instead of the `packages/sarvam/` layout proposed
below). It boots only the headless client plugins and activates no DeepSeek screen.

Run: `pnpm --filter @deepseek-ai/dsh-web-frontend run build` (builds both interfaces), then `pnpm dsh web`. `dsh-sarvam` (port 3091) still serves
the old interface. The server picks the build through `DSH_WEB_DIST_INDEX`
(`packages/bundle/web-app/src/index.ts`); packaged builds need that package rebuilt.

Reused non-visual modules: the shell's static module table (`getStaticModules` from `dsh-client-web`) and
the headless client plugins listed in `src/main.tsx`, and Studio's `api.ts`, `snippets.ts` and `voice-store.ts`
from `ui-brand-official` (that package's node half also still serves `/studio/sarvam`). Move these before the old
interface is removed.

Studio (`src/studio.tsx`), checked in the browser: translation, text to speech, transcription of an uploaded
clip, parsing a one-page image, adding and playing a library voice, narrow layout. See the second test pass above.

Checked in the browser: session list and history, a Sarvam 105B turn with a command, an agent question, an
approval (reject path), terminal input and output, file listing, plugin list, connectors and schedules (empty
states), settings page and key status, narrow home layout, light and dark.

Second test pass (2026-11-30) also checked: stop, allow-once, adding and removing a folder, file open and
search, plugin toggle/install/remove, saving a number and a switch setting, image attachment (Sarvam 105B
refuses images; the message and attachment are kept), Studio recording with a simulated microphone, pace, swap,
copy and a two-page PDF. It found and fixed file search, plugin install, settings sections closing after a save,
and lost line breaks in replies.

Not checked: saving an API key, a physical microphone, a file download to disk. The Mac app is not wired to the
new interface.

Redesign (2026-11-30, after the owner asked to match the Sarvam reference): icon rail with Agent and Studio
areas, white sheet layout, sans headings, Indus-style home with a tray for agent and folder, Connectors page
(official connector catalog plus MCP tool servers with an add form), Skills and Agents pages, curated Plugins and
Settings (raw configuration under "Advanced"), chat rename and archive, tool cards with file diffs and command
output. Checked in the browser, light and phone width: each page renders; an MCP server was added and removed;
a real edit showed its diff; rename, archive and a skill draft worked.

Indus parity pass (2026-11-30): every capture in sarvam-new-UI (21 screenshots, both recordings) was inventoried.
REA could not be used: it is not registered in this session and has no reader for images, video or PDF.
The component reference PDF could not be rendered here either (no PDF renderer installed).
Added: product rail (Cowork, Sarvam API, Voice Agents, Content Studio, Document AI, Code, Token Factory) that
widens on hover with names and the workspace; four-petal agent flowers in the palette's four colour families,
with eyes for agents and a colour-cycling flower as the working indicator; Sarvam API home, API keys, MCP,
model catalogue, usage, Dictate; Content Studio, Document AI and Token Factory homes; Token Factory models and
LLM playground; agent templates and agent detail; knowledge base and projects (folders); microphone dictation
in the composer. Usage counts Studio requests in this browser only.
Opened on sarvam.ai instead of built: Voice Agents, Billing, Pricing, Voice Cloning, Dubbing, Documentation.

Functionality pass (2026-11-30): "/" suggestions for commands and skills in the composer; copy, read aloud
(Bulbul) and translate (Sarvam Translate) on replies; copy and send again on your messages; duplicate (fork)
chats; ⌘K palette over pages, products and chats; scheduled tasks created by form with run now, pause, resume
and delete; the tab title counts chats waiting on you. Checked in the browser: each of these, with a test
schedule created and deleted and a duplicated chat archived. Searching inside messages is on: the owner's web profile patch
(`~/.dsh/profiles/web/cordis.patch.yml`) sets `session-query-sqlite` to `openAt: first-search`; the bundle default stays `never`.

Dropdowns and default (2026-11-30): every native select is replaced by one dropdown component (`src/dropdown.tsx`:
grouped options, checkmark, hints, search for long lists and language names in English or native script, keyboard,
opens upward near the bottom). The Sarvam interface is now the harness default: `apps/web` `build` produces `dist`
and `dist-sarvam`; `dsh web` and desktop builds from this checkout serve `dist-sarvam` when present;
`DSH_WEB_UI=classic` restores the original interface. Checked: `dsh web` with no variables serves the Sarvam
interface. Desktop: `pnpm run start:desktop` (after `pnpm --filter @deepseek-ai/dsh-desktop run build`) opens the Sarvam
interface; chats load and it connects. It leaves room for the macOS window buttons and drags from the top edge.
It uses the `desktop` profile and does not read `../.env`, so start it with the Sarvam variables in the environment
(`env $(grep -E '^SARVAM_[A-Z_]+=' ../.env | xargs) pnpm run start:desktop`) or save the key on the API Keys page.
The installed Sarvam Harness.app (release 0.2.2-rc.5) is unchanged until a desktop package is built.

Name and rail (2026-11-30): the product is called "Sarvam Harness" wherever people or the agent read it: the Sarvam
interface, the system prompt and runtime context, the docs skill, plugin dialogs (computer use, LiveShare), the
desktop app (menus, tray, dialogs, installer text, packaged product name, dev app "Sarvam Harness Dev") and the web
manifest and page title. DeepSeek remains where it names DeepSeek's models, account, search and fetch services, and
in code identifiers, package scopes, frozen notes and historical docs. Recorded-session snapshots and tests that
quote the prompt were updated to match. The rail's logo is now an inline SVG and the rail widens as an overlay, so
hovering no longer shifts the page.

Workspace pass (2026-12-01): folders are chosen with the host's folder window (in-page browser when the host serves
one), with a typed path as fallback and a notice when a folder was deleted. Work panel: expandable file tree,
Context tab (window breakdown, tokens, estimated cost, key status), Computer access tab (computer-use switch,
macOS permissions, saved app decisions). `/` lists app commands, commands and skills on home and in chats; `@` lists
plugins, tool servers and files (a plugin choice is inserted as plain text, not scoped by the host). A terminal lost
in a restart is replaced. Sarvam has no balance API, so the app links to the dashboard. Prices used for estimates
(`src/account.ts`) disagree with the current model documentation and need confirming. Checked in a browser on a
scratch profile; not checked: the native folder window, computer-use permission buttons. Unit tests:
`node --test apps/web/sarvam/composer-menu.test.ts`.

Not built: Document AI Extract/Classify/Split, Voice Agents, Token Factory decision model and logs, Voice Library
featured row and gender filter, fork, side chats and subagent views, document previews, plugin-provided screens,
languages other than English, tests.
