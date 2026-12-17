# AI Automation Revolution — Interactive Workshop Presentation

A cinematic, offline-ready browser presentation for an 80–90 minute beginner AI Automation workshop
(30 slides in 7 chapters + a bonus "Find the Automation Opportunity" game), with a built-in
n8n-style workflow builder and a deterministic simulated execution engine.

## Run

```bash
npm install
npm run dev        # development server
npm run build      # production build -> dist/
npm run preview    # serve the production build (recommended for the live session)
```

Everything is bundled locally (fonts, icons, data). No internet or API keys are needed.
All workflow "executions" are simulations that use labeled sample data. Nothing calls a real service.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| → / Space / Enter / PageDown | Next reveal (each step is revealed before moving on) |
| ← / PageUp | Reverse the last reveal |
| ↑ / ↓ | Previous / next slide |
| Home / End | First / last slide |
| M | Slide overview (chapter filter, bonus game) |
| N | Speaker notes |
| B | Blackout |
| F | Fullscreen |
| R | Restart the current slide |
| G | Jump to a slide number |
| P | Play the current slide automatically |
| S | Mute / unmute sound |
| H or ? | Help |
| Esc | Close overlays / overview |

Shortcuts are ignored while you are typing in an input.

## Views and URL parameters

- `?view=presenter` opens the presenter window (current and next slide, notes, step list, timer). It stays in sync with the audience window.
- `?view=handout` opens a printable handout of all slides with their questions and notes.
- `?slide=N&step=M` opens slide N (1-based) at step M.
- `?clean=1` hides the on-screen controls.
- `?motion=off|on` forces reduced motion on or off.

## Slide 26 sources

- Upwork, *In-Demand Skills 2026* (data: Jan–Dec 2025, US-based hiring on Upwork): https://www.upwork.com/research/in-demand-skills-2026
- World Economic Forum, *Future of Jobs Report 2025*: https://www.weforum.org/publications/the-future-of-jobs-report-2025/

Growth in platform demand does not guarantee jobs or income. The slide says this too.
