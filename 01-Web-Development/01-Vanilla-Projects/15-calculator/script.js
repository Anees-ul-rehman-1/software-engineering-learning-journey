const historyBox = document.querySelector('.history')
const historyOn = document.querySelector('.historyOn');
const historyOf = document.querySelector('.historyOf');
const historyDlt = document.querySelector('.historyDlt')
const btn = document.querySelectorAll('.btn');
let resultDisplay = document.querySelector('.resultDisplay');
let realExecution = document.querySelector('.realExecution');
let clickedVal = [];
let firstNumber = "";
let operator = "";
let secondNumber = "";
// conncting keyboarb key to calculator
document.addEventListener('keydown', (numKey) => {
    let key = numKey.key;

    if (key === '/') key = '÷';
    if (key === '*') key = '×';
    if (key === '-') key = '−';
    // if (key === '+') key = '+';
    if (key === 'Backspace') key = '⌫';
    if (key === 'c' || key === 'C') key = 'C';
    if (key === '%') key = '%';
    if (key === 'Enter') key = '=';
    if (key === 'h' || key === 'H') {
        if (historyBox.classList.contains('showHistory')) {
            historyClose();
        } else {
            historyOpen();
        }
        return;
    }
    if(key === 'Delete') {
        if(historyBox.classList.contains('showHistory')){
            historyDelete();
        }
    }
    btn.forEach(button => {
        if (button.innerText === key) {
            button.click();
        }
    });
});

// creatig chain for calculation 
function calculate(num1, op, num2) {
    let result;
    if (op === '+') {
        result = num1 + num2;
    } else if (op === '−') {
        result = num1 - num2;
    } else if (op === '×') {
        result = num1 * num2;
    } else if (op === '÷') {
        result = num1 / num2;
    } else if (op === '%') {
        result = num1 * num2 / 100;
    }

    return result.toString();
}

// seperating numbers, opertors 
btn.forEach(button => {
    button.addEventListener('click', btnValue);

    function btnValue() {
        // getting eveyclicked button value 
        let value = button.innerText;
        // seperating numberbtn, operatorbtn, equal btn
        if (button.classList.contains('equalTo')) {
            let num1 = Number(firstNumber);
            let num2 = Number(secondNumber);
            let result;
            result = calculate(num1, operator, num2)
            resultDisplay.innerHTML = result;

            let hisP = document.createElement('p');
            hisP.classList.add('resultH')
            hisP.innerText = ` ${realExecution.innerText} = ${resultDisplay.innerText}`;
            historyBox.append(hisP);
        } else if (button.classList.contains('operator')) {
            if (value === '%') {
                operator = value;
                if (secondNumber !== "") {
                    firstNumber = calculate(Number(firstNumber), operator, Number(secondNumber));
                    secondNumber = ""
                }
                clickedVal.push(value);
            } else if (value === 'CE') {
                firstNumber = "";
                operator = "";
                secondNumber = "";
                clickedVal = [];
                realExecution.innerText = '';
                resultDisplay.innerText = '';
            } else if (value === 'C') {
                firstNumber = "";
                operator = "";
                secondNumber = "";
                clickedVal = [];
                realExecution.innerText = '';
                resultDisplay.innerText = '';
            } else if (value === '⌫') {
                if (operator === "") {
                    firstNumber = firstNumber.slice(0, -1);
                } else if (operator !== "" && secondNumber === "") {
                    operator = operator.slice(0, -1);
                } else {
                    secondNumber = secondNumber.slice(0, -1);
                }
                clickedVal.pop();
            } else if (value === '÷') {
                operator = value

                if (secondNumber !== "") {
                    firstNumber = calculate(Number(firstNumber), operator, Number(secondNumber));
                    secondNumber = "";
                }

                clickedVal.push(value);

            } else if (value === '×') {
                operator = value;

                if (secondNumber !== "") {
                    firstNumber = calculate(Number(firstNumber), operator, Number(secondNumber));
                    secondNumber = "";
                }

                clickedVal.push(value);
            } else if (value === '−') {

                operator = value;
                if (secondNumber !== "") {
                    firstNumber = calculate(Number(firstNumber), operator, Number(secondNumber));
                    secondNumber = "";
                }
                clickedVal.push(value);
            } else {
                clickedVal.push(value);
                if (secondNumber !== "") {
                    firstNumber = calculate(Number(firstNumber), operator, Number(secondNumber));
                    secondNumber = "";
                }
                operator = value;
            }
        } else {

            if (operator === "") {
                firstNumber = firstNumber + value;
            } else {
                secondNumber = secondNumber + value;
            }
            clickedVal.push(value);
        }
        // join method of clickedval
        let finalVal = clickedVal.join("");
        // displaying clicked button to calc display
        realExecution.innerText = finalVal
    }

});

// addding new class to each button for css effect on button 
btn.forEach(button => {
    button.addEventListener('click', () => {
        button.classList.add('clicked');

        setTimeout(() => {
            button.classList.remove('clicked');
        }, 500);
    })
});

// function for open calculator history 
const historyOpen = () => {
    historyBox.classList.add('showHistory');
}
// function for close calculator history
const historyClose = () => {
    historyBox.classList.remove('showHistory');
}

// function for dlt history 
const historyDelete = () => {
    let existingHistory = document.querySelectorAll('.resultH');
    existingHistory.forEach((pera) =>{
        pera.remove();
    });
}
historyOn.addEventListener('click', historyOpen);
historyOf.addEventListener('click', historyClose);
historyDlt.addEventListener('click', historyDelete)


