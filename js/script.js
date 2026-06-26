function sayHello() {
    alert("Приветствую тебя на моем сайте!");
}


function toggleWelcomeText() {
    let welcomeText = document.getElementById("welcomeText");

    if (welcomeText.innerHTML === "Добро пожаловать на мой сайт!") {
        welcomeText.innerHTML = "Рад тебя видеть на моем сайте!";
    } else {
        welcomeText.innerHTML = "Добро пожаловать на мой сайт!";
    }
}


let isPink = false;

function toggleBackground() {
    if (isPink === false) {
        document.body.style.backgroundColor = "lightpink";
        isPink = true;
    } else {
        document.body.style.backgroundColor = "lightblue";
        isPink = false;
    }
}





function toggleHobby() {
    let hobbyText = document.getElementById("hobbyText");

    if (hobbyText.style.display === "none") {
        hobbyText.style.display = "block";
    } else {
        hobbyText.style.display = "none";
    }
}