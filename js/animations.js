const revealElements = document.querySelectorAll(
".about, .content-section, .stats-section, .contact-section"
);

const observer = new IntersectionObserver((entries) => {


entries.forEach(entry => {

    if (entry.isIntersecting) {
        entry.target.classList.add("show");
    }

});


}, {
threshold: 0.15
});

revealElements.forEach(section => {
observer.observe(section);
});

const cards = document.querySelectorAll(
".content-card, .stat-card"
);

cards.forEach(card => {


card.addEventListener("mousemove", (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = (x / rect.width - 0.5) * 12;
    const rotateX = (0.5 - y / rect.height) * 12;

    card.style.transform =
        `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

});

card.addEventListener("mouseleave", () => {

    card.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg)";

});


});
const canvas =
document.getElementById("particles");

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

const particles = [];

for (let i = 0; i < 80; i++) {

    particles.push({

        x: Math.random() * canvas.width,

        y: Math.random() * canvas.height,

        size: Math.random() * 3 + 1,

        speedX:
        (Math.random() - 0.5) * 0.4,

        speedY:
        (Math.random() - 0.5) * 0.4,

        opacity:
        Math.random()

    });

}

function animateParticles() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );
    if (
document.body.classList.contains(
"gaming-mode"
)
) {

    bars.forEach(bar => {

        bar.x += bar.dx;
        bar.y += bar.dy;

        if (
            bar.x < -100 ||
            bar.x > canvas.width + 100
        ) {
            bar.dx *= -1;
        }

        if (
            bar.y < -100 ||
            bar.y > canvas.height + 100
        ) {
            bar.dy *= -1;
        }

        ctx.fillStyle = bar.color;

        ctx.fillRect(

            bar.x,
            bar.y,

            bar.width,
            bar.height

        );

    });

}

    particles.forEach(p => {

        p.x += p.speedX;
        p.y += p.speedY;

        if (
            p.x < 0 ||
            p.x > canvas.width
        ) {
            p.speedX *= -1;
        }

        if (
            p.y < 0 ||
            p.y > canvas.height
        ) {
            p.speedY *= -1;
        }

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

      
if (
document.body.classList.contains(
"luxury-mode"
)
) {

    ctx.shadowColor =
    "#FFD700";

    ctx.shadowBlur = 12;

    ctx.fillStyle =
    `rgba(255,215,0,${p.opacity})`;

}

else if (
document.body.classList.contains(
"hexavora-mode"
)
) {

    ctx.shadowColor =
    "#9b5cff";

    ctx.shadowBlur = 15;

    ctx.fillStyle =
    `rgba(155,92,255,${p.opacity})`;

}

else if (
document.body.classList.contains(
"corporate-mode"
)
) {

    ctx.shadowColor =
    "#00c8ff";

    ctx.shadowBlur = 8;

    ctx.fillStyle =
    `rgba(0,200,255,${p.opacity})`;

}

else {

    ctx.shadowBlur = 0;

    ctx.fillStyle =
    `rgba(255,255,255,${p.opacity})`;

}

ctx.fill();

        ctx.fill();

    });

    requestAnimationFrame(
        animateParticles
    );

}
const bars = [];

for (let i = 0; i < 40; i++) {

    bars.push({

        x: Math.random() * canvas.width,

        y: Math.random() * canvas.height,

        width: 40 + Math.random() * 80,

        height: 4,

        dx: (Math.random() - 0.5) * 2,

        dy: (Math.random() - 0.5) * 2,

        color: [

            "#00ffff",
            "#ff00ff",
            "#7c3aed",
            "#00ff66"

        ][Math.floor(Math.random() * 4)]

    });

}

animateParticles();

window.addEventListener(
"resize",
() => {

    canvas.width =
    window.innerWidth;

    canvas.height =
    window.innerHeight;

});