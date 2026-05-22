// Accordéon FAQ
document.addEventListener('DOMContentLoaded', function() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (faqItems.length) {
    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        // Ferme tous les autres (optionnel)
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) item.classList.add('active');
      });
    });
    // Ouvrir le premier par défaut
    faqItems[0].classList.add('active');
  }

  // Gestion du toast
  const toast = document.getElementById('toast');
  function showMessage(msg, isError = false) {
    toast.textContent = msg;
    toast.style.backgroundColor = isError ? '#b91c1c' : '#0f172a';
    toast.style.display = 'block';
    setTimeout(() => {
      toast.style.display = 'none';
    }, 4500);
  }

  // Gestion formulaire test gratuit
  const form = document.getElementById('testForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const prenom = document.getElementById('parentPrenom').value.trim();
      const nom = document.getElementById('parentNom').value.trim();
      const email = document.getElementById('parentEmail').value.trim();
      const tel = document.getElementById('parentTel').value.trim();
      const terms = document.getElementById('termsAccepted').checked;

      if (!prenom || !nom || !email || !tel) {
        showMessage("❌ Veuillez remplir tous les champs obligatoires (prénom, nom, email, téléphone).", true);
        return;
      }
      const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showMessage("📧 Adresse email invalide.", true);
        return;
      }
      if (!terms) {
        showMessage("⚠️ Vous devez accepter les Termes d’utilisation.", true);
        return;
      }

      // Simulation d'envoi (pas de backend réel)
      console.log("Demande test gratuit :", { prenom, nom, email, tel, fidelite: document.getElementById('nomFidelite').value });
      showMessage("✅ Demande envoyée ! Un conseiller Yool vous contactera sous 24h avec les détails du test gratuit.", false);
      form.reset();
      
      // Désactiver temporairement le bouton
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      setTimeout(() => { btn.disabled = false; }, 2500);
    });
  }
});