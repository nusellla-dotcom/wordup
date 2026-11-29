<!--
  Student Names: Nurlankyzy Nursanat, Bidan Almunir, Sadyrkhan Merey
  Student IDs: 240116048, 240116022, 240116040
  Course: PED 379 — Web Programming
  Section: 04-P
  Assignment: Midterm 2 Project
-->

# AGENTS.md — Instructions for AI assistants

This file tells any AI assistant (GitHub Copilot, Claude, ChatGPT, etc.) how to help with this project.

## Project
- Name: **WordUp** — an educational one-page web app for learning English words.
- Course: PED 379 Web Programming, Midterm 2.
- Users: SDU students.

## Technology rules
- Use only **HTML5, CSS3 and vanilla ES6+ JavaScript**.
- Do **not** use Bootstrap, Tailwind, jQuery, React or any other library or framework.
- All styles go in `styles.css`. All JavaScript goes in `app.js`. No inline `style=""` and no inline `onclick=""`.
- Use semantic elements: `header`, `nav`, `main`, `section`, `article`, `footer`.
- Every meaningful image must have a descriptive `alt` attribute.
- Every form control must have a `<label for="...">` that matches its `id`.
- Use Flexbox or CSS Grid for layout and keep the media query for screens up to 700px.

## JavaScript rules
- Attach events with `addEventListener`.
- Forms: call `event.preventDefault()`, validate required fields and formats, show custom error messages in the page, block invalid data, show a success message.
- API: use `fetch()` with `async/await`, parse JSON with `response.json()`, wrap requests in `try/catch`.
- Always show the four states: loading, success, empty result, error.
- Build HTML from API data with `document.createElement` and `textContent` (not `innerHTML` with API text).
- The page must run without syntax errors or unhandled console errors.

## Security
- Never write API keys, passwords or tokens in the code. The current API (Free Dictionary API) needs no key.

## Code style
- Keep the file header comment (names, IDs, course, section, assignment) at the top of every file.
- 2-space indentation, clear English names (`searchWord`, `showError`), short comments for each block.
- Keep the code simple: every team member must be able to explain and change it during the oral defense.

## How to answer us
- Explain every suggestion in simple English, step by step.
- Say which requirement of the assignment the change satisfies.
- Do not rewrite the whole project; suggest small, testable changes.
