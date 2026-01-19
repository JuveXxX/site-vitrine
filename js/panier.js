const listePanier = document.getElementById("liste-panier");
const panierVide = document.getElementById("panier-vide");
const totalElem = document.getElementById("total");
const btnPayer = document.getElementById("btn-payer");

let panier = JSON.parse(localStorage.getItem("panier")) || [];

function sauvegarderPanier() {
  localStorage.setItem("panier", JSON.stringify(panier));
}

function afficherPanier() {
  listePanier.innerHTML = "";
  let total = 0;

  if (panier.length === 0) {
    panierVide.style.display = "block";
    totalElem.textContent = "0 €";
    return;
  }

  panierVide.style.display = "none";

  panier.forEach((produit, index) => {
    total += produit.prix * produit.quantite;

    const div = document.createElement("div");
    div.className = "panier-produit";

    div.innerHTML = `
      <img src="${produit.image}" alt="${produit.nom}" class="panier-image">

      <div class="panier-infos">
        <h3>${produit.nom}</h3>
        <p>Prix : ${produit.prix} €</p>
        <p>Quantité : ${produit.quantite}</p>

        <div class="panier-actions">
          <button class="btn-moins" data-index="${index}">➖</button>
          <button class="btn-plus" data-index="${index}">➕</button>
          <button class="btn-supprimer" data-index="${index}">❌</button>
        </div>
      </div>
    `;


    listePanier.appendChild(div);
  });

  totalElem.textContent = total + " €";
}

listePanier.addEventListener("click", (e) => {
  const index = e.target.dataset.index;
  if (index === undefined) return;

  if (e.target.classList.contains("btn-plus")) {
    panier[index].quantite++;
  }

  if (e.target.classList.contains("btn-moins")) {
    panier[index].quantite--;
    if (panier[index].quantite <= 0) {
      panier.splice(index, 1);
    }
  }

  if (e.target.classList.contains("btn-supprimer")) {
    panier.splice(index, 1);
  }

  sauvegarderPanier();
  afficherPanier();
});

btnPayer.addEventListener("click", () => {
  if (panier.length === 0) {
    alert("Votre panier est vide");
    return;
  }

  panier = [];
  sauvegarderPanier();
  afficherPanier();
});

afficherPanier();
