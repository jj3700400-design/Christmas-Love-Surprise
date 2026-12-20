
const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

const musicBtn = document.getElementById("musicBtn");
const christmasSong = document.getElementById("christmasSong");

const welcomePopup = document.getElementById("welcomePopup");
const effects = document.getElementById("christmasEffects");

function createChristmasEffect() {
    for (let i = 0; i < 35; i++) {
        const snow = document.createElement("span");

        snow.className = "snowflake";
        snow.textContent = "❄";
        snow.style.left = Math.random() * 100 + "vw";
        snow.style.animationDuration = (5 + Math.random() * 8) + "s";
        snow.style.animationDelay = Math.random() * 8 + "s";
        effects.appendChild(snow);
    }

    for (let i = 0; i < 12; i++) {
        const heart = document.createElement("span");

        heart.className = "floating-heart";
        heart.textContent = "❤️";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (7 + Math.random() * 6) + "s";
        heart.style.animationDelay = Math.random() * 8 + "s";
        effects.appendChild(heart);
    }
}

// Show Christmas magic when the website opens
window.addEventListener("load", function () {

    welcomePopup.classList.add("show");
    createChristmasEffect();

    // Remove popup after 4 seconds
    setTimeout(function () {
        welcomePopup.classList.remove("show");
    }, 4000);

    // Try to play Christmas music
    christmasSong.play()
        .then(function () {
            musicBtn.textContent = "⏸ Pause Christmas Song 🎵";
        })
        .catch(function () {
            musicBtn.textContent = "▶ Tap to Play Our Song 🎵";
        });

});

// Surprise button
surpriseBtn.addEventListener("click", function () {

    surpriseMessage.style.display = "block";

    surpriseBtn.textContent = "Your surprise is open ❤️";

});

// Music button
musicBtn.addEventListener("click", function () {

    if (christmasSong.paused) {

        christmasSong.play()
            .then(function () {
                musicBtn.textContent = "⏸ Pause Christmas Song 🎵";
            })
            .catch(function () {
                musicBtn.textContent = "▶ Tap to Play Our Song 🎵";
            });

    } else {

        christmasSong.pause();

        musicBtn.textContent = "▶ Play Our Christmas Song 🎵";

    }


});
