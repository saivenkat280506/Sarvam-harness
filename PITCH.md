# Sarvam Harness

Sarvam Harness is a desktop workbench for coding with AI agents. It brings chat, workspace tools, and review controls together in one interface. You can ask an agent to inspect a project, make changes, run commands, and explain the result.

## Working with an agent

Chats include Plan first mode and permission modes for asking before edits, editing the chat folder, automatic review, or full access. Full access requires a separate confirmation. The Changes pane shows edits by turn so you can review them. You can mention workspace files with `@` and receive desktop notifications when a chat needs attention in the background.

A context meter shows estimated context use and token totals. For Sarvam 105B chats, it also estimates the rupee cost using the model's listed input, cached-input, and output prices. The estimate can differ from an account's actual plan or discounts.

Sarvam 105B is the default model. Optional Groq models include GPT OSS 120B, GPT OSS 20B, and Qwen 3.8 27B.

## Sarvam features

Voice mode uses Saaras v4 for speech recognition and Bulbul v3 for spoken replies. Saaras supports Indian languages and code-mixed speech such as Hinglish. Voice mode can speak ordinary approvals and questions; requests that grant computer access must still be approved on screen.

The chat can read PDFs and Word documents with Sarvam Document Intelligence and include the extracted text in a message. Attached audio and video can be transcribed into timestamped text. Computer use is text-based through the accessibility tree and currently works with Sarvam 105B. Kesari and Neel are the light and dark themes.

## Stress results

The latest Sarvam 105B stress run repeated each of 7 scenarios twice, with up to 3 running at once. It passed 14 of 14 scenario executions in 106 seconds, with no errors. The run recorded 45,461 input tokens and 22,363 output tokens across 155 model steps.

The Groq GPT OSS 120B run used the same 14 executions and concurrency. It passed 0 of 14 in 338 seconds and recorded 44,344 input tokens and 1,609 output tokens across 45 model steps. Its turn errors were HTTP 429 token-per-minute rate limits. This run does not show how the model performs without those limits, so it is not a direct quality comparison with the Sarvam result.

## Current limitations

Voice mode has not yet been tested with a real microphone. Bulbul v3 has an end-of-life notice dated 30 November 2026. Computer use is currently text-based through the accessibility tree and is available with Sarvam 105B.
