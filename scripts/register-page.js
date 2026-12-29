const nameInput = document.querySelector('.js-input-name-box');
const emailInput = document.querySelector('.js-input-email-box');
const phoneInput = document.querySelector('.js-input-phone-box');
const passwordInput = document.querySelector('.js-input-password-box');
const signUpButton = document.querySelector('.js-sign-up-button');

signUpButton.addEventListener('click', () => {
  console.log(nameInput.value);
  console.log(emailInput.value);
  console.log(phoneInput.value);
  console.log(passwordInput.value);
});