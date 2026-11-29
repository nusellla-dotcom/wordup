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
