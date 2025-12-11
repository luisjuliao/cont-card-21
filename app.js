let runningCount = 0;
let history = []; // para desfazer ações

function addCount(value) {
    history.push(value);
    runningCount += value;
    updateDisplay();
}

function undo() {
    if (history.length > 0) {
        const last = history.pop();
        runningCount -= last;
        updateDisplay();
    }
}

function resetCount() {
    runningCount = 0;
    history = [];
    updateDisplay();
}

function updateDisplay() {
    document.getElementById("runningCount").innerText = runningCount;

    const decks = parseInt(document.getElementById("decks").value);
    const trueCount = (runningCount / decks).toFixed(1);

    document.getElementById("trueCount").innerText = trueCount;

    if (trueCount >= 3) {
        document.getElementById("advice").innerText = "Aumentar";
        document.getElementById("advice").style.color = "#0f0";
    } else if (trueCount <= 0) {
        document.getElementById("advice").innerText = "Diminuir";
        document.getElementById("advice").style.color = "#f00";
    } else {
        document.getElementById("advice").innerText = "Normal";
        document.getElementById("advice").style.color = "white";
    }
}

function updateTrueCount() {
    updateDisplay();
}
