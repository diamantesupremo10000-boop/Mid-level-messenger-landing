// Menú hamburguesa
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});

// Formulario con mensaje simulado
const contactForm = document.getElementById("contactForm");
const formResponse = document.getElementById("formResponse");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  formResponse.textContent = `¡Gracias, ${name}! Hemos recibido tu mensaje.`;
  contactForm.reset();
});