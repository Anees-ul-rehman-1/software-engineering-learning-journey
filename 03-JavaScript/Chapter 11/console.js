const consoleWrapper = document.querySelector('.consoleWrapper');
const jsInput = consoleWrapper.querySelector('#jsInput');
const runBtn = consoleWrapper.querySelector('.runBtn');
const outputBox = consoleWrapper.querySelector('.output');
const placeholder = consoleWrapper.querySelector('.placeholder');

const consoleFunction = () => {
    const userCode = jsInput.value;
    outputBox.innerHTML = '';
    console.log = (...args) => {
        const div = document.createElement('div');
        div.innerText = args.join(' ');
        outputBox.append(div);
    }

    try {
        if (userCode) {
            outputBox.classList.add('ok')
            eval(userCode);
        } else {
            outputBox.innerHTML = '';
            outputBox.classList.remove('ok');
            placeholder.innerText = '// Output will show up here'
            placeholder.classList.remove('err')
            outputBox.append(placeholder);
        }
    } catch (err) {
        outputBox.innerHTML = '';
        outputBox.append(placeholder);
        placeholder.classList.add('err')
        placeholder.innerText = err;
    }
};

runBtn.addEventListener('click', consoleFunction);
jsInput.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        consoleFunction();
    }
})