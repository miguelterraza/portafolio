function mostrarJuego() {
  const seccionJuego = document.getElementById("juego");
  seccionJuego.style.display = "block";
  window.scrollTo({
    top: seccionJuego.offsetTop,
    behavior: "smooth"
  });
}
