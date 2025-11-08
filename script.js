const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");
const modoToggle = document.getElementById("modo-toggle");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Alternar modo claro/escuro
modoToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");

  // muda o ícone do botão
  if (document.body.classList.contains("light")) {
    modoToggle.textContent = "☀️";
  } else {
    modoToggle.textContent = "🌙";
  }
});

const form = document.querySelector(".form-contato");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Mensagem enviada com sucesso! Entraremos em contato em breve. 😊");
  form.reset();
});
