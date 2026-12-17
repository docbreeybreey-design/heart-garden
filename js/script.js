// HEART GARDEN ❤️

// Get HTML elements
const heartContainer = document.getElementById("heartContainer");
const heartButton = document.getElementById("heartButton");

// Different heart designs
const hearts = ["♥", "❤", "💗", "💖", "💕", "💓"];

// Create a floating heart
function createHeart(x = null, y = null) {

    const heart = document.createElement("span");

    heart.classList.add("heart");

    // Choose a random heart
    heart.innerHTML = hearts[
        Math.floor(Math.random() * hearts.length)
    ];

    // Random position
    const position = x === null
        ? Math.random() * 100
        : (x / window.innerWidth) * 100;

    heart.style.left = position + "%";

    // Random size
    heart.style.fontSize = (15 + Math.random() * 30) + "px";

    // Random animation duration
    const duration = 5 + Math.random() * 7;

    heart.style.animationDuration = duration + "s";

    // Position hearts where the user clicks
    if (y !== null) {
        heart.style.top = y + "px";
        heart.style.bottom = "auto";
    }

    // Add heart to the garden
    heartContainer.appendChild(heart);

    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}


// Automatically create floating hearts
setInterval(() => {

    createHeart();

}, 450);


// Create a heart burst
function heartExplosion(x, y) {

    for (let i = 0; i < 15; i++) {

        setTimeout(() => {

            createHeart(
                x + (Math.random() - 0.5) * 180,
                y + (Math.random() - 0.5) * 100
            );

        }, i * 50);

    }
}


// Button interaction
heartButton.addEventListener("click", (event) => {

    heartExplosion(
        window.innerWidth / 2,
        window.innerHeight / 2
    );

});


// Clicking anywhere creates magic
document.addEventListener("click", (event) => {

    if (event.target.closest("button")) return;

    heartExplosion(event.clientX, event.clientY);

});


// Initial hearts
for (let i = 0; i < 12; i++) {

    setTimeout(() => {
        createHeart();
    }, i * 250);

}

console.log("❤️ Welcome to Heart Garden!");

// MAGICAL SPARKLES ✨

function createSparkle() {

    const sparkle = document.createElement("span");

    sparkle.classList.add("sparkle");

    // Sparkle symbols
    const symbols = ["✦", "✧", "✨", "⋆", "★"];

    sparkle.innerHTML = symbols[
        Math.floor(Math.random() * symbols.length)
    ];

    // Random screen position
    sparkle.style.left = Math.random() * 100 + "%";
    sparkle.style.top = Math.random() * 100 + "%";

    // Random size
    sparkle.style.fontSize = (8 + Math.random() * 15) + "px";

    heartContainer.appendChild(sparkle);

    // Remove after animation
    setTimeout(() => {
        sparkle.remove();
    }, 3000);
}


// Create sparkles continuously
setInterval(createSparkle, 250);


// FLOATING BUTTERFLIES 🦋

function createButterfly() {

    const butterfly = document.createElement("span");

    butterfly.classList.add("butterfly");

    butterfly.innerHTML = "🦋";

    // Random horizontal position
    butterfly.style.left = Math.random() * 100 + "%";

    // Random size
    butterfly.style.fontSize =
        (20 + Math.random() * 25) + "px";

    // Random flying speed
    const duration = 8 + Math.random() * 8;

    butterfly.style.animationDuration = duration + "s";

    // Add butterfly to the screen
    heartContainer.appendChild(butterfly);

    // Remove after animation
    setTimeout(() => {
        butterfly.remove();
    }, duration * 1000);

}


// Release butterflies continuously
setInterval(createButterfly, 2500);


// Initial butterflies
for (let i = 0; i < 4; i++) {

    setTimeout(() => {
        createButterfly();
    }, i * 1000);

}


// MAGIC MOUSE TRAIL ✨

const magicSymbols = ["♥", "✦", "✧", "♡", "✨"];

let lastMagicTime = 0;

document.addEventListener("mousemove", (event) => {

    const currentTime = Date.now();

    // Control how frequently particles appear
    if (currentTime - lastMagicTime < 70) return;

    lastMagicTime = currentTime;

    const magic = document.createElement("span");

    magic.classList.add("mouse-magic");

    // Random magic symbol
    magic.innerHTML = magicSymbols[
        Math.floor(Math.random() * magicSymbols.length)
    ];

    // Follow cursor position
    magic.style.left = event.clientX + "px";
    magic.style.top = event.clientY + "px";

    document.body.appendChild(magic);

    // Remove after animation
    setTimeout(() => {
        magic.remove();
    }, 1000);

});

console.log("✨ Magic mouse trail activated!");




// FLOATING LOVE NOTES 💌

const loveMessages = [
    "I LOVE YOU ♡",
    "YOU ARE SPECIAL ✨",
    "SPREAD LOVE 💗",
    "LOVE IS MAGIC",
    "YOU ARE AMAZING 🌸",
    "CHOOSE KINDNESS ♡",
    "KEEP SHINING ✨",
    "SENDING HAPPINESS 💕"
];

