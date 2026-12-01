// pageloader spinner JS 
const loader = document.querySelector('.pageLoader');
const minimumLoaderTimer = 1000;
const loaderStartTime = performance.now();
window.addEventListener('load', () => {
    const elapsedTime = performance.now() - loaderStartTime;

    const remainingTime = Math.max(0, minimumLoaderTimer - elapsedTime);
    setTimeout(() => {
        loader.classList.add('hidden');
    }, remainingTime);
});



// sound effects are here diclered
let keySound = new Audio('sound/keyword.wav');
let wrongSound = new Audio('sound/wrong.wav');
let hintSound = new Audio('sound/pophint.wav');
let successSound = new Audio('sound/success.wav');

// elements selected by html file 
let rangeGroup = document.querySelector('.rangeGroup');
let guessGroup = document.querySelector('.guessGroup');
let guessBtn = document.querySelector('.guessBtn');
let attemps = document.querySelector('.gameAttempt');
let resetBtn = document.querySelector('.resetBtn');
let previousMin = null;
let previousMax = null;
let targetNumber = null;
let userAtempts = [];

function guessFunction() {


    let smallNumberRaw = document.querySelector('#minRange').value;
    let smallNumber = Number(smallNumberRaw);
    let largeNumberRaw = document.querySelector('#maxRange').value;
    let largeNumber = Number(largeNumberRaw)
    let guessInputRaw = document.querySelector('.guessInput').value;
    let guessNumber = Number(guessInputRaw);

    // checking the inputs are given or not 
    if (smallNumberRaw !== "" && largeNumberRaw !== "") {
        // changing the target number on the basis of range
        if (previousMin !== smallNumber || previousMax !== largeNumber) {
            targetNumber = null;
            attemps.innerHTML = "";
        }
        previousMin = smallNumber;
        previousMax = largeNumber;

        // Creating random number on the basis of range
        if (targetNumber === null) {
            let numSelect = Math.floor(Math.random() * (largeNumber - smallNumber + 1)) + smallNumber
            targetNumber = numSelect;
        }

        let existingCommand = document.querySelector('.withoutGuess');
        if (existingCommand) {
            existingCommand.remove();
        }

        // checking the validation of range and guess number etc 
        if (smallNumber < 0 || smallNumber > largeNumber) {
            let existingGuess = document.querySelector('.wrongGuess')
            let successMsg = document.querySelector('.success');
            if (successMsg) successMsg.remove();
            if (existingGuess) existingGuess.remove();


            if (!document.querySelector('.err')) {
                let invalidRange = document.createElement('p');
                invalidRange.classList.add('err');
                invalidRange.innerText = '⚠️ Min must be a positive number and less than Max.';
                rangeGroup.appendChild(invalidRange);
            }

            wrongSound.currentTime = 0;
            wrongSound.play();
        } else {
            if (guessInputRaw !== "" && !isNaN(guessNumber)) {
                let existingErr = document.querySelector('.err');
                if (existingErr) {
                    existingErr.remove();
                    targetNumber = null;
                }
                if (guessNumber === targetNumber) {
                    let wrongGuess = document.querySelector('.wrongGuess');
                    let existingHint = document.querySelector('.withoutGuess');

                    successSound.currentTime = 0;
                    successSound.play();

                    if (wrongGuess) {
                        wrongGuess.remove();
                    }
                    if (existingHint) {
                        existingHint.remove();
                    }

                    if (!document.querySelector('.success')) {
                        let success = document.createElement('p');
                        success.classList.add('success');
                        success.innerText = '🎉 You got it! The number was correct.';
                        guessGroup.appendChild(success);
                    }

                    guessBtn.classList.add('won');
                    setTimeout(() => guessBtn.classList.remove('won'), 800);
                    // ... Success message code ...
                    let rAttempt = document.createElement('p');
                    rAttempt.classList.add('rAttempt');
                    rAttempt.innerText = `✅ ${guessNumber} — You Nailed it!`;
                    attemps.prepend(rAttempt);

                    targetNumber = null;
                    userAtempts.push(guessNumber);
                } else {
                    let existingSuccess = document.querySelector('.success');
                    let existingHint = document.querySelector('.withoutGuess');
                    if (existingHint) {
                        existingHint.remove();
                    }

                    wrongSound.currentTime = 0;
                    wrongSound.play();

                    if (existingSuccess) {
                        existingSuccess.remove();
                    }
                    if (!document.querySelector('.wrongGuess')) {
                        let wrongGuess = document.createElement('p');
                        wrongGuess.classList.add('wrongGuess');
                        wrongGuess.innerText = '❌ Not quite — give it another shot!';
                        guessGroup.appendChild(wrongGuess);
                    }


                    let wAttempt = document.createElement('p');
                    wAttempt.classList.add('wAttempt');
                    wAttempt.innerText = `❌ ${guessNumber} — Not the one`;
                    attemps.prepend(wAttempt);


                    userAtempts.push(guessNumber);
                }
            } else {
                let existingGuess = document.querySelector('.wrongGuess');
                let existingErr = document.querySelector('.err');
                let withoutGuess = document.createElement('p');
                let existingSuccess = document.querySelector('.success');
                if (existingSuccess) {
                    existingSuccess.remove();
                }

                if (existingErr) {
                    existingErr.remove();
                }

                if (existingGuess) {
                    existingGuess.remove();
                }

                if (!document.querySelector('.withoutGuess')) {
                    withoutGuess.classList.add('withoutGuess');
                    withoutGuess.innerText = '	"✏️ Enter a number to make your guess."';
                    guessGroup.append(withoutGuess);
                }

                hintSound.currentTime = 0;
                hintSound.play();

            }
        }
    } else {
        let wrongGuess = document.querySelector('.wrongGuess');
        let existingErr = document.querySelector('.err');
        if (existingErr) existingErr.remove();
        if (wrongGuess) wrongGuess.remove();
        if (!document.querySelector('.withoutGuess')) {
            let command = document.createElement('p');
            command.classList.add('withoutGuess');
            command.innerText = '👉 Set a range above to start playing.';
            guessGroup.appendChild(command);
        }

        hintSound.currentTime = 0;
        hintSound.play();
    }
}

