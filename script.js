const form = document.querySelector('.card__form');
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const email = document.getElementById('email');
const radio = document.querySelectorAll('input[type="radio"]');
const message = document.getElementById('message');
const checkbox = document.getElementById('checkbox');

const formBtn = document.querySelector('.form__btn');

const firstNameError = document.querySelector('.form__firstName-error');
const lastNameError = document.querySelector('.form__lastName-error');
const emailError = document.querySelector('.form__email-error');
const radioError = document.querySelector('.form__radio-error');
const messageError = document.querySelector('.form__message-error');
const checkboxError = document.querySelector('.form__checkbox-error');

const cardSuccess = document.querySelector('.card__success');

firstName.addEventListener('input', () => {
    if (firstName.validity.valid) {
        firstNameError.textContent = '';
        firstNameError.className = 'form__firstName-error';
    } else {
        showFirstNameError();
    }
});

lastName.addEventListener('input', () => {
    if (lastName.validity.valid) {
        lastNameError.textContent = '';
        lastNameError.className = 'form__lastName-error';
    } else {
        showLastNameError();
    }
});

email.addEventListener('input', () => {
    if (email.validity.valid) {
        emailError.textContent = '';
        emailError.className = 'form__email-error';
    } else {
        showEmailError();
    }
});

const radioGroup = Array.from(radio);
radioGroup.forEach((element) => {
    element.addEventListener('elementinput', () => {
        if (radioGroup.some(element => element.checked)) {
            radioError.textContent = '';
            radioError.className = 'form__radio-error';
        } else {
            showRadioError();
        }
    });
});

message.addEventListener('input', () => {
    if (message.validity.valid) {
        messageError.textContent = '';
        messageError.className = 'form__message-error';
    } else {
        showMessageError();
    }
});

checkbox.addEventListener('input', () => {
    if (checkbox.validity.valid) {
        checkboxError.textContent = '';
        checkboxError.className = 'form__checkbox-error';
    } else {
        showCheckboxError();
    }
});

form.addEventListener('submit', function(event) {
    event.preventDefault();
    let isTrue = true;

    if (!firstName.validity.valid) {
        showFirstNameError();
        isTrue = false;
    } 
    if (!lastName.validity.valid) {
        showLastNameError();
        isTrue = false;
    }
    if (!email.validity.valid) {
        showEmailError();
        isTrue = false;
    }
    if (!radioGroup.some(el => el.checked)) {
        showRadioError();
        isTrue = false;
    }
    if (!message.validity.valid) {
        showMessageError();
        isTrue = false;
    }
    if (!checkbox.validity.valid) {
        showCheckboxError();
        isTrue = false;
    } 
    
    let successTimeout;

    if (isTrue) {
        cardSuccess.classList.add('card__success--open');
        cardSuccess.querySelector('.success-header__title').focus();
        resetBtn(formBtn);

        clearTimeout(successTimeout);
        successTimeout = setTimeout(() => {
            cardSuccess.classList.remove('card__success--open');
        }, 5000);
    }
});

function showFirstNameError() {
    if (firstName.validity.valueMissing) {
        firstNameError.textContent = 'This field is required';
    }
}

function showLastNameError() {
    if (lastName.validity.valueMissing) {
        lastNameError.textContent = 'This field is required';
    }
}

function showEmailError() {
    if (email.validity.valueMissing) {
        emailError.textContent = 'This field is required';
    } else if (email.validity.tooLong) {
        emailError.textContent = 'Email too long';
    } else if (email.validity.typeMismatch) {
        emailError.textContent = 'Please enter a valid email address';
    }
}

function showRadioError() {
    if (!radioGroup.some(el => el.checked)) {
        radioError.textContent = 'Please select a query type';
    }
}

function showMessageError() {
    if (message.validity.valueMissing) {
        messageError.textContent = 'This field is required';
    }
}

function showCheckboxError() {
    if (checkbox.validity.valueMissing) {
        checkboxError.textContent = 'To submit this form, please consent to being contacted';
    }
}

formBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

function resetBtn() {
    form.reset();
    document.activeElement.blur();
}
