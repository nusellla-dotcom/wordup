/*
  Student Names: Nurlankyzy Nursanat, Bidan Almunir, Sadyrkhan Merey
  Student IDs: 240116048, 240116022, 240116040
  Course: PED 379 — Web Programming
  Section: 04-P
  Assignment: Midterm 2 Project
*/

/* =========================================================
   PART 1. Word Club form — client-side validation
   ========================================================= */

const clubForm = document.getElementById('club-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const levelSelect = document.getElementById('level');
const successMessage = document.getElementById('success');

// Show a red message under a field
function showError(field, message) {
  document.getElementById(field.id + '-error').textContent = message;
  field.classList.add('invalid');
}

// Remove the red message
function clearError(field) {
  document.getElementById(field.id + '-error').textContent = '';
  field.classList.remove('invalid');
}

clubForm.addEventListener('submit', function (event) {
  event.preventDefault();          // stop the browser from reloading the page
  successMessage.hidden = true;
  let isValid = true;

  // 1) Name: required, at least 2 letters
  const name = nameInput.value.trim();
  if (name === '') {
    showError(nameInput, 'Please enter your name.');
    isValid = false;
  } else if (name.length < 2) {
    showError(nameInput, 'Name must have at least 2 letters.');
    isValid = false;
  } else {
    clearError(nameInput);
  }

  // 2) Email: required and correct format (text@text.text)
  const email = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === '') {
    showError(emailInput, 'Please enter your email.');
    isValid = false;
  } else if (!emailPattern.test(email)) {
    showError(emailInput, 'Email format is wrong. Example: name@sdu.edu.kz');
    isValid = false;
  } else {
    clearError(emailInput);
  }

  // 3) Level: one option must be chosen
  if (levelSelect.value === '') {
    showError(levelSelect, 'Please choose your English level.');
    isValid = false;
  } else {
    clearError(levelSelect);
  }

  // Invalid data is not processed
  if (!isValid) {
    return;
  }

  // Success state
  successMessage.textContent = 'Welcome to the Word Club, ' + name + '! Level: ' + levelSelect.value + '.';
  successMessage.hidden = false;
  clubForm.reset();
});


/* =========================================================
   PART 2. Dictionary search — REST API with fetch + async/await
   API: https://api.dictionaryapi.dev/api/v2/entries/en/<word>
   No API key is needed, so no secrets are stored in this repository.
   ========================================================= */

const API_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en/';

const searchForm = document.getElementById('search-form');
const wordInput = document.getElementById('word-input');
const statusText = document.getElementById('status');
const resultBox = document.getElementById('result');

// Show a message in the status line (isError makes it red)
function setStatus(message, isError) {
  statusText.textContent = message;
  statusText.classList.toggle('error-state', isError);
}

// Ask the API for a word and show the result
async function searchWord(word) {
  resultBox.innerHTML = '';                 // clear the old result
  setStatus('Loading...', false);           // LOADING state

  try {
    const response = await fetch(API_URL + encodeURIComponent(word));

    if (response.status === 404) {          // EMPTY state: word not found
      setStatus('No results for "' + word + '". Check the spelling.', false);
      return;
    }
    if (!response.ok) {                     // other server problems
      throw new Error('Server error: ' + response.status);
    }

    const data = await response.json();     // JSON text -> JavaScript array
    setStatus('', false);                   // SUCCESS state
    showWord(data[0]);
  } catch (error) {                         // ERROR state: no internet, server down
    setStatus('Sorry, something went wrong. Please try again later.', true);
    console.warn('Request failed:', error.message);   // handled, not an unhandled error
  }
}

// Build the word card with DOM methods
function showWord(entry) {
  const card = document.createElement('article');
  card.className = 'word-card';

  const title = document.createElement('h3');
  title.textContent = entry.word;
  card.appendChild(title);

  if (entry.phonetic) {
    const phonetic = document.createElement('p');
    phonetic.className = 'phonetic';
    phonetic.textContent = entry.phonetic;
    card.appendChild(phonetic);
  }

  // Pronunciation audio (only if the API has one)
  // Some items have no "audio" field at all, so we check that audio is not empty
  const phonetics = entry.phonetics || [];
  const withAudio = phonetics.find(function (p) {
    return p.audio;
  });
  if (withAudio) {
    const audio = document.createElement('audio');
    audio.controls = true;
    audio.src = withAudio.audio;
    card.appendChild(audio);
  }

  // Up to 2 meanings, 1 definition each
  entry.meanings.slice(0, 2).forEach(function (meaning) {
    const part = document.createElement('p');
    part.className = 'part-of-speech';
    part.textContent = meaning.partOfSpeech;
    card.appendChild(part);

    const definition = meaning.definitions[0];
    const text = document.createElement('p');
    text.textContent = definition.definition;
    card.appendChild(text);

    if (definition.example) {
      const example = document.createElement('p');
      example.className = 'example';
      example.textContent = 'Example: ' + definition.example;
      card.appendChild(example);
    }
  });

  resultBox.appendChild(card);
}

// Search form: validate the word, then call the API
searchForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const word = wordInput.value.trim();

  if (word === '') {
    setStatus('Please type a word first.', true);
    resultBox.innerHTML = '';
    return;
  }

  // Only English letters, spaces and hyphens are allowed
  if (!/^[a-zA-Z\s-]+$/.test(word)) {
    setStatus('Please use English letters only.', true);
    resultBox.innerHTML = '';
    return;
  }
  
  searchWord(word);
});

// "Try" buttons: put the word in the input and search
document.querySelectorAll('.chip').forEach(function (chip) {
  chip.addEventListener('click', function () {
    wordInput.value = chip.textContent;
    searchWord(chip.textContent);
  });
});
