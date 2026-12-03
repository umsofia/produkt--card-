const form = document.querySelector(".footer__form");
const emailIInput = document.querySelector(".footer__input");
console.log(emailIInput);

form.addEventListener("submit", (event) => {
  //вывести почту
  event.preventDefault();

  const emailInputValue = emailIInput.value; //safia29056@gail.com
  const emailobject = {
    email: emailInputValue,
  };
  console.log(emailobject);
  form.reset();
});
// делаем валидацию на почту

//оправляем почту на сервер
const modal = document.querySelector(".modal");
const registerButton = document.querySelector(".registration-button");
console.log(registerButton);
const modalOverlay = document.querySelector(".modal__overlay");
const registerForm = document.querySelector(".registration-form");

registerButton.addEventListener("click", () => {
  //при клике на кнопку регистрации я добовляю класс modal-- open к модалке,чтобы она появлась
  //.classList.у HTML элементов-оно включает в себя все классы,которы есть у элемента,  у модалки classList=['modal','modal--open]
});
modal.classList.add("modal--open");
//['modal','modal--open']
modalOverlay.classList.add("modal--open");
//['modal__overlay','modal--open']

registerForm.addEventListener("submit", () => {});
//1 сначала я хочу получить данные из формы,когда пользователь нажимает на кнопку "зарегистрироваться" и отправляет форму 
const formData = new FormData(registerForm);
console.log(formData);массив ключа и значения
console.log(formData.get (firstName))
const formValues = Object.fromEntries(formData.entries());

//2 валидировать данные,которые ввел пользователь
\\проверяем правильность всех полей формы с помощью метода
if(!registorForm.checkValidity()){
  console.log("форма не валидна");
  alert("форма невалидна,заполните корректно");
  registerForm/reportValidity();

}

//отправляем данные на сервер
