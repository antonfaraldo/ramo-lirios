const canvas = document.getElementById('jardin');
const ctx = canvas.getContext('2d');

let ancho, alto;

function ajustarPantalla() {
    ancho = canvas.width = window.innerWidth;
    alto = canvas.height = window.innerHeight;
}
window.addEventListener('resize', ajustarPantalla);
ajustarPantalla();

// Partículas luminosas flotando en el fondo
const particulas = [];
for (let i = 0; i < 70; i++) {
    particulas.push({
        x: Math.random() * ancho,
        y: Math.random() * alto,
        radio: Math.random() * 2.5 + 0.6,
        velocidadY: Math.random() * 0.6 + 0.2,
        fase: Math.random() * Math.PI * 2
    });
}

// Posiciones y tamaños de los 5 lirios del ramo
const lirios = [
    { offsetX: 0,    offsetY: -175, escala: 1.15, anguloBase: 0,     retraso: 0.2 },
  { offsetX: -120, offsetY: -115, escala: 0.95, anguloBase: -0.35, retraso: 0.6 },
  { offsetX: 120,  offsetY: -115, escala: 0.95, anguloBase: 0.35,  retraso: 0.9 },
  { offsetX: -65,  offsetY: -30,  escala: 0.85, anguloBase: -0.2,  retraso: 1.2 },
  { offsetX: 65,   offsetY: -30,  escala: 0.85, anguloBase: 0.2,   retraso: 1.5 }
];

let tiempo = 0;

// Dibuja un petado individual con degradado y motas
function dibujarPetalo(largo, anchoPetalo, rotacion, apertura) {
    ctx.save();
    ctx.rotate(rotacion);
    ctx.scale(apertura, apertura);

    const grad = ctx.createLinearGradient(0, 0, 0, -largo);
    grad.addColorStop(0, '#ad1457'); // base fucsia profundo
    grad.addColorStop(0.55, '#ff5c8d'); // rosa intenso
    grad.addColorStop(0.88, '#ffc1e3'); // rosa claro
    grad.addColorStop(1, '#ffffff'); // punta blanca 

    ctx.fillStyle = grad;
    ctx.shadowColor = 'rgba(255, 64, 129, 0.45)';
    ctx.shadowBlur = 14;

    // Forma curva del petalo
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-anchoPetalo, -largo * 0.3, -anchoPetalo * 0.8, -largo * 0.8, 0, -largo);
    ctx.bezierCurveTo(anchoPetalo * 0.8, -largo * 0.8, anchoPetalo, -largo * 0.3, 0, 0);
    ctx.fill();

    // linea central del petalo
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.lineTo(0, -largo * 0.85);
    ctx.stroke();

    // Motas caracteristicas del lirio oriental
    ctx.fillStyle = '#5c0020';
    for (let i = 1; i <= 6; i++) {
        const py = -largo * (0.18 + i * 0.06);
        const px = (i % 2 === 0 ? 1 : -1) * (anchoPetalo * 0.16);
        ctx.beginPath();
        ctx.arc(px, py, 1.4, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.restore();
}

// Ensambla los 6 petados y los estambres de un lirio
function dibujarLirio(x, y, escala, apertura, balanceo) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(balanceo);
    ctx.scale(escala, escala);

    // 3 petalos exteriores
    for (let i = 0; i < 3; i++) {
        dibujarPetalo(95, 30, (i * Math.PI * 2) / 3 + 0.5 , apertura);
    }
    // 3 petalos interiores mas anchos
    for (let i = 0; i < 3; i++) {
        dibujarPetalo(90, 36, (i * Math.PI * 2) / 3 + 1.55, apertura);
    }

    // Estambres centrales
    if (apertura > 0.3) {
        for (let i = 0; i < 6; i++) {
            ctx.save();
            ctx.rotate((i * Math.PI * 2) / 6 + 0.3);
            ctx.strokeStyle = '#d4e157';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.quadraticCurveTo(8, -22, 4, -38 * apertura);
            ctx.stroke();

            ctx.fillStyle = '#d84315';
            ctx.beginPath();
            ctx.ellipse(4, -38 * apertura, 3.5, 1.8, 0.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    ctx.restore();
}

// bucle infinito de animacion
function animar() {
    ctx.clearRect(0, 0, ancho, alto);
    tiempo += 0.018;

    const baseX = ancho / 2;
    const baseY = alto * 0.88;

    // Dibujar particulas
    particulas.forEach(p => {
        p.y -= p.velocidadY;
        p.x += Math.sin(tiempo + p.fase) * 0.45;
        if (p.y < 0) p.y = alto;

        const brillo = 0.3 + Math.sin(tiempo * 2 + p.fase) * 0.3;
        ctx.fillStyle = `rgba(255, 182, 213, ${brillo})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
        ctx.fill();
    });

    // Dibujar tallos, hojas y flores
    lirios.forEach((lirio, index) => {
        const viento = Math.sin(tiempo + index) * 0.04;
        const florX = baseX + lirio.offsetX + Math.sin(tiempo + index) * 12;
        const florY = baseY - 190 + lirio.offsetY;

        // tallo 
        ctx.strokeStyle = '#2e7d32';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(baseX, baseY + 40);
        ctx.quadraticCurveTo(baseX + lirio.offsetX * 0.4, baseY - 80, florX, florY);
        ctx.stroke();

        // hoja lateral
        ctx.fillStyle = '#388e3c';
        ctx.beginPath();
        const hojaX = baseX + lirio.offsetX * 0.45;
        const hojaY = baseY - 90;
        const dir = index % 2 === 0 ? 1 : -1;
        ctx.moveTo(hojaX, hojaY);
        ctx.quadraticCurveTo(hojaX + 45 * dir, hojaY - 25, hojaX + 65 * dir, hojaY + 5);
        ctx.quadraticCurveTo(hojaX + 30 * dir, hojaY + 10, hojaX, hojaY);
        ctx.fill();

        // Efecto de florecimiento progresivo
        const progreso = Math.max(0, Math.min(1, (tiempo - lirio.retraso) * 0.45));
        const apertura = 1 - Math.pow(1 - progreso, 3);

        dibujarLirio(florX, florY, lirio.escala, apertura, lirio.anguloBase + viento);
    });

    requestAnimationFrame(animar);
}

animar();