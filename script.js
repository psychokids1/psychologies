function ouvrirModule(carte) {
    var toutes = document.querySelectorAll(".module-carte");
    toutes.forEach(function(c) {
        if (c !== carte && c.classList.contains("active")) {
            c.classList.remove("active");
            c.querySelector(".module-btn").textContent = "Découvrir";
        }
    });
    carte.classList.toggle("active");
    var btn = carte.querySelector(".module-btn");
    if (carte.classList.contains("active")) {
        btn.textContent = "Fermer";
    } else {
        btn.textContent = "Découvrir";
    }
}

function ouvrirFaq(item) {
    var toutes = document.querySelectorAll(".faq-item");
    toutes.forEach(function(i) {
        if (i !== item && i.classList.contains("active")) {
            i.classList.remove("active");
        }
    });
    item.classList.toggle("active");
}

function envoyerMessage() {
    var nom = document.getElementById("nom").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;
    var confirmation = document.getElementById("confirmation");

    if (nom === "" || email === "" || message === "") {
        confirmation.textContent = "Merci de remplir tous les champs obligatoires.";
        confirmation.style.color = "#D97B4F";
    } else {
        confirmation.textContent = "✓ Votre message a bien été envoyé. Nous vous répondrons sous 48h.";
        confirmation.style.color = "#2C3E2D";
        document.getElementById("nom").value = "";
        document.getElementById("email").value = "";
        document.getElementById("sujet").value = "";
        document.getElementById("message").value = "";
    }
}