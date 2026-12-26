
document.addEventListener("DOMContentLoaded", function() {

    const home = document.getElementById("home");
    const memories = document.getElementById("memories");
    const chapterTwo = document.getElementById("chapterTwo");
    const letterPage = document.getElementById("letterPage");
const finalPage = document.getElementById("finalPage");
const finalContinueButton = document.getElementById("finalContinueButton");
    const enterButton = document.getElementById("enterButton");
    const backButton = document.getElementById("backButton");
    const continueButton = document.getElementById("continueButton");
    const chapterBackButton = document.getElementById("chapterBackButton");
    const letterButton = document.getElementById("letterButton");
    const letterBackButton = document.getElementById("letterBackButton");

    function showPage(currentPage, nextPage) {

        currentPage.classList.add("fade-out");

        setTimeout(function() {

            currentPage.style.display = "none";
            currentPage.classList.remove("fade-out");

            nextPage.style.display = "flex";
            nextPage.classList.add("fade-in");

            window.scrollTo(0, 0);

            setTimeout(function() {
                nextPage.classList.remove("fade-in");
            }, 700);

        }, 500);
    }

    enterButton.addEventListener("click", function() {
        showPage(home, memories);
    });

    backButton.addEventListener("click", function() {
        showPage(memories, home);
    });

    continueButton.addEventListener("click", function() {
        showPage(memories, chapterTwo);
    });

    chapterBackButton.addEventListener("click", function() {
        showPage(chapterTwo, memories);
    });

    letterButton.addEventListener("click", function() {
        showPage(chapterTwo, letterPage);
    });

    letterBackButton.addEventListener("click", function() {
        showPage(letterPage, chapterTwo);
    });
finalContinueButton.addEventListener("click", function() {
    showPage(letterPage, finalPage);
});
const beginningButton = document.getElementById("beginningButton");

beginningButton.addEventListener("click", function() {
    showPage(finalPage, home);
});
const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", function() {
    if (backgroundMusic.paused) {
        backgroundMusic.play();
        musicButton.textContent = "♫ PAUSE MUSIC";
    } else {
        backgroundMusic.pause();
        musicButton.textContent = "♫ PLAY MUSIC";
    }
});
});
