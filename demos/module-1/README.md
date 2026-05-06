# Module 1 Demo - Apps in Conversation

This demo is a local, ready-to-run simulation of Module 1's "Apps in Conversation" objective:

1. Discovery in chat
2. App invocation
3. Interactive elements (map, playlist, visual cards)
4. Why the experience feels native

## Objective Coverage

- Run an existing app inside ChatGPT to see discovery, invocation, and interactive elements in one flow.
- Demonstrate that designing and implementing apps that integrate naturally is achievable.

## Quick Start

Open `index.html` in a browser.

Optional local server (if your browser blocks local module loading):

```bash
cd demos/module-1
python3 -m http.server 8010
```

Then open: `http://localhost:8010`

## Demo Flow (On Stage)

1. Type a travel intent (for example: "I want a 2-day trip in Dubai with cafes and beaches").
2. Click `Send`.
3. Show:
   - Chat-based app suggestion
   - App card with `Open App`
   - Interactive tabs: `Map`, `Playlist`, `Visual`
4. Click each tab and explain how structured UI beats plain text for this use case.
5. Use `Replay demo` to reset and re-run quickly.

## Speaker Cue (short)

This is a single conversation where ChatGPT identifies intent, suggests an app, and opens a structured interface with map pins, playlist-style options, and visual cards. The point is not fancy UI; the point is native conversational flow with useful interaction.

## Recording-Ready Speaker Notes

Use the full, engaging script here:

- `SPEAKER_NOTES.html`
- `ENHANCED_SPEAKER_NOTES.html` (teacher style, student-friendly delivery)
