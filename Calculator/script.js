function setScreenValue(value) {
    var screen = document.getElementById('result');
    screen.value += value;
}

function calculateResult() {
    var screen = document.getElementById('result');
    try {
        screen.value = eval(screen.value);
    } catch (e) {
        screen.value = 'Error';
    }
}

function clearScreen() {
    document.getElementById('result').value = '';
}