function createLoveNote() {

    const note = document.createElement("span");

    note.classList.add("love-note");

    // Choose a random message
    note.textContent = loveMessages[
        Math.floor(Math.random() * loveMessages.length)
    ];

    // Random horizontal position
    note.style.left = Math.random() * 75 + 10 + "%";

    // Random animation speed
    const duration = 9 + Math.random() * 6;

    note.style.animationDuration = duration + "s";

    // Add message to the garden
    heartContainer.appendChild(note);

    // Remove after animation
    setTimeout(() => {
        note.remove();
    }, duration * 1000);
}

// Release messages periodically
setInterval(createLoveNote, 3500);

// Initial floating messages
for (let i = 0; i < 3; i++) {
    setTimeout(createLoveNote, i * 1200);
}

console.log("💌 Floating Love Notes activated!");



// INTERACTIVE BLOOMING FLOWERS 🌷

const flowerDesigns = ["🌷", "🌸", "🌺", "🌼", "🌻"];

const flowerMessages = [
    "Keep blooming 🌸",
    "You are beautiful ♡",
    "Grow with love 💗",
    "Let happiness bloom ✨",
    "Every flower is special 🌷",
    "Keep shining 🌟"
];

function createFlower(x, y) {

    // Create flower
    const flower = document.createElement("span");

    flower.classList.add("bloom-flower");

    flower.textContent = flowerDesigns[
        Math.floor(Math.random() * flowerDesigns.length)
    ];

    flower.style.left = x + "px";
    flower.style.top = y + "px";

    document.body.appendChild(flower);

    // Create flower message
    const message = document.createElement("span");

    message.classList.add("flower-message");

    message.textContent = flowerMessages[
        Math.floor(Math.random() * flowerMessages.length)
    ];

    message.style.left = x + "px";
    message.style.top = (y - 45) + "px";

    document.body.appendChild(message);

    // Remove after animation
    setTimeout(() => {
        flower.remove();
        message.remove();
    }, 2500);

}


// Bloom a flower whenever the garden is clicked
document.addEventListener("click", (event) => {

    if (event.target.closest("button")) return;

    createFlower(event.clientX, event.clientY);

});

console.log("🌷 Blooming flowers activated!");




// MAGICAL NIGHT SKY 🌙✨

// Create a day/night toggle button
const skyButton = document.createElement("button");

skyButton.id = "skyToggle";
skyButton.textContent = "☀️ Change Sky";

skyButton.style.position = "fixed";
skyButton.style.top = "25px";
skyButton.style.left = "25px";
skyButton.style.zIndex = "200";

document.body.appendChild(skyButton);


// Switch between day and night
let nightMode = true;

skyButton.addEventListener("click", () => {

    nightMode = !nightMode;

    if (nightMode) {

        document.querySelector(".garden").classList.remove("day-mode");

        skyButton.textContent = "☀️ Change Sky";

    } else {

        document.querySelector(".garden").classList.add("day-mode");

        skyButton.textContent = "🌙 Night Sky";

    }

});


// Create shooting stars
function createShootingStar() {

    const star = document.createElement("span");

    star.classList.add("shooting-star");

    star.style.top = Math.random() * 60 + "%";
    star.style.left = "-100px";

    heartContainer.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, 2500);

}

setInterval(createShootingStar, 5000);

console.log("🌙 Magical night sky activated!");





// MAGICAL SOUND EFFECTS 🎶

function playMagicSound() {

    const audioContext = new (
        window.AudioContext || window.webkitAudioContext
    )();

    const notes = [523.25, 659.25, 783.99];

    notes.forEach((frequency, index) => {

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        const startTime = audioContext.currentTime + index * 0.12;

        gain.gain.setValueAtTime(0.0001, startTime);
        gain.gain.exponentialRampToValueAtTime(0.12, startTime + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.6);

        oscillator.start(startTime);
        oscillator.stop(startTime + 0.65);

    });

    setTimeout(() => audioContext.close(), 1500);
}


// Play sound when Create Magic is clicked

heartButton.addEventListener("click", () => {
    playMagicSound();
});

console.log("🎶 Magical sounds activated!");




// SPECTACULAR HEART EXPLOSION 💗

function createHeartExplosion(x, y) {

    const explosionHearts = [
        "❤️", "💗", "💕", "💖", "💘", "💓"
    ];

    for (let i = 0; i < 35; i++) {

        const heart = document.createElement("span");

        heart.classList.add("explosion-heart");

        heart.textContent =
            explosionHearts[
                Math.floor(Math.random() * explosionHearts.length)
            ];

        heart.style.left = x + "px";
        heart.style.top = y + "px";

        // Random explosion direction
        const angle = Math.random() * Math.PI * 2;
        const distance = 80 + Math.random() * 220;

        const moveX = Math.cos(angle) * distance;
        const moveY = Math.sin(angle) * distance;

        heart.style.setProperty("--move-x", moveX + "px");
        heart.style.setProperty("--move-y", moveY + "px");

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1500);

    }
}


// Connect explosion to Create Magic button

heartButton.addEventListener("click", () => {

    createHeartExplosion(
        window.innerWidth / 2,
        window.innerHeight / 2
    );

});

console.log("💗 Heart explosion activated!");