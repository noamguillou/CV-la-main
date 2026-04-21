let changeColor = (event) => {
    event.currentTarget.style.backgroundColor = "#" + Math.floor(Math.random()*0xFFFFFF).toString(16)
}

chapitre = document.querySelectorAll(".section")
for (let chap of chapitre) {
    chap.addEventListener("click", changeColor)
}