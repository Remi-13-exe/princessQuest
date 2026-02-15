const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionContent = document.getElementById('questionContent');
const successContent = document.getElementById('successContent');
const loveSound = document.getElementById("loveSound");

let noClickCount = 0;
let yesBtnScale = 1;


/* ========================= */
/* 💕 YES BUTTON */
/* ========================= */

yesBtn.addEventListener('click', () => {
    questionContent.style.display = 'none';
    successContent.style.display = 'block';

    loveSound.volume = 0.5; // 30% du volume

    loveSound.play(); // 🔊 Lance le son
    createCelebrationHearts(); // 💖 Lance les cœurs
});


/* ========================= */
/* 😈 MOVE NO BUTTON */
/* ========================= */

function moveNoButton() {
    noClickCount++;

    const maxX = 150;
    const maxY = 80;

    const x = Math.random() * maxX - maxX / 2;
    const y = Math.random() * maxY - maxY / 2;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;

    yesBtnScale += 0.15;
    yesBtn.style.transform = `scale(${yesBtnScale})`;
}

noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('click', moveNoButton);


/* ========================= */
/* 💗 FLOATING HEARTS */
/* ========================= */

function createFloatingHearts() {
    const heartBg = document.getElementById('heartBg');

    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = '💗';

        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = Math.random() * 25 + 15 + 'px';
        heart.style.animationDuration = Math.random() * 5 + 10 + 's';

        heartBg.appendChild(heart);

        // Supprime le cœur après animation
        setTimeout(() => {
            heart.remove();
        }, 15000);

    }, 500); // Nouveau cœur toutes les 0.5 secondes
}

createFloatingHearts();



/* ========================= */
/* 🎉 CELEBRATION HEARTS */
/* ========================= */

function createCelebrationHearts() {
    const celebration = document.createElement('div');
    celebration.className = 'hearts-celebration';
    document.body.appendChild(celebration);

    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'celebration-heart';
            heart.textContent = '💖';
            heart.style.left = Math.random() * 100 + '%';

            celebration.appendChild(heart);

            setTimeout(() => heart.remove(), 2000);
        }, i * 100);
    }
}
