const form = document.querySelector(".footer__form");
const emailInput = document.querySelector(".footer__input");
console.log(emailInput);

//вешаем событие на форму,чтобы при отправке формы мы могли получить значение инпута
form.addEventListener("submit", (event) => {
  //вывести почту пользователя в консоль
  event.preventDefault();

  const emailInputValue = emailInput.value; //safia29056@gail.com
  const emailobject = {
    email: emailInputValue,
  };
  console.log(emailobject);

  form.reset();
});
// делаем валидацию на почту

//оправляем почту на сервер
const modal = document.querySelector("#registration-modal");
const registerButton = document.querySelector(".registration-button");
const modalOverlay = document.querySelector(".modal__overlay");
const registerForm = document.querySelector(".registration-form");
const closeBtn = document.querySelector(".modal__close");

function openModal() {
  modal.classList.add("modal--open");
}

function closeModal() {
  modal.classList.remove("modal--open");
}

registerButton.addEventListener("click", openModal); // клик по кнопке — показать
closeBtn.addEventListener("click", closeModal); // клик по крестику — спрятать
modalOverlay.addEventListener("click", closeModal); // клик по тёмному фону — спрятать

// ПРАВИЛЬНО — один раз, внутри обработчика submit:

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!registerForm.checkValidity()) {
    registerForm.reportValidity();
    return;
  }

  const formData = new FormData(registerForm);
  console.log(formData.get("firstName"));

  const formValues = Object.fromEntries(formData.entries());

  if (formValues.password !== formValues.repeatPassword) {
    alert("Пароли не совпадают");
    return;
  }

  delete formValues.password;
  delete formValues.repeatPassword;

  console.log(formValues);

  closeModal();
  registerForm.reset();
});