let resetFunction = () => {
    document.querySelector('#minRange').value = "";
    document.querySelector('#maxRange').value = "";
    document.querySelector('.guessInput').value = "";

    targetNumber = null;
    previousMin = null;
    previousMax = null;

    // old messages remove 
    let err = document.querySelector('.err');
    if (err) err.remove();

    let success = document.querySelector('.success');
    if (success) success.remove();

    let wrongGuess = document.querySelector('.wrongGuess');
    if (wrongGuess) wrongGuess.remove();

    let withoutGuess = document.querySelector('.withoutGuess');
    if (withoutGuess) withoutGuess.remove();

    // Attempts history clear
    attemps.innerHTML = "";

}

const keySoundFn = (event) => {
    const allowedKeys = ['Backspace', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Tab', 'Delete', 'Control'];

    if (!isNaN(event.key) && event.key !== " ") {
        // Case 1: Number 
        keySound.currentTime = 0;
        keySound.play();
        let existingSuccess = document.querySelector('.success');
        let existingWarning = document.querySelector('.withoutGuess');
        if (existingWarning) {
            existingWarning.remove();
        }

        if (existingSuccess) {
            existingSuccess.remove();
        }

    } else if (allowedKeys.includes(event.key)) {
        // Case 2: Control key hai (Backspace, Enter, Arrow. etc) -- nothing
        if (event.key === 'Enter') {
            guessFunction();
        }

        keySound.currentTime = 0;
        keySound.play();
    } else {
        // Case 3: asli letter/symbol hia ab warning + wrong sound etc
        let existingSuccess = document.querySelector('.success');
        let existingGuess = document.querySelector('.wrongGuess');
        let withoutGuess = document.querySelector('.withoutGuess');
        if (existingGuess) {
            existingGuess.remove();
        }

        if (withoutGuess) {
            withoutGuess.remove();
        }

        if (existingSuccess) {
            existingSuccess.remove();
        }

        if (!document.querySelector('.withoutGuess')) {
            let abc = document.createElement('p');
            abc.classList.add('withoutGuess');
            abc.innerText = '⌨️ Oops! This field speaks numbers, not letters.';
            guessGroup.appendChild(abc);
        }

        wrongSound.currentTime = 0;
        wrongSound.play();
    }

}


// sound effect on keyword enter
document.querySelector('.guessInput').addEventListener('keydown', keySoundFn);
document.querySelector('#minRange').addEventListener('keydown', keySoundFn);
document.querySelector('#maxRange').addEventListener('keydown', keySoundFn);


resetBtn.addEventListener('click', resetFunction);
guessBtn.addEventListener('click', guessFunction);

