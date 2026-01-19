let panier = JSON.parse(localStorage.getItem("panier")) || [];

const compteurPanier = document.getElementById("nb-panier");
const boutonsAjouter = document.querySelectorAll(".btn-ajouter");

function sauvegarderPanier() {
  localStorage.setItem("panier", JSON.stringify(panier));
}

function updateCompteur() {
  if (compteurPanier) {
    const total = panier.reduce((acc, produit) => acc + produit.quantite, 0);
    compteurPanier.textContent = total;
  }
}

function ajouterPanier(nom, prix, image) {
  const produitExistant = panier.find(p => p.nom === nom);

  if (produitExistant) {
    produitExistant.quantite++;
  } else {
    panier.push({
      nom: nom,
      prix: prix,
      image: image,
      quantite: 1
    });
  }

  sauvegarderPanier();
  updateCompteur();
}

boutonsAjouter.forEach(bouton => {
  bouton.addEventListener("click", () => {
    const carte = bouton.closest(".carte");

    ajouterPanier(
      carte.dataset.nom,
      Number(carte.dataset.prix),
      carte.dataset.image
    );
  });
});


updateCompteur();
