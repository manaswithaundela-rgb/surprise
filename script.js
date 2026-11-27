const secretPassword = "rinky2201";

let currentPhoto = 1;

const messages = [
    "Some people make life more beautiful 💜",
    "Every picture holds a special memory ✨",
    "Lucky to have you in my life rinkyyy!💟",
    "Your friendship means so much to me 💗",
    "Some bonds are truly special 🫂",
    "Thank you for all the beautiful moments!❤️‍🩹",
    "Memories that I will always cherish ❤️",
    "You make ordinary days memorable!🫠",
    "A little happiness called RINKYY 💕",
    "Distance can never change a true bond.💫",
    "So many memories, so much happiness!🫶",
    "Always be the wonderful person you are 🎀",
    "Grateful for every moment together.🥰",
    "You are one of my favourite blessings!😻",
    "More memories, more laughter, more happiness!💝",
    "Some friendships are forever 🫀",
    "Never forget how special you are RINKYLUUUU!🧿",
    "This is just a little reminder that you are loved FOREVER😘"
];

function checkPassword() {
    const entered = document.getElementById("password").value;

    if (entered === secretPassword) {
        document.getElementById("login").style.display = "none";
        document.getElementById("gallery").style.display = "block";

        document.getElementById("music").play().catch(() => {});
        showPhoto();
    } else {
        document.getElementById("error").innerText =
            "Wrong password! Try again ❤️";
    }
}

function showPhoto() {
    const photo = document.getElementById("photo");

    photo.src = `photos/photo${currentPhoto}.jpg`;
    document.getElementById("message").innerText =
        messages[currentPhoto - 1];
}

function nextPhoto() {
    currentPhoto++;

    if (currentPhoto > 18) {
        currentPhoto = 1;
    }

    showPhoto();
}