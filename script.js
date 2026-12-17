// 1. MENÚ DESPLEGABLE EN CELULAR
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // Cerrar el menú automáticamente al tocar un enlace dentro de él
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}

// 2. ELEGIR PAQUETE DESDE LAS TARJETAS
const selectButtons = document.querySelectorAll(".select-pkg-btn");
const pkgSelect = document.getElementById("pkgSelect");
const bookingSection = document.getElementById("ubicacion");

selectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedPackage = button.getAttribute("data-pkg");

    if (pkgSelect && selectedPackage) {
      pkgSelect.value = selectedPackage;
    }

    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// 3. ARMAR MENSAJE DE RESERVA PARA WHATSAPP
const bookingForm = document.getElementById("bookingForm");

// Cambia este número por el WhatsApp del negocio (con código de país, sin + ni espacios; ej. Perú = 51999999999)
const WHATSAPP_NUMBER = "51900000000";

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault(); // Evita que la página se recargue sola al enviar

    const pkg = document.getElementById("pkgSelect")?.value || "";
    const name = document.getElementById("playerName")?.value.trim() || "";
    const players = document.getElementById("playerCount")?.value || "";
    const date = document.getElementById("visitDate")?.value || "";

    const message =
      `Hola Bunker Zero, quiero consultar una reserva:\n` +
      `• Paquete: ${pkg}\n` +
      `• Nombre/Escuadrón: ${name}\n` +
      `• Jugadores: ${players}\n` +
      `• Fecha tentativa: ${date}`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}
