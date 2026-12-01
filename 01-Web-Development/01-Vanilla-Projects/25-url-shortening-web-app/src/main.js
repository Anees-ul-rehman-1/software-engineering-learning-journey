const menuBtn = document.querySelector('#menuBtn');
const navLinks = document.querySelector('#navLinks');
const userInput = document.querySelector('#urlInput');
const form = document.querySelector('#form');
const errLine = document.querySelector('#errLine');
const getStarted = document.querySelectorAll('.getStarted');
const resultBox = document.querySelector('#resultBox');
const shortBtn = form.querySelector('#shortBtn');
const resultTemplate = document.querySelector('#resultTemplate');
const urlPattern = /^https?:\/\/([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(:\d+)?([\/?#]\S*)?$/i;
const api = 'https://spoo.me/api/v1/shorten';
let resultArray = [];
const maxResult = 5;

const messages = {
    empty: 'Please enter a URL to shorten.',
    invalid: 'This doesn\'t look like a valid URL. Make sure it starts with http:// or https://.',
    rateLimit: 'You\'re sending requests too quickly. Please wait a moment and try again.',
    badRequest: 'This link can\'t be shortened. Please check the URL and try again.',
    network: 'Unable to connect. Please check your internet connection and try again.',
    server: 'We couldn\'t shorten your link right now. Please try again in a moment.',
}

getStarted.forEach(button => {
    button.addEventListener('click', () => {
        userInput.focus();
    });
});

const validateUrl = () => {
    const urlIs = userInput.value.trim();

    if (urlIs.length === 0) {
        showError(messages.empty);
        return false;
    }

    const validUrl = urlPattern.test(urlIs);
    if (validUrl) {
        cleanError();
        return true;
    } else {
        showError(messages.invalid)
        return false;
    }
};

const showError = (err) => {
    errLine.textContent = err;
    userInput.focus();
    userInput.setAttribute('aria-invalid', 'true');
    userInput.classList.add('border-red-600', 'outline-red-500');
    errLine.classList.remove('hidden');
};

const cleanError = () => {
    userInput.classList.remove('border-red-600', 'outline-red-500');
    errLine.classList.add('hidden');
    userInput.removeAttribute('aria-invalid');
};

const navbarToggle = () => {
    navLinks.classList.toggle('hidden');
    menuBtn.classList.toggle('fixed');
};

const apiFetching = async () => {
    if (!validateUrl()) return;

    const urlIs = userInput.value.trim();
    let message = messages.server;

    try {
        shortBtn.disabled = true;
        const response = await fetch(api, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ long_url: urlIs }),
        });

        if (!response.ok) {
            if (response.status === 429) message = messages.rateLimit;
            else if (response.status === 400) message = messages.badRequest;
            throw new Error(`Request failed: ${response.status}`);
        }

        const data = await response.json();
        resultArray.push({ userUrl: urlIs, short: data.short_url });
        showResult(urlIs, data.short_url);
        checkResLength();
        userInput.value = '';
    } catch (error) {
        if(error instanceof TypeError) message = messages.network;
        showError(message);
    } finally {
        shortBtn.disabled = false;
    }
    saveDataAtLocal();
};

const showResult = (originalUrl, shortUrl) => {
    const clone = resultTemplate.content.cloneNode(true);

    clone.querySelector('.resUserUrl').textContent = originalUrl;
    clone.querySelector('.resShortUrl').textContent = shortUrl;

    resultBox.prepend(clone);
};

const copyUrl = async (e) => {
    const clickedBtn = e.target.closest('.copyBtn');
    if (!clickedBtn) return;

    clearTimeout(clickedBtn.resetTimer);
    clickedBtn.classList.remove('bg-primary-blue', 'bg-black', 'bg-red-400');


    try {
        const shortUrl = clickedBtn.closest('.resultCard').querySelector('.resShortUrl').textContent;
        await navigator.clipboard.writeText(shortUrl);
        clickedBtn.classList.add('bg-black');
        clickedBtn.textContent = 'Copied!';

    } catch {
        clickedBtn.textContent = 'Try again';
        clickedBtn.classList.add('bg-red-400');
    } finally {
        clickedBtn.resetTimer = setTimeout(() => {
            clickedBtn.classList.remove('bg-black', 'bg-red-400');
            clickedBtn.classList.add('bg-primary-blue');
            clickedBtn.textContent = 'Copy';
        }, 1500);
    }
};

const checkResLength = () => {
    if (resultArray.length > maxResult) {
        resultArray.shift();
        const cards = resultBox.querySelectorAll('.resultCard');
        cards[cards.length - 1].remove();
    }
}

// SAVE AND FETCH LOCAL STORAGE DATA 
const saveDataAtLocal = () => {
    localStorage.setItem('Shortly', JSON.stringify(resultArray));
};

const fetchLocalData = () => {
    try {
        const saved = JSON.parse(localStorage.getItem('Shortly'));
        if (!Array.isArray(saved)) return;
        resultArray = saved;
        resultArray.forEach(item => showResult(item.userUrl, item.short));
    } catch {
        resultArray = [];
        localStorage.removeItem('Shortly');
    }
};

//EVENt LISTENERS
resultBox.addEventListener('click', (e) => {
    copyUrl(e);
});
menuBtn.addEventListener('click', navbarToggle);
userInput.addEventListener('input', cleanError);
form.addEventListener('submit', (e) => {
    e.preventDefault();
    apiFetching();
});
fetchLocalData();