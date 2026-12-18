# Free Nurse Paperwork Kit

A free fillable paperwork kit for nurses: shift notes, CE (continuing education) log, license renewal checklist, and preceptor sign-off sheet. Education and organization only — never medical advice.

Credit: Asdale Dynamics, LLC

## What's inside

| File | What it is |
|------|------------|
| `shift-notes.md` / `shift-notes.html` | One sheet per shift: patient load, key events, pending tasks, handoffs, priorities |
| `ce-log.md` / `ce-log.html` | Track CE courses, hours, providers, and filed certificates per renewal period |
| `license-renewal.md` / `license-renewal.html` | Step-by-step RN license renewal checklist with confirmation tracking |
| `preceptor-sheet.md` / `preceptor-sheet.html` | Skills sign-off sheet for orientation, new units, and preceptorships |
| `idea.md` | Product idea and quality-gate verdict |
| `LICENSE` | MIT license |
| `STATUS.md` | What was built, how to run it, and verification results |

Every sheet carries official board links only (Indiana example: https://www.in.gov/boards/nursing; national council: https://www.ncsbn.org) and a "not medical advice" notice.

## Usage

Open any Markdown file to read it or fill it in digitally:

```
# read the shift notes log
cat shift-notes.md

# fill in a sheet in your editor
code shift-notes.md   # or vim, nano, notepad, etc.
```

Print the HTML versions (fillable forms you can type into before printing):

```
# open a printable sheet in your browser
open shift-notes.html        # macOS
xdg-open shift-notes.html    # Linux
start shift-notes.html       # Windows

# then press Ctrl+P / Cmd+P to print
```

Fill in the fields, then print to PDF or paper. Keep your completed sheets in a private folder — never put patient names or identifying details on sheets you keep personally.

### Copy-paste quick start

```
# view the CE log
cat ce-log.md

# open the license renewal checklist for printing
open license-renewal.html
```

## How it works

Each sheet is available in two formats:

- **Markdown (.md)** — plain text you can read, edit, and fill in with any text editor. Good for digital records and version control.
- **HTML (.html)** — a printable form with fillable fields. Open it in a browser, type into the fields, then print (Ctrl+P / Cmd+P). The print stylesheet hides on-screen hints and makes the form clean on paper.

All sheets are local-first: nothing is uploaded, nothing is tracked, and no personal data leaves your computer.

## Who this is for

Staff nurses, new graduate nurses, agency nurses, travel nurses, and preceptees who currently track shift notes, CE hours, license renewals, and preceptor sign-offs on scraps of paper and memory.

## Not medical advice

This kit is for education and organization only. It does not replace your facility's medical record, your state board of nursing, or professional clinical judgment. It is never medical advice.

## Official board links

Only official board links are included:

- Indiana State Board of Nursing (example): https://www.in.gov/boards/nursing
- National Council of State Boards of Nursing: https://www.ncsbn.org

Confirm your own state's requirements on your state board of nursing website.

## Credit

Created and published by **Asdale Dynamics, LLC** (Indiana, formed October 2026). Dylan Asdale is a registered nurse turned AI author and founder of Asdale Dynamics, LLC. His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.

## Tests

This kit includes an offline test suite that verifies every sheet file exists and contains required sections.

```
npm test
# or
node --test
```

## Requirements

- A text editor (for Markdown files)
- A web browser and printer (for HTML printable sheets)
- Node.js (to run the test suite)

## Privacy

No secrets, API keys, or personal data are stored in this project. Fill in your own details locally only.
