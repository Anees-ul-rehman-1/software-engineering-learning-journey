import iconUrl from './images/icon-error.svg';
const form = document.querySelector('form');
const inputFields = form.querySelectorAll('.inputField');
const successMsg = form.querySelector('#successMsg');
const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;


inputFields.forEach(field => {
    field.addEventListener('input', () => {
        const existingErr = field.nextElementSibling;
        const existingErrIcon = field.previousElementSibling;
        field.setAttribute('aria-invalid', false);
        field.removeAttribute('aria-describedby');
        field.classList.remove('border-red-600');
        if (existingErr && existingErr.classList.contains('errorMsg')) {
            existingErr.remove();
            existingErrIcon.remove();
        }
    });

});

function formValidate(e) {
    e.preventDefault();
    let focusField = null;

    const inputFocus = (field) => {
        if (focusField === null) {
            focusField = field;
        }
    }

    inputFields.forEach(field => {
        const fieldVal = field.value;
        const finalVal = fieldVal.trim();
        const fieldIs = field.dataset.name;

        if (fieldIs === 'Password') {
            if (fieldVal.length === 0) {
                errFunction(`${fieldIs} cannot be empty`, field);
                inputFocus(field);
            } else if (fieldVal.length < 8) {
                errFunction('Password length should be atleast 8 characters', field);
                inputFocus(field);
            }
        } else {
            if (finalVal.length === 0) {
                errFunction(`${fieldIs} cannot be empty`, field);
                inputFocus(field);
            } else {
                if (fieldIs === 'Email') {
                    if (!emailPattern.test(finalVal)) {
                        errFunction('Looks like this is not an email', field);
                        inputFocus(field);
                    }
                }
            }
        }
    });

    if (focusField === null) {
        successMsg.classList.remove('hidden')
        form.reset();
    } else {

        focusField.focus();
    }
}

const errFunction = (errMsg, field) => {
    const errLine = document.createElement('p');
    const errIcon = document.createElement('img');
    errIcon.src = iconUrl;
    errIcon.classList.add('absolute', 'right-5', 'top-4')

    errLine.setAttribute('role', 'alert');
    errLine.classList.add('text-red-400', 'w-full', 'text-end', 'errorMsg');
    errLine.textContent = errMsg;
    errLine.id = `${field.id}Error`;
    successMsg.classList.add('hidden');
    field.classList.add('border-red-600');
    field.setAttribute('aria-describedby', errLine.id);
    field.setAttribute('aria-invalid', true);

    if (!field.nextElementSibling?.classList.contains('errorMsg')) {
        field.after(errLine);
        field.before(errIcon);
    }
}

form.addEventListener('submit', formValidate);
