let typedKeys = "";

const overlay = document.getElementById("mode-overlay");
const modeText = document.getElementById("mode-text");
const creatorBrush =
document.getElementById("creator-brush");
const creatorLetters =
document.getElementById("creator-letters");
const hexVideoContainer =
document.getElementById("hexavora-video-container");

const hexVideo =
document.getElementById("hexavora-video");

const hexLogo =
document.getElementById("hexavora-logo");
function activateMode(modeName, bodyClass, animationType) {
    modeText.style.display = "block";

    creatorLetters.style.display = "none";


if (animationType !== "corporate") {

    modeText.textContent =
    modeName.toUpperCase();

}

overlay.classList.add("active");

modeText.classList.remove(
    "hex-glitch",
    "gaming-intro",
    "corporate-intro",
    "luxury-intro",
    "creator-intro"
);

void modeText.offsetWidth;


if (animationType === "hexavora") {

    modeText.style.display = "none";

    hexVideoContainer.style.display = "flex";

    hexLogo.style.display = "none";

    const logoImg =
    hexLogo.querySelector("img");

    logoImg.style.opacity = "0";
    logoImg.style.transform = "scale(0.8)";

    hexVideo.currentTime = 0;

    hexVideo.style.opacity = "1";
    hexVideo.style.transform = "scale(1)";

    overlay.classList.add(
    "hexavora-overlay"
);

    hexVideo.play();

    hexVideo.onended = () => {

    hexVideoContainer.style.display = "none";

    hexLogo.style.display = "flex";

    setTimeout(() => {

        logoImg.style.opacity = "1";

        logoImg.style.transform =
        "scale(1)";

    }, 50);

    setTimeout(() => {

    logoImg.style.opacity = "0";

    logoImg.style.transform =
    "scale(1.1)";

}, 1800);

setTimeout(() => {

    document.body.className =
    "hexavora-mode";
    overlay.classList.remove(
    "hexavora-overlay"
);

    overlay.classList.remove("active");

    hexLogo.style.display = "none";

    modeText.style.display = "block";

}, 2800);

};

}
else if (animationType === "corporate") {

    modeText.textContent = "";

    const word = "CORPORATE";

    let i = 0;

    const typing = setInterval(() => {

        modeText.textContent += word[i];

        i++;

        if (i >= word.length) {

            clearInterval(typing);

        }

    }, 120);

    modeText.classList.add("corporate-intro");

}
else if (animationType === "creator") {

    modeText.style.display = "none";

    creatorLetters.style.display = "flex";

    const letters = creatorLetters.querySelectorAll("span");
    letters.forEach(letter => {

    letter.style.opacity = "1";

});
setTimeout(() => {

    letters[0].style.left = "32%";
    letters[0].style.top = "49%";

    letters[1].style.left = "38%";
    letters[1].style.top = "49%";

    letters[2].style.left = "44%";
    letters[2].style.top = "49%";

    letters[3].style.left = "50%";
    letters[3].style.top = "49%";

    letters[4].style.left = "56%";
    letters[4].style.top = "49%";

    letters[5].style.left = "62%";
    letters[5].style.top = "49%";

    letters[6].style.left = "68%";
    letters[6].style.top = "49%";

}, 300);
}

else if (animationType === "luxury") {

    modeText.textContent = "LUXURY";

    modeText.classList.add("luxury-intro");

}


else {

    modeText.classList.add(
        "gaming-intro"
    );

}

setTimeout(() => {


document.body.className = bodyClass;


}, 1200);


if (animationType !== "hexavora") {

setTimeout(() => {

    overlay.classList.remove("active");

    creatorLetters.style.display = "none";

    modeText.style.display = "block";

    const letters =
    creatorLetters.querySelectorAll("span");

    letters[0].style.top = "25%";
    letters[0].style.left = "20%";

    letters[1].style.top = "20%";
    letters[1].style.left = "80%";

    letters[2].style.top = "40%";
    letters[2].style.left = "30%";

    letters[3].style.top = "75%";
    letters[3].style.left = "20%";

    letters[4].style.top = "30%";
    letters[4].style.left = "70%";

    letters[5].style.top = "80%";
    letters[5].style.left = "75%";

    letters[6].style.top = "70%";
    letters[6].style.left = "90%";

     }, 1800);
}

}

document.addEventListener("keydown", (event) => {


typedKeys += event.key.toLowerCase();

if (typedKeys.length > 30) {
    typedKeys = typedKeys.slice(-30);
}

if (typedKeys.includes("gaming")) {

    activateMode(
    "Gaming",
    "gaming-mode",
    "gaming"
     );

    document.querySelector(".hero-content h1").innerHTML =
    "LEVEL UP<br>YOUR<br>EXPERIENCE";

    typedKeys = "";
}

if (typedKeys.includes("corporate")) {

    activateMode(
    "Corporate",
    "corporate-mode",
    "corporate"
     );

    document.querySelector(".hero-content h1").innerHTML =
    "BUILDING<br>DIGITAL<br>BRANDS";

    typedKeys = "";
}

if (typedKeys.includes("luxury")) {

    activateMode(
    "Luxury",
    "luxury-mode",
    "luxury"
     );

    document.querySelector(".hero-content h1").innerHTML =
    "PREMIUM<br>DIGITAL<br>EXPERIENCES";

    typedKeys = "";
}

if (typedKeys.includes("creator")) {

    activateMode(
    "Creator",
    "creator-mode",
    "creator"
     );

    document.querySelector(".hero-content h1").innerHTML =
    "CREATE.<br>INSPIRE.<br>CONNECT.";

    typedKeys = "";
}

if (typedKeys.includes("hexavora")) {

    activateMode(
    "Hexavora",
    "hexavora-mode",
    "hexavora"
     );

    document.querySelector(".hero-content h1").innerHTML =
    "WE BUILD<br>THE<br>FUTURE";

    typedKeys = "";
}


});
