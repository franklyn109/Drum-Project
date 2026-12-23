let drum = document.querySelectorAll(".drums button");

document.addEventListener("keydown", function(event) {
    makeSound(event.key);
    animate(event.key);
})

for (let i = 0; i < drum.length; i++) {
    drum[i].addEventListener("click", function() {
        let buttonKey = this.id;
        makeSound(buttonKey);
        animate(buttonKey);
    });
}

function makeSound(key) {
    switch (key) {
        case "c":
            let bass1 = new Audio("sounds/crash.mp3");
            bass1.play();
            break;

        case "k":
            let bass2 = new Audio("sounds/kick-bass.mp3");
            bass2.play();
            break;

        case "s":
            let bass3 = new Audio("sounds/snare.mp3");
            bass3.play();
            break;

        case "a":
            let bass4 = new Audio("sounds/tom-1.mp3");
            bass4.play();
            break;

        case "z":
            let bass5 = new Audio("sounds/tom-2.mp3");
            bass5.play();
            break;

        case "d":
            let bass6 = new Audio("sounds/tom-3.mp3");
            bass6.play();
            break;

        case "w":
            let bass7 = new Audio("sounds/tom-4.mp3");
            bass7.play();
            break;
    }
}

function animate(currentkey) {
    let activekey = document.getElementById(currentkey);
    activekey.classList.add("animation");

    setTimeout(function () {
        activekey.classList.remove("animation");
    }, 100);
}