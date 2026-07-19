/*=========================================================
        BACKGROUND MUSIC
=========================================================*/

const music = document.getElementById("bgMusic");

const musicButton =
    document.getElementById("musicBtn") ||
    document.getElementById("musicToggle");

let isPlaying = false;

function playMusic() {

    if (!music) return;

    music.play().then(() => {

        isPlaying = true;

        updateIcon();

    }).catch(() => {

        // Browser blocks autoplay until user interaction

    });

}

function pauseMusic() {

    if (!music) return;

    music.pause();

    isPlaying = false;

    updateIcon();

}

function updateIcon() {

    if (!musicButton) return;

    const icon = musicButton.querySelector("i");

    if (!icon) return;

    if (isPlaying) {

        icon.className = "fa-solid fa-volume-high";

    } else {

        icon.className = "fa-solid fa-volume-xmark";

    }

}

if (musicButton) {

    musicButton.addEventListener("click", () => {

        if (isPlaying) {

            pauseMusic();

        } else {

            playMusic();

        }

    });

}

document.addEventListener("click", () => {

    if (!isPlaying) {

        playMusic();

    }

}, { once: true });

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        pauseMusic();

    } else if (isPlaying) {

        playMusic();

    }

});