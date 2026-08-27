// ============================================
// GET ELEMENTS
// ============================================

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const questionPage = document.getElementById("questionPage");
const surprisePage = document.getElementById("surprisePage");

const loveMusic = document.getElementById("loveMusic");


// ============================================
// NO BUTTON 😈
// ============================================

function moveNoButton() {

    const area = document.querySelector(".buttons-area");

    const areaWidth = area.clientWidth;
    const areaHeight = area.clientHeight;

    const buttonWidth = noBtn.offsetWidth;
    const buttonHeight = noBtn.offsetHeight;

    let maxX = areaWidth - buttonWidth;
    let maxY = areaHeight - buttonHeight;

    // Make sure values are positive
    if (maxX < 0) maxX = 0;
    if (maxY < 0) maxY = 0;

    let randomX = Math.random() * maxX;
    let randomY = Math.random() * maxY;

    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}


// Desktop
noBtn.addEventListener("mouseenter", function () {
    moveNoButton();
});


// Mobile
noBtn.addEventListener("touchstart", function (event) {

    event.preventDefault();

    moveNoButton();

});


// If she somehow clicks it 😜
noBtn.addEventListener("click", function (event) {

    event.preventDefault();

    moveNoButton();

});


// ============================================
// YES BUTTON ❤️
// ============================================

yesBtn.addEventListener("click", function () {

    // ----------------------------------------
    // START MUSIC 🎵
    // ----------------------------------------

    if (loveMusic) {

        loveMusic.volume = 0;

        const playPromise = loveMusic.play();

        if (playPromise !== undefined) {

            playPromise
                .then(function () {

                    // Fade music in slowly
                    let volume = 0;

                    const fadeIn = setInterval(function () {

                        if (volume < 0.5) {

                            volume += 0.02;

                            loveMusic.volume =
                                Math.min(volume, 0.5);

                        } else {

                            clearInterval(fadeIn);

                        }

                    }, 100);

                })
                .catch(function (error) {

                    console.log(
                        "Music could not start:",
                        error
                    );

                });

        }
    }


    // ----------------------------------------
    // HIDE QUESTION PAGE
    // ----------------------------------------

    questionPage.style.display = "none";


    // ----------------------------------------
    // SHOW SURPRISE PAGE
    // ----------------------------------------

    surprisePage.style.display = "flex";


    // ----------------------------------------
    // CONFETTI 🎉
    // ----------------------------------------

    createConfetti();


    // ----------------------------------------
    // ROMANTIC HEARTS ❤️
    // ----------------------------------------

    startRomanticHearts();


    // ----------------------------------------
    // GO TO TOP
    // ----------------------------------------

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ============================================
// FLOATING HEARTS ❤️
// ============================================

function createHeart() {

    const heart =
        document.createElement("div");

    heart.className = "floating-heart";


    const heartList = [
        "❤️",
        "💕",
        "💖",
        "💗",
        "💓",
        "💘",
        "💝",
        "💞",
        "🌸",
        "✨"
    ];


    heart.innerHTML =
        heartList[
            Math.floor(
                Math.random() *
                heartList.length
            )
        ];


    // Random horizontal position
    heart.style.left =
        Math.random() * 100 + "vw";


    // Random size
    heart.style.fontSize =
        Math.random() * 25 + 15 + "px";


    // Random animation speed
    const duration =
        Math.random() * 4 + 5;

    heart.style.animationDuration =
        duration + "s";


    document.body.appendChild(heart);


    // Remove after animation
    setTimeout(function () {

        heart.remove();

    }, duration * 1000);

}


// Create hearts continuously
setInterval(function () {

    createHeart();

}, 600);


// ============================================
// EXTRA ROMANTIC HEARTS AFTER YES 💕
// ============================================

function startRomanticHearts() {

    for (let i = 0; i < 30; i++) {

        setTimeout(function () {

            createHeart();

        }, i * 120);

    }

}


// ============================================
// SPARKLES ✨
// ============================================

function createSparkle() {

    const sparkle =
        document.createElement("div");

    sparkle.className = "sparkle";


    sparkle.style.left =
        Math.random() * 100 + "vw";


    sparkle.style.top =
        Math.random() * 100 + "vh";


    sparkle.style.animationDelay =
        Math.random() * 2 + "s";


    document.body.appendChild(sparkle);

}


// Create 50 sparkles
for (let i = 0; i < 50; i++) {

    createSparkle();

}


// ============================================
// CONFETTI 🎉
// ============================================

function createConfetti() {

    const container =
        document.getElementById(
            "confetti-container"
        );


    const confettiSymbols = [
        "❤️",
        "💕",
        "💖",
        "✨",
        "🌸",
        "💗",
        "⭐",
        "💝"
    ];


    for (let i = 0; i < 80; i++) {

        const piece =
            document.createElement("div");

        piece.className =
            "confetti";


        piece.innerHTML =
            confettiSymbols[
                Math.floor(
                    Math.random() *
                    confettiSymbols.length
                )
            ];


        // Random position
        piece.style.left =
            Math.random() * 100 + "vw";


        // Random size
        piece.style.fontSize =
            Math.random() * 15 + 8 + "px";


        // Random falling speed
        piece.style.animationDuration =
            Math.random() * 2 + 3 + "s";


        // Random delay
        piece.style.animationDelay =
            Math.random() * 1.5 + "s";


        container.appendChild(piece);


        // Remove after animation
        setTimeout(function () {

            piece.remove();

        }, 6000);

    }

}


// ============================================
// YES BUTTON PULSE ❤️
// ============================================

setInterval(function () {

    if (questionPage.style.display !== "none") {

        yesBtn.animate(

            [
                {
                    transform: "scale(1)"
                },

                {
                    transform: "scale(1.08)"
                },

                {
                    transform: "scale(1)"
                }
            ],

            {
                duration: 1000
            }

        );

    }

}, 2500);


// ============================================
// LITTLE HEART BURST 💕
// ============================================

function heartBurst() {

    for (let i = 0; i < 15; i++) {

        const heart =
            document.createElement("div");

        heart.innerHTML = "❤️";

        heart.style.position = "fixed";

        heart.style.left = "50%";

        heart.style.top = "50%";

        heart.style.fontSize = "20px";

        heart.style.pointerEvents = "none";

        heart.style.zIndex = "9999";


        const angle =
            Math.random() * Math.PI * 2;

        const distance =
            Math.random() * 250 + 100;

        const x =
            Math.cos(angle) * distance;

        const y =
            Math.sin(angle) * distance;


        heart.animate(

            [
                {
                    transform:
                        "translate(-50%, -50%) scale(0)",
                    opacity: 1
                },

                {
                    transform:
                        `translate(calc(-50% + ${x}px),
                        calc(-50% + ${y}px)) scale(1.5)`,
                    opacity: 0
                }
            ],

            {
                duration: 1200,
                easing: "ease-out"
            }

        );


        document.body.appendChild(heart);


        setTimeout(function () {

            heart.remove();

        }, 1300);

    }

}


// ============================================
// ADD HEART BURST TO YES
// ============================================

yesBtn.addEventListener("click", function () {

    heartBurst();

});