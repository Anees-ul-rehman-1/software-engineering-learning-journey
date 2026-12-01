const body = document.querySelector('body');
const pageLoader = document.querySelector('.pageLoader');
const wordCounterBox = document.querySelector('.wordCounter');
const wordCounterTextarea = wordCounterBox.querySelector('.wordTextarea');
const totalChar = wordCounterBox.querySelector('.totalChar');
const totalWord = wordCounterBox.querySelector('.totalWords')
const totalSent = wordCounterBox.querySelector('.totalSent');
const totalSpaces = wordCounterBox.querySelector('.totalSpace');
const palindromeCheckBox = document.querySelector('.palindromeChecker');
const wholeMode = palindromeCheckBox.querySelector('.wholeMode');
const wordMode = palindromeCheckBox.querySelector('.wordMode');
const palindromeTextarea = palindromeCheckBox.querySelector('.palindromeTextarea');
const checkPalindrome = palindromeCheckBox.querySelector('#checkBtn');
const palindromeResult = palindromeCheckBox.querySelector('.palindromeResult');
const resultBox = palindromeResult.innerHTML;
let palindromMode = 'Extract Words';
let oldPalindromeCount = -1;

const startTime = performance.now();

//  spinner timeout function
 const spinner = () => { 
    const minimumTime = 1000;
    const elapsedTime = performance.now() - startTime;

    const remainingTime = Math.max(0, minimumTime - elapsedTime);
    setTimeout(() => {
        body.classList.remove('noScroll')
        pageLoader.classList.add('hide');
    }, remainingTime);
};

const wordCountFun = () => {
    const text = wordCounterTextarea.value;
    const textLength = text.length;
    const words = text.trim().split(/\s+/);
    const sentence = text.trim().split(/[.?!]+/);
    const spaces = text.split(/\s/g).length - 1;
    textLength > 0 ? totalChar.innerText = textLength : totalChar.innerText = '-';
    text.trim() === '' ? totalWord.innerText = '-' : totalWord.innerText = words.length;
    text.trim() === '' ? totalSent.innerText = '-' : totalSent.innerText = sentence.length - 1;
    spaces > 0 ? totalSpaces.innerText = spaces : totalSpaces.innerText = '-';

    saveDataLocalStorage();
};

const checkPalindromeFun = () => {
    const text = palindromeTextarea.value;
    if (!text.trim()) {
        const widthoutText = document.createElement('p');
        widthoutText.classList.add('withoutText');

        const existingPera = document.querySelector('.palindromeFound');
        existingPera ? existingPera.remove() : '';

        const existingFound = document.querySelector('.strIsPalindrome');
        existingFound ? existingFound.remove() : '';

        const existingres = document.querySelector('.notFound');
        existingres ? existingres.remove() : '';

        if (!document.querySelector('.withoutText')) {
            widthoutText.innerText = 'Please enter text to perform operation';
            palindromeResult.before(widthoutText);
        }

        palindromeResult.classList.remove('oprResult');
        palindromeResult.innerHTML = resultBox;
        oldPalindromeCount = -1;
        return;
    }

    const cleanText = text.toLowerCase().replace(/[.,\/#!$%@\^&\*;:{}=\-_"'`~()?\n]/g, '');
    const words = cleanText.trim().split(/\s+/);

    const wholeMode = cleanText.trim().replaceAll(' ', '');

    if (palindromMode === 'Whole Text') {
        const existingPera = document.querySelector('.palindromeFound');
        existingPera ? existingPera.remove() : '';

        const existingNotfound = document.querySelector('.notFound');
        existingNotfound ? existingNotfound.remove() : '';

        const reversedStr = wholeMode.split('').reverse().join('');
        if (wholeMode === reversedStr) {
            const existingErr = document.querySelector('.withoutText');
            existingErr ? existingErr.remove() : '';

            const strIsPalindrome = document.createElement('p');
            strIsPalindrome.classList.add('strIsPalindrome');
            strIsPalindrome.innerText = 'Yes your str is palindrom';
            if (!document.querySelector('.strIsPalindrome')) palindromeResult.before(strIsPalindrome);


            palindromeResult.textContent = reversedStr;
            palindromeResult.classList.add('oprResult');
        } else {
            palindromeResult.innerHTML = resultBox;
            palindromeResult.classList.remove('oprResult');
            const existingErr = document.querySelector('.withoutText');
            existingErr ? existingErr.remove() : '';

            const existingFound = document.querySelector('.strIsPalindrome');
            existingFound ? existingFound.remove() : '';

            const notPalindromeSent = document.createElement('p');
            notPalindromeSent.classList.add('notFound');

            notPalindromeSent.innerText = 'Oops! sorry your string is not palindrome';
            if (!document.querySelector('.notFound')) palindromeResult.before(notPalindromeSent);
        }

    } else {
        const originalWords = text.trim().split(/\s+/);
        let palindromeWords = [];

        for (let i = 0; i < words.length; i++) {
            const currentWord = words[i];
            const reversedWord = currentWord.split('').reverse().join('');

            if (currentWord === reversedWord) {
                palindromeWords.push(originalWords[i]);
            }
        };

        const existingNotFound = document.querySelector('.notFound');
        existingNotFound ? existingNotFound.remove() : '';

        const existingErr = document.querySelector('.withoutText');
        if (existingErr) existingErr.remove();

        const existingFound = document.querySelector('.strIsPalindrome');
        existingFound ? existingFound.remove() : '';

        if (oldPalindromeCount !== palindromeWords.length) {
            const existingPera = document.querySelector('.palindromeFound');
            if (existingPera) existingPera.remove();

            const wordCount = document.createElement('p');
            wordCount.classList.add('palindromeFound');
            wordCount.innerText = `We found ${palindromeWords.length} palindrome words out of ${words.length} words`;
            palindromeResult.before(wordCount);

            oldPalindromeCount = palindromeWords.length;

        }
        palindromeResult.classList.add('oprResult')
        palindromeResult.textContent = palindromeWords.join(' ');
    }

    saveDataLocalStorage();
};

const saveDataLocalStorage = () => {
    const wordCountText = wordCounterTextarea.value;
    const palindromeText = palindromeTextarea.value;
    const appData = {
        wordCountText,
        palindromeText
    };
    
    localStorage.setItem('textTool', JSON.stringify(appData));
};

const fetchLocalData = () => {
    const savedData = localStorage.getItem('textTool');
    if (savedData) {
        const appData = JSON.parse(savedData);
        wordCounterTextarea.value = appData.wordCountText;
        palindromeTextarea.value = appData.palindromeText;
    }
};

window.addEventListener('load', spinner); 
wordCounterTextarea.addEventListener('input', wordCountFun);
palindromeTextarea.addEventListener('input', saveDataLocalStorage);
wholeMode.addEventListener('click', () => {
    palindromMode = wholeMode.innerText;
    wholeMode.classList.add('activeMode');
    wordMode.classList.remove('activeMode');
    palindromeTextarea.setAttribute('placeholder', 'Enter a string (e.g. madam or A man a plan a canal Panama)')
});
wordMode.addEventListener('click', () => {
    palindromMode = wordMode.innerText;
    wordMode.classList.add('activeMode');
    wholeMode.classList.remove('activeMode');
    palindromeTextarea.setAttribute('placeholder', 'Type or paste a paragraph to scan for palindrome words...')
});
palindromeTextarea.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        checkPalindromeFun();
    }
});
checkPalindrome.addEventListener('click', checkPalindromeFun);
fetchLocalData();
wordCountFun();