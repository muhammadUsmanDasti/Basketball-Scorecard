let homePoint = 0;
let guestPoint = 0;
let guestEl = document.getElementById("guest-btn");
let homeEl = document.getElementById("home-btn");
function addOneToGuest() {
    guestPoint++;
    guestEl.textContent = guestPoint;
}
function addTwoToGuest() {
    guestPoint += 2;
    guestEl.textContent = guestPoint;
}
function addThreeToGuest() {
    guestPoint += 3;
    guestEl.textContent = guestPoint;
}

function addOneToHome() {
    homePoint++;
    homeEl.textContent = homePoint;
}
function addTwoToHome() {
    homePoint += 2;
    homeEl.textContent = homePoint;
}
function addThreeToHome() {
    homePoint += 3;
    homeEl.textContent = homePoint;
}


let homeCount = document.getElementById("home-count");
let guestCount = document.getElementById("guest-count");
function save() {
    homeCount.textContent += (homePoint + " - ");
    homePoint = 0;
    homeEl.textContent = homePoint;

    guestCount.textContent += (guestPoint + " - ");
    guestPoint = 0;
    guestEl.textContent = guestPoint;
}