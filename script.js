console.log("Página cargada correctamente");
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Gracias por contactarnos. Te responderemos pronto.");
      form.reset();
    });
  }
});