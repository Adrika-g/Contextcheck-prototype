# ContextCheck — Guided Digital Navigation

A college **Design Thinking and Engineering** interactive front-end prototype for the problem statement **"Children Navigating Digital Content."**

ContextCheck demonstrates how a calm, child-friendly browser companion can help children aged **9–12** recognise potentially misleading or unsafe online recommendations *without* harsh blocking, scare tactics, or invasive monitoring.

## Folder Structure

```text
c:\ContextCheck\
├── index.html      # Semantic HTML shell, top navigation, 5 interactive screens & limitations note
├── css/
│   └── styles.css  # Responsive soft cream, green, yellow & dark charcoal design system
├── js/
│   ├── data.js     # Fictional sample data and offline inline SVG illustrations
│   └── app.js      # View navigation, 5-second pause controller, interactive states & confirmations
└── README.md       # Project summary, limitations & local run instructions
```

## Included Screens

1. **Home Dashboard** — Friendly welcome for sample user **Riya (age 11)**, curated sample educational videos, a clearly labeled suspicious recommendation card, and a Grade 6 biology resource card to test false-flag recovery.
2. **Safety Warning** — Simulated **5-second calm pause** with animated countdown ring, followed by an explanatory warning card highlighting specific clues (urgency, too-good-to-be-true promises, unverified creator, outside download cue). Explicitly clarifies that live internet content is *not* scanned.
3. **Safer Alternatives** — Three age-appropriate study/science alternatives with transparent trust cues and an interactive simulated preview confirmation panel.
4. **Ask a Trusted Adult** — Always-accessible help button from the top bar, selectable concern categories, optional safe context chips (no free-text personal info collection), and a reassuring simulated confirmation card.
5. **False Flag Recovery** — Legitimate Grade 6 biology resource (*Plant & Animal Cell Division*) showing an incorrect sample warning, a **Report False Flag** action, restored lesson access, a simulated review reference ID, and a reset button for presentations.

## How to Run Locally

### Option 1: Open directly in your browser (recommended)
1. Open File Explorer and go to `c:\ContextCheck`.
2. Double-click `index.html` to open it in Chrome, Edge, Firefox, or Safari.

No installation, build step, internet connection, or backend server is required. (Classic `<script>` tags and inline SVGs are used so everything works cleanly over `file://`.)

### Option 2: Run with a simple local server (optional)
If you prefer a `localhost` URL (for example, while presenting with VS Code):
- **VS Code Live Server**: Right-click `index.html` → **Open with Live Server**.
- **Python**: Run `python -m http.server 8000` inside `c:\ContextCheck`, then open `http://localhost:8000`.

## Prototype Limitations

- All videos, creators, warnings, school links, and lessons are fictional **mock data**.
- Does **not** scan real websites, videos, or internet traffic.
- Does **not** block content or monitor users in real time.
- Does **not** send real messages, emails, or false-flag reports.
- Does **not** collect, store, or transmit personal information.
