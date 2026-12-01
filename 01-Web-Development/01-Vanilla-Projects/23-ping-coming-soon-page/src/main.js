const email = document.querySelector('input');
const button = document.querySelector('button');
const form = document.querySelector('form');
const errLine = document.querySelector('#errLine');
const successLine = document.querySelector('#successLine');
const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const validateEmail = (e) => {
    e.preventDefault();
    successLine.classList.add('hidden');

    const emailIs = email.value.trim();

    if (emailIs === '') {
        const err = 'Whoops! It looks like you forgot to add your email';
        errFunction(err);
        return;
    }

    if (emailPattern.test(emailIs)) {
        errLine.classList.add('hidden');

        email.classList.remove('border-red-500', 'outline-red-400');
        email.removeAttribute('aria-invalid');
        sendEmail(emailIs);
    } else {
        const err = "Please provide a valid email address";
        errFunction(err);
    }
};

const errFunction = (err) => {
    email.classList.add('border-red-500', 'outline-red-400');
    email.setAttribute('aria-invalid', 'true');
    errLine.innerText = err;
    errLine.classList.remove('hidden');
    email.focus();
}

const sendEmail = async (userEmail) => {
    button.disabled = true;
    try {
        const response = await fetch('/api/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: userEmail }),
        });
        
        if(response.ok){
            form.reset();
            successLine.classList.remove('hidden');
        } else{
            errFunction('Something went wrong. Please try again.')
        }
    } catch (err) {
        errFunction('Soemthing went wrong. Please try again.')
    } finally{
        button.disabled = false;
    }
}

form.addEventListener('submit', validateEmail);