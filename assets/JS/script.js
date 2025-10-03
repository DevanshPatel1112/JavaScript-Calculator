document.addEventListener('DOMContentLoaded', function () {
    const display = document.getElementById('display');

    document.getElementById('clear').addEventListener('click', function () {
        display.innerHTML = '';
    });

    document.getElementById('backspace').addEventListener('click', function () {
        const current = display.innerHTML;
        display.innerHTML = current.slice(0, -1);
    });

    document.getElementById('equals').addEventListener('click', function () {
        try {
            const result = eval(display.innerHTML);
            display.innerHTML = result;
        } catch {
            display.innerHTML = 'Error';
            setTimeout(() => display.innerHTML = '', 1000);
        }
    });

    const numberButtons = document.querySelectorAll('.number');
    numberButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            const value = button.innerHTML;
            display.innerHTML += value;
        });
    });

    const operatorButtons = document.querySelectorAll('.operator');
    operatorButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            const value = button.innerHTML;
            display.innerHTML += value;
        });
    });

    document.getElementById('decimal').addEventListener('click', function () {
        display.innerHTML += '.';
    });
    
    document.getElementById('zero').addEventListener('click', function () {
        display.innerHTML += '0';
    });
});
