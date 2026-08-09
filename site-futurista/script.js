const clock = document.getElementById("clock");
const enterBtn = document.getElementById("enterBtn");
const matrixBtn = document.getElementById("matrixBtn");
const terminalText = document.getElementById("terminalText");
const glow = document.querySelector(".glow");

// RELÓGIO
function updateClock() {
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    clock.textContent = `${hours}:${minutes}:${seconds}`;
}

setInterval(updateClock, 1000);
updateClock();

// BOTÃO ENTRAR
enterBtn.addEventListener("click", function () {
    window.location.href = "painel.html";
});

// BOTÃO MATRIX
matrixBtn.addEventListener("click", function () {

    document.documentElement.style.setProperty(
        "--cyan",
        "#00ff44"
    );

    matrixBtn.textContent = "MATRIX ATIVADA";
});

// EFEITO DO MOUSE
document.addEventListener("mousemove", function (event) {

    glow.style.left = `${event.clientX - 250}px`;
    glow.style.top = `${event.clientY - 250}px`;

});