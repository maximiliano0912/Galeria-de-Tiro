// ===== IDENTIDAD =====
let nombre = prompt("Ingresá tu nombre:");

if (!nombre || nombre.trim() === "") {
    nombre = "Jugador";
}

// ===== ELEMENTOS =====
const objetivo = document.getElementById('objetivo');
const pantalla = document.getElementById('pantalla');
const textopuntos = document.getElementById('puntos');
const textovidas = document.getElementById('vidas');
const nombreJugador = document.getElementById('nombreJugador');

// mostrar nombre
nombreJugador.innerText = nombre;

// ===== CONTADORES =====
let puntos = 0;
let vidas = 3;

// ===== MOVIMIENTO =====
function mover() {
    const x = Math.floor(Math.random() * (pantalla.offsetWidth - objetivo.offsetWidth));
    const y = Math.floor(Math.random() * (pantalla.offsetHeight - objetivo.offsetHeight));

    objetivo.style.left = x + "px";
    objetivo.style.top = y + "px";
}

// mover cada 1 segundo
setInterval(mover, 1000);

// ===== CLICK EN OBJETIVO =====
objetivo.addEventListener('click', function(evento) {
    evento.stopPropagation();

    puntos++;
    textopuntos.innerText = puntos;

    // ===== DIFICULTAD =====
    if (puntos === 10) {
        objetivo.style.width = "50px";
        objetivo.style.height = "50px";
    }

    mover();
});

// ===== CLICK EN PANTALLA (pierde vida) =====
pantalla.addEventListener('click', function() {
    vidas--;
    textovidas.innerText = vidas;

    // ===== EFECTO ROJO =====
    pantalla.style.backgroundColor = "red";
    setTimeout(() => {
        pantalla.style.backgroundColor = "";
    }, 200);

    // ===== GAME OVER =====
    if (vidas <= 0) {
        alert("Game Over " + nombre + " - Puntos: " + puntos);
        location.reload();
    }
});