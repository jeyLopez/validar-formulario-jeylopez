const form = document.querySelector("#form ")
const card = document.querySelector("#cardNumber")
const cvc = document.querySelector("#cvc")
const amount = document.querySelector("#amount")
const firstName = document.querySelector("#firstName")
const lastName = document.querySelector("#lastName")
const city = document.querySelector("#inputCity")
const select = document.querySelector("#inputState")
const zip =document.querySelector("#inputZip")
const message = document.querySelector("#message")
const alertF = document.querySelector("#formAlert")


const validarForm = (e) => {
    const field = e.target;
    const fieldvalue = e.target.value;
    if(fieldvalue.trim().length === 0){
        field.classList.add("invalid")
        field.nextElementSibling.classList.add("error")
        field.nextElementSibling.innerText = `${field.name} is required`
    }else{
         field.classList.remove("invalid")
        field.nextElementSibling.classList.remove("error")
        field.nextElementSibling.innerText = ""
    }

}

firstName.addEventListener("blur", validarForm)
lastName.addEventListener("blur",validarForm)
card.addEventListener("blur", validarForm)
cvc.addEventListener("blur", validarForm)
amount.addEventListener("blur", validarForm)
city.addEventListener("blur", validarForm)
zip.addEventListener("blur",validarForm)
message.addEventListener("blur",validarForm)



const SendB = document.querySelector("#sendButton")

SendB.addEventListener("click", function (e){
    e.preventDefault();

    const fields = [
        card,
        cvc,
        city,
        amount,
        firstName,
        lastName,
        select,
        zip,
        message,
        
    ];

    let formV = true;


    fields.forEach(function (campo) {
      // si algún selector falló, salimos de este campo
      if (!campo) return;

      const value = (campo.value || '').trim();
      const msgEl = campo.nextElementSibling; 
      const isEmpty = value.length === 0;

      if (isEmpty) {
        campo.classList.add('invalid'); // error
        if (msgEl) {
          msgEl.classList.add('error');
          msgEl.innerText = `${campo.name || campo.id} is required`;
        }
        formV = false;
      } else {
        campo.classList.remove('invalid');
        if (msgEl) {
          msgEl.classList.remove('error');
          msgEl.innerText = '';
        }
      }
    });

    if (!formV) {
      toggleFormAlert(true, " Some fields form example")
      return
      
    }else{
        toggleFormAlert(false)
        form.submit()
    }
  });



function toggleFormAlert(hasErrors, message) {
  const alertBox = document.getElementById('formAlert');
  if (!alertBox) return;

  if (hasErrors) {
    alertBox.classList.remove('d-none');
    alertBox.textContent = message || 'Please fix the highlighted fields.';
  } else {
    alertBox.classList.add('d-none');
    alertBox.textContent = '';
  }
}
