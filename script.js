// H: hente et element
const submitButton = document.querySelector('#submitButton');
console.log(submitButton);

// M: modifisere noe som skal skje
submitButton.addEventListener('click', function (event) {
  event.preventDefault(); // Må være med pga form element i HTML.
  console.log('Button clicked?');

  // H: Hente en verdi fra et element
  // Metode 1:
  const userName = document.querySelector('#userName').value;
  console.log(userName);

  /*// Metode 2:
  const userName = document.querySelector('userName');
  const userNameValue = userName.value;*/

  // H: Hente et element
  const userGreeting = document.querySelector('#userGreeting');
  console.log(userGreeting);

  // S: sender resultat
  userGreeting.textContent = `Velkommen, ${userName}!`;
});

// H: hent en verdi
const amount = document.querySelector('#amount').value;
console.log(amount);

// H:
const optionEple = document.querySelector('#optionEple').value;
console.log(optionEple);

const optionBananas = document.querySelector('#optionBananas').value;
console.log(option.Bananas);
