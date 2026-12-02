<!--
  Student Names: Nurlankyzy Nursanat, Bidan Almunir, Sadyrkhan Merey
  Student IDs: 240116048, 240116022, 240116040
  Course: PED 379 — Web Programming
  Section: 04-P
  Assignment: Midterm 2 Project
-->

# WordUp — Learn English Words

## Concept
WordUp is a small educational web application for SDU students who want to improve their English vocabulary.
A student types an English word and immediately sees its meaning, part of speech, an example sentence and the pronunciation.
Students can also join the **Word Club** through a form to receive a daily word for their level.

**Target users:** first- and second-year SDU students who study in English.

## Features
- Semantic HTML5 page: `header`, `nav`, `main`, `section`, `article`, `footer`
- Responsive layout with **Flexbox** (header, hero, search row) and **CSS Grid** (benefit cards)
- Media query `@media (max-width: 700px)` for phones
- **Word Club form** with client-side validation:
  - `event.preventDefault()` stops the page reload
  - required name (at least 2 letters), email format check, required level
  - custom red error messages under each field, green success message
- **Dictionary search** with the Free Dictionary REST API:
  - `fetch()` + `async/await` + `try/catch`
  - JSON parsing and DOM rendering of a word card (word, phonetic, audio, meanings, example)
  - visible **loading**, **success**, **empty (word not found)** and **error** states
- "Try" buttons with example words
- All events are attached with `addEventListener` (no inline JavaScript)

## API
| | |
|---|---|
| Name | Free Dictionary API |
| Documentation | https://dictionaryapi.dev/ |
| Endpoint | `GET https://api.dictionaryapi.dev/api/v2/entries/en/<word>` |
| API key | **Not required** — no secrets are stored in this repository |
| Responses used | `200` → array of entries (JSON); `404` → word not found (empty state) |

## Setup
1. Clone the repository:
   ```
   git clone https://github.com/nusellla-dotcom/wordup.git
   ```
2. Open `index.html` in a browser (or use the VS Code **Live Server** extension).
3. An Internet connection is needed for the dictionary search.

## Live application
https://nusellla-dotcom.github.io/wordup/

## Canva design
https://canva.link/vo19p439few0ca5 (desktop page, mobile page and style guide)

## Project structure
```
wordup/
├── index.html
├── styles.css
├── app.js
├── README.md
├── AGENTS.md
└── assets/
    └── images/
        ├── logo.svg
        └── hero.svg
```

## Testing
| Test | Expected result | Result |
|------|-----------------|--------|
| Submit empty Word Club form | 3 red error messages | ✅ |
| Name "A", email "bad@x" | Name and email format errors | ✅ |
| Valid name, email and level | Green success message, form resets | ✅ |
| Search "curious" | Word card with meaning and example | ✅ |
| Search "asdfgh" | "No results" message (empty state) | ✅ |
| DevTools → Network → Offline, then search | Red error message | ✅ |
| Phone width (375px) | One column layout, no horizontal scroll | ✅ |

## Team and roles
| Name | Student ID | Role | Main contributions |
|------|------------|------|--------------------|
| Nurlankyzy Nursanat | 240116048 | Team lead, JavaScript | `app.js`: Word Club form validation and dictionary search (`fetch`, loading / empty / error states), README, GitHub Pages |
| Bidan Almunir | 240116022 | Design & CSS | `styles.css`, Flexbox / Grid layout, media query, images, checking the page against the Canva design |
| Sadyrkhan Merey | 240116040 | HTML structure & docs | `index.html` semantic structure, labels and alt texts, `AGENTS.md`, testing |

All members tested the application and can explain the whole codebase.

## AI disclosure
We used an AI assistant as a coding assistant during this project.

**What the AI did**
- Recommended possible topics and the API (Free Dictionary API).
- Wrote `index.html`, `styles.css` and `app.js` from prompts by Nursanat, Merey and Almunir
  (our requirements: topic, sections, form fields, validation rules, API states).
- Drafted this README and `AGENTS.md`.
- Made the Canva design (desktop page, mobile page, style guide).
- Explained every part of the code to us line by line and prepared questions for the oral defense.

**What we did**
- Decided the final topic, content and role division.
- Reviewed and tested the code made by the AI: valid and invalid form data,
  existing and non-existing words, mobile view, no Internet connection.
- Studied the whole code so that each of us can explain and change it.
- Almunir uploaded `styles.css` and the images.
- Merey uploaded `index.html` and `AGENTS.md`.
- Nursanat created the repository, uploaded `app.js` and `README.md` and turned on
  GitHub Pages with the help of the AI (the AI assistant did these steps in her browser
  with her permission).

We take full responsibility for the submitted code and can explain every line of it.
