document.addEventListener('DOMContentLoaded', () => {
  // --- AÑO AUTOMÁTICO EN FOOTER ---
  document.getElementById('currentYear').textContent = new Date().getFullYear();

  // --- INTERACCIÓN 1: NAVBAR SCROLL (DOMContentLoaded + addEventListener + classList) ---
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- INTERACCIÓN 2: MENÚ HAMBURGUESA ---
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  // Cerrar menú al hacer click en una opción
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });

  // --- VALIDACIÓN DE FORMULARIO ---
  const form = document.getElementById('contactForm');
  const nombreInput = document.getElementById('nombre');
  const emailInput = document.getElementById('email');
  const mensajeInput = document.getElementById('mensaje');

  const errorNombre = document.getElementById('errorNombre');
  const errorEmail = document.getElementById('errorEmail');
  const errorMensaje = document.getElementById('errorMensaje');
  const successMsg = document.getElementById('successMsg');

  // Función para mostrar error
  const showError = (element, messageSpan, message) => {
    messageSpan.textContent = message;
    messageSpan.style.display = 'block';
    element.style.borderColor = '#f87171';
  };

  // Función para limpiar error
  const clearError = (element, messageSpan) => {
    messageSpan.textContent = '';
    messageSpan.style.display = 'none';
    element.style.borderColor = '#334155';
  };

  // Limpiar errores en tiempo real
  nombreInput.addEventListener('input', () => clearError(nombreInput, errorNombre));
  emailInput.addEventListener('input', () => clearError(emailInput, errorEmail));
  mensajeInput.addEventListener('input', () => clearError(mensajeInput, errorMensaje));

  // Expresión regular para validar Email
  const isValidEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  // Evento Submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Validar Nombre
    if (nombreInput.value.trim() === '') {
      showError(nombreInput, errorNombre, 'El nombre es obligatorio.');
      isValid = false;
    }

    // Validar Email con Regex
    if (emailInput.value.trim() === '') {
      showError(emailInput, errorEmail, 'El correo electrónico es obligatorio.');
      isValid = false;
    } else if (!isValidEmail(emailInput.value.trim())) {
      showError(emailInput, errorEmail, 'Ingresa un correo electrónico válido (ej. usuario@dominio.com).');
      isValid = false;
    }

    // Validar Mensaje
    if (mensajeInput.value.trim() === '') {
      showError(mensajeInput, errorMensaje, 'Por favor cuéntanos tus objetivos para asesorarte.');
      isValid = false;
    }

    // Si todo es válido
    if (isValid) {
      successMsg.style.display = 'block';
      form.reset();

      // Ocultar mensaje de éxito tras 5 segundos
      setTimeout(() => {
        successMsg.style.display = 'none';
      }, 5000);
    }
  });
});