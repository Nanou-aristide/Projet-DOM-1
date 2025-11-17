
// Fonction pour recalculer le total général
function miseAjourTotal() {
  let total = 0;
  const cards = document.querySelectorAll(".product-card");

  cards.forEach(card => {
    const unitPrice = Number(card.querySelector(".unit-price").innerText.replace("$", "").trim());
    const quantity = Number(card.querySelector(".quantity").innerText);
    total += unitPrice * quantity;
  });

  document.querySelector(".total").innerText = total + " $";
}

// Sélection de tous les éléments nécessaires
const plusButtons = document.querySelectorAll(".fa-plus-circle");
const minusButtons = document.querySelectorAll(".fa-minus-circle");
const deleteButtons = document.querySelectorAll(".fa-trash-alt");
const heartButtons = document.querySelectorAll(".fa-heart");

// INCRÉMENTATION DES QUANTITÉS (+)
plusButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.parentElement.querySelector(".quantity");
    quantitySpan.innerText = Number(quantitySpan.innerText) + 1;
   miseAjourTotal();
  });
});

// DÉCRÉMENTATION DES QUANTITÉS (−)
minusButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.parentElement.querySelector(".quantity");
    if (Number(quantitySpan.innerText) > 0) {
      quantitySpan.innerText = Number(quantitySpan.innerText) - 1;
      miseAjourTotal();
    }
  });
});

// SUPPRESSION D’UN ARTICLE (icône poubelle)
deleteButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const productCard = btn.closest(".product-card");
    if (productCard) {
      productCard.remove();
      miseAjourTotal();
    }
  });
});

// BOUTON LIKE (cœur)
heartButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
    btn.style.color = btn.classList.contains("liked") ? "red" : "black";
  });
});
