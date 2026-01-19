

// Étapes du formulaire
const steps = document.querySelectorAll(".step");
let currentStep = 0;

function showStep(index) {
  steps.forEach(step => step.classList.remove("active"));
  steps[index].classList.add("active");
}

// Initialisation
showStep(currentStep);

// Boutons "Continuer"
document.querySelectorAll(".next").forEach(btn => {
  btn.addEventListener("click", () => {
    // Vérification simple mot de passe à l’étape 2
    if (currentStep === 1) {
      const password = document.getElementById("password").value;
      const confirm = document.getElementById("confirm-password").value;
      if (password !== confirm) {
        alert("Les mots de passe ne correspondent pas !");
        return;
      }
    }

    // Passer à l’étape suivante
    if (currentStep < steps.length - 1) {
      currentStep++;
      showStep(currentStep);
    }
  });
});

// Vérification mot de passe en live
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm-password");
const feedback = document.getElementById("password-feedback");

function checkPassword() {
  if (!passwordInput.value || !confirmInput.value) {
    feedback.textContent = "";
    return;
  }
  if (passwordInput.value === confirmInput.value) {
    feedback.textContent = "✔ Mots de passe identiques";
    feedback.style.color = "green";
  } else {
    feedback.textContent = "✖ Mots de passe différents";
    feedback.style.color = "red";
  }
}

passwordInput.addEventListener("input", checkPassword);
confirmInput.addEventListener("input", checkPassword);

// Formulaire final
const form = document.getElementById("register-form");
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const cgu = document.getElementById("cgu");
  if (!cgu.checked) {
    alert("Vous devez accepter les CGU pour continuer !");
    return;
  }

  alert("Inscription réussie (simulation) !");
  form.reset();
  currentStep = 0;
  showStep(currentStep);
});
