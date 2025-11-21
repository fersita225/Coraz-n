const canvas = document.getElementById("pinkboard");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Configuración
const settings = {
    particles: 800,
    baseSize: 2,
    color: 'rgba(255,105,180,0.9)',
    spread: 15, // dispersión alrededor del corazón
};

// Función paramétrica del corazón
function heart(t, scale=15) {
    const x = scale * 16 * Math.pow(Math.sin(t), 3);
    const y = -scale * (13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
    return {x, y};
}

// Crear partículas alrededor del corazón
const particles = [];
for(let i=0; i<settings.particles; i++){
    const t = Math.random() * Math.PI * 2;
    const pos = heart(t);
    particles.push({
        x: canvas.width/2 + pos.x + (Math.random()-0.5)*settings.spread,
        y: canvas.height/2 + pos.y + (Math.random()-0.5)*settings.spread,
        size: Math.random() * settings.baseSize + 1,
        alpha: Math.random()*0.8 + 0.2,
        offsetX: (Math.random()-0.5)*0.5,
        offsetY: (Math.random()-0.5)*0.5
    });
}

// Animación
function animate(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        // Mover partículas suavemente
        p.x += p.offsetX;
        p.y += p.offsetY;

        // Dibujar partículas
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
        ctx.fillStyle = `rgba(255,105,180,${p.alpha})`;
        ctx.fill();

        // Reubicar partículas si se alejan demasiado
        if(Math.random()<0.01){
            const t = Math.random() * Math.PI * 2;
            const pos = heart(t);
            p.x = canvas.width/2 + pos.x + (Math.random()-0.5)*settings.spread;
            p.y = canvas.height/2 + pos.y + (Math.random()-0.5)*settings.spread;
        }
    });

    requestAnimationFrame(animate);
}

animate();
