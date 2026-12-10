(() => {
  const DEMO_USER = {
    correo: "admin@stockly.com",
    password: "1234",
    nombre: "María García",
    rol: "Administradora"
  };

  const form = document.getElementById("form-login");
  const correoInput = document.getElementById("correo");
  const passwordInput = document.getElementById("password");
  const errorBox = document.getElementById("login-error");
  const toggleBtn = document.getElementById("btn-toggle-pw");
  const ayudaLink = document.getElementById("link-ayuda");

  function mostrarError(mensaje) {
    errorBox.textContent = mensaje;
    errorBox.hidden = false;
  }

  function ocultarError() {
    errorBox.textContent = "";
    errorBox.hidden = true;
  }

  toggleBtn.addEventListener("click", () => {
    const esPassword = passwordInput.type === "password";
    passwordInput.type = esPassword ? "text" : "password";
    toggleBtn.textContent = esPassword ? "Ocultar" : "Ver";
  });

  ayudaLink.addEventListener("click", (e) => {
    e.preventDefault();
    mostrarError(`Usa las credenciales de demostración: ${DEMO_USER.correo} / ${DEMO_USER.password}`);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    ocultarError();

    const correo = correoInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    if (!correo || !password) {
      mostrarError("Completa tu correo electrónico y contraseña.");
      return;
    }

    if (correo !== DEMO_USER.correo || password !== DEMO_USER.password) {
      mostrarError("Correo o contraseña incorrectos. Verifica tus datos.");
      return;
    }

    const sesion = {
      nombre: DEMO_USER.nombre,
      rol: DEMO_USER.rol,
      correo: DEMO_USER.correo,
      fechaIngreso: new Date().toISOString()
    };

    sessionStorage.setItem("stockly_sesion", JSON.stringify(sesion));
    window.location.href = "index.html";
  });
})();