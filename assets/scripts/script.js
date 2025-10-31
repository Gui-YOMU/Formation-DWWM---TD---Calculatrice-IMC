let heightInput = document.querySelector("#height")
let weightInput = document.querySelector("#weight")
let resultContainer = document.querySelector("#result")
let commentContainer = document.querySelector("#comment")
let adviceContainer = document.querySelector("#advice")
let blueFace = document.querySelector("#blueFace")
let greenFace = document.querySelector("#greenFace")
let yellowFace = document.querySelector("#yellowFace")
let orangeFace = document.querySelector("#orangeFace")
let redFace = document.querySelector("#redFace")
let allFaces = [blueFace, greenFace, yellowFace, orangeFace, redFace]

function calculIMC() {
    if (parseFloat(weightInput.value) <= 0 || parseFloat(weightInput.value) > 300 || parseFloat(heightInput.value) < 40 || parseFloat(heightInput.value) > 300) {
        for (let i = 0; i < allFaces.length; i++) {
            allFaces[i].style.display = "none"
        }
        resultContainer.textContent = "Vous avez entré des données invalides."
        commentContainer.className = "neutral"
        commentContainer.textContent = ""
        adviceContainer.textContent = ""
    } else if (weightInput.value.length == 0 || heightInput.value.length == 0) {
        for (let i = 0; i < allFaces.length; i++) {
            allFaces[i].style.display = "none"
        }
        resultContainer.textContent = "Merci d'entrer des valeurs dans les deux champs."
        commentContainer.className = "neutral"
        commentContainer.textContent = ""
        adviceContainer.textContent = ""
    } else {
        let imc = ((parseFloat(weightInput.value)) / ((parseFloat(heightInput.value)) / 100) ** (2)).toFixed(2)
        resultContainer.textContent = `Votre IMC calculé est de ${imc}.`
        if (imc < 18.5) {
            commentContainer.className = "blue"
            commentContainer.textContent = "Vous êtes en situation de maigreur."
            adviceContainer.textContent = "Pensez à demander l'avis de votre médecin généraliste."
            for (let i = 0; i < allFaces.length; i++) {
                allFaces[i].style.display = "none"
            }
            blueFace.style.display = "flex"
        } else if (imc < 25 && imc >= 18.5) {
            commentContainer.className = "green"
            commentContainer.textContent = "Votre physiologie est normale."
            adviceContainer.textContent = "Continuez comme ça, c'est parfait."
            for (let i = 0; i < allFaces.length; i++) {
                allFaces[i].style.display = "none"
            }
            greenFace.style.display = "flex"
        } else if (imc < 30 && imc >= 25) {
            commentContainer.className = "yellow"
            commentContainer.textContent = "Vous êtes en situation de surpoids."
            adviceContainer.textContent = "Il peut être utile de prendre conseil auprès d'un(e) diététicien(ne)."
            for (let i = 0; i < allFaces.length; i++) {
                allFaces[i].style.display = "none"
            }
            yellowFace.style.display = "flex"
        } else if (imc < 40 && imc >= 30) {
            commentContainer.className = "orange"
            commentContainer.textContent = "Vous êtes en situation d'obésité modérée."
            adviceContainer.textContent = "Il est important de consulter rapidement votre médecin généraliste."
            for (let i = 0; i < allFaces.length; i++) {
                allFaces[i].style.display = "none"
            }
            orangeFace.style.display = "flex"
        } else if (imc >= 40) {
            commentContainer.className = "red"
            commentContainer.textContent = "Vous êtes en situation d'obésité sévère."
            adviceContainer.textContent = "Il est urgent de consulter votre médecin généraliste."
            for (let i = 0; i < allFaces.length; i++) {
                allFaces[i].style.display = "none"
            }
            redFace.style.display = "flex"
        }
    }
}