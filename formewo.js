// DRAGGING
const catCompanion = document.getElementById("mewow");
let isDragging = false, offsetX = 0, offsetY = 0;

catCompanion.addEventListener("mousedown", startDrag);
catCompanion.addEventListener("touchstart", startDrag);

function startDrag(e) {
    isDragging = true;

    const rect = catCompanion.getBoundingClientRect();

    if (e.type === "mousedown") {
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
        document.addEventListener("mousemove", drag);
        document.addEventListener("mouseup", stopDrag);
    } else {
        offsetX = e.touches[0].clientX - rect.left;
        offsetY = e.touches[0].clientY - rect.top;
        document.addEventListener("touchmove", drag);
        document.addEventListener("touchend", stopDrag);
    }

    catCompanion.style.transition = "none";
}

function drag(e) {
    if (!isDragging) return;

    let clientX, clientY;

    if (e.type === "mousemove") {
        clientX = e.clientX;
        clientY = e.clientY;
    } else {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
    }

    catCompanion.style.left = clientX - offsetX + "px";
    catCompanion.style.top = clientY - offsetY + "px";
}

function stopDrag() {
    isDragging = false;
    catCompanion.style.transition = "all 0.5s cubic-bezier(0.68,-0.55,0.27,1.55)";
    catCompanion.style.animation = "";

    document.removeEventListener("mousemove", drag);
    document.removeEventListener("touchmove", drag);
    document.removeEventListener("mouseup", stopDrag);
    document.removeEventListener("touchend", stopDrag);
}


// MESSAGES
const catMessage = document.querySelector(".cat-message");
const messages = [
    "HELLO NIGGA! 👋",
    "PIPIII HMMMMMMMMM",
    "doing your mom...",
    "Saad OS online.",
];

let msgIndex = 0;

function rotateMessage() {
    catMessage.textContent = messages[msgIndex];
    msgIndex = (msgIndex + 1) % messages.length;
}

// Change every 8 seconds
rotateMessage(); 
setInterval(rotateMessage, 5000);
