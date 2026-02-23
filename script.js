const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const devisButton = document.getElementById("devis-btn");
const nameInput = document.getElementById("name");

if (devisButton && nameInput) {
  devisButton.addEventListener("click", () => {
    setTimeout(() => {
      nameInput.focus();
    }, 250);
  });
}

const quoteForm = document.getElementById("quote-form");
const feedback = document.getElementById("form-feedback");

if (quoteForm instanceof HTMLFormElement && feedback) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(quoteForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = encodeURIComponent("Demande de devis - Pack&Go");
    const body = encodeURIComponent(
      `Nom: ${name}\nEmail: ${email}\n\nBesoin:\n${message}`,
    );

    feedback.textContent =
      "Merci ! Votre demande est prête. Votre messagerie va s’ouvrir pour finaliser l’envoi.";

    window.location.href = `mailto:contact@packandgo.fr?subject=${subject}&body=${body}`;
    quoteForm.reset();
  });
}


const brandLogo = document.getElementById("brand-logo");
const logoFallback = document.getElementById("logo-fallback");

if (brandLogo instanceof HTMLImageElement && logoFallback) {
  brandLogo.addEventListener("error", () => {
    brandLogo.style.display = "none";
    logoFallback.style.display = "inline";
  });
}
