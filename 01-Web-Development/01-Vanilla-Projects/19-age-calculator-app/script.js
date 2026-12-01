const body = document.querySelector('body');
const pageLoader = document.querySelector('.pageLoader');
const calcInput = document.querySelector('.dateFields');
const calcBox = document.querySelector('.calcInputBox');
const calcResult = document.querySelector('.resultBoxes');
const dayInput = document.querySelector('#day');
const dayList = calcInput.querySelector('#days');
const dayField = calcInput.querySelector('.dayField');
const monthInput = calcInput.querySelector('#month');
const monthList = calcInput.querySelector('#months');
const monthField = calcInput.querySelector('.monthField');
const yearInput = calcInput.querySelector('#year');
const yearList = calcInput.querySelector('#years');
const calcBtn = document.querySelector('.calcBtn');
const resultBoxes = document.querySelector('.resultBoxes');
const resYears = resultBoxes.querySelector('.yearsNum');
const reMonths = resultBoxes.querySelector('.monthsNum');
const resDays = resultBoxes.querySelector('.daysNum');
const today = new Date();
const currentYear = today.getFullYear();

// pageLoader spinner timing fun
const minimumTime = 1000;
const startTime = performance.now();
window.addEventListener('load', () => {
    const elapsed = performance.now() - startTime;
    const remainingTime = Math.max(0, minimumTime - elapsed);
    setTimeout(() => {
        pageLoader.classList.add('hide');
        body.classList.remove('noScroll');
    }, remainingTime);
});

const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'
];

const monthValidation = () => {
    let monthValue = monthInput.value;
    const capitalized = monthValue.charAt(0).toUpperCase() + monthValue.slice(1).toLowerCase();
    monthInput.value = capitalized;
    if (!months.includes(capitalized)) {
        const errWarn = document.createElement('p');
        errWarn.classList.add('err', 'monthErr');
        errWarn.innerText = 'Please enter a valid month, e.g. January.'
        if (!document.querySelector('.monthErr')) monthField.append(errWarn);
        resYears.innerText = '-';
        reMonths.innerText = '-';
        resDays.innerText = '-';
    } else {
        const errWarn = document.querySelector('.monthErr');
        if (errWarn) errWarn.remove();
    }
    updateDays();
};

const updateDays = () => {
    const monthValue = monthInput.value;
    const monIdx = months.indexOf(monthValue);
    const newDate = new Date(yearInput.value, monIdx + 1, 0).getDate();
    dayList.innerHTML = '';
    if (newDate) {
        for (let i = 1; i <= newDate; i++) {
            const option = document.createElement('option');
            option.setAttribute('value', i);
            option.innerText = i;
            dayList.append(option);
        };
    };
};

const validateDOB = () => {
    const monthValue = monthInput.value;
    const dayValue = dayInput.value;
    const yearValue = yearInput.value;

    const monIdx = months.indexOf(monthValue);
    const userDate = new Date(yearValue, monIdx, dayValue);
    if (userDate.getFullYear() === Number(yearValue) && userDate.getMonth() === monIdx && userDate.getDate() === Number(dayValue)) {
        const existingErr = document.querySelector('.errDay');
        if (existingErr) existingErr.remove();

        if (userDate <= today) {
            const existingErr = document.querySelector('.errFuture');
            if (existingErr) existingErr.remove();
            /* user actual age calculation */
            let ageYears = today.getFullYear() - userDate.getFullYear();
            let ageMonths = today.getMonth() - userDate.getMonth();
            let ageDays = today.getDate() - userDate.getDate();
            if (ageDays < 0) {
                const daysInPrevMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
                ageDays += daysInPrevMonth;
                ageMonths--;
            };
            if (ageMonths < 0) {
                ageYears--;
                ageMonths += 12;
            }
            resYears.innerText = ageYears;
            reMonths.innerText = ageMonths;
            resDays.innerText = ageDays;


        } else {
            const errFuture = document.createElement('p');
            errFuture.classList.add('err', 'errFuture');
            errFuture.innerText = `Date of birth cannot be in the future. Please enter a valid past date.`;
            if (!document.querySelector('.errFuture')) calcBox.append(errFuture);
            resYears.innerText = '-';
            reMonths.innerText = '-';
            resDays.innerText = '-';

        }
    } else {
        const errWarn = document.createElement('p');
        errWarn.classList.add('err', 'errDay');
        errWarn.innerText = `This date doesn't exist. Please check the day, month, and year.`;
        if (!document.querySelector('.errDay')) {
            dayField.append(errWarn);
        };
        resYears.innerText = '-';
        reMonths.innerText = '-';
        resDays.innerText = '-';
    };

    saveDataLocalStorage();
};

const dateFun = () => {
    for (let i = 0; i < 12; i++) {
        const option = document.createElement('option');
        option.setAttribute('value', months[i]);
        option.innerText = months[i];
        monthList.append(option);
    };

    for (let i = 1; i <= 31; i++) {
        const option = document.createElement('option');
        option.setAttribute('value', i);
        option.innerText = i;
        dayList.append(option);
    };

    for (let i = currentYear; i >= 1900; i--) {
        const option = document.createElement('option');
        option.setAttribute('value', i);
        option.innerText = i;
        yearList.append(option)
    };
};

const saveDataLocalStorage = () => {
    const inputDay = dayInput.value;
    const inputMonth = monthInput.value;
    const inputYear = yearInput.value;
    const dobDay = resDays.innerText;
    const dobMonth = reMonths.innerText;
    const dobYear = resYears.innerText;
    const appData = {
        inputDay,
        inputMonth,
        inputYear,
        dobDay,
        dobMonth,
        dobYear
    };
    localStorage.setItem('ageCalculator', JSON.stringify(appData));
};

const fetchLocalData = () => {
    const savedData = localStorage.getItem('ageCalculator');
    if (savedData) {
        const appData = JSON.parse(savedData);

        monthInput.value = appData.inputMonth;
        dayInput.value = appData.inputDay;
        yearInput.value = appData.inputYear;
        resDays.innerText = appData.dobDay;
        reMonths.innerText = appData.dobMonth;
        resYears.innerText = appData.dobYear;
    }
};


dateFun();
fetchLocalData();
monthInput.addEventListener('blur', monthValidation);
dayInput.addEventListener('click', updateDays);
yearInput.addEventListener('click', updateDays);
calcBtn.addEventListener('click', validateDOB);



