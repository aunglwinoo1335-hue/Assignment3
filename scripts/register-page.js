const errorMessage = document.querySelector('.js-error-message');
const nameInput = document.querySelector('.js-input-name-box');
const emailInput = document.querySelector('.js-input-email-box');
const phoneInput = document.querySelector('.js-input-phone-box');
const passwordInput = document.querySelector('.js-input-password-box');
const signUpButton = document.querySelector('.js-sign-up-button');

signUpButton.addEventListener('click', () => {
  errorMessage.textContent = '';
  if (nameInput.value === '' || emailInput.value === '' || phoneInput.value === '' || passwordInput.value === ''){
    errorMessage.textContent = 'Please fill in all fields.';
    return;
  }
  if (passwordInput.value.length < 8){
    errorMessage.textContent = 'Password must be at least 8 characters.';
    return;
  }
});