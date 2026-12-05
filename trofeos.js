const CLAVE_TROFEOS = "trofeos-juegos";
const CLAVE_METALES = "trofeos-metales";
const ORDEN_METALES = ["bronce", "plata", "oro", "arcoiris"];

function leerTrofeos() {
  try {
    const lista = JSON.parse(localStorage.getItem(CLAVE_TROFEOS));
    return Array.isArray(lista) ? lista : [];
  } catch (e) {
    return [];
  }
}

function leerMetales() {
  try {
    const metales = JSON.parse(localStorage.getItem(CLAVE_METALES));
    return metales && typeof metales === "object" && !Array.isArray(metales) ? metales : {};
  } catch (e) {
    return {};
  }
}

function darTrofeo(numero, metal) {
  const lista = leerTrofeos();
  const metales = leerMetales();
  let hayNovedad = false;

  if (!lista.includes(numero)) {
    lista.push(numero);
    hayNovedad = true;
    try {
      localStorage.setItem(CLAVE_TROFEOS, JSON.stringify(lista));
    } catch (e) {}
  }

  if (metal) {
    const actual = ORDEN_METALES.indexOf(metales[numero]);
    const nuevo = ORDEN_METALES.indexOf(metal);
    if (nuevo > actual) {
      metales[numero] = metal;
      hayNovedad = true;
      try {
        localStorage.setItem(CLAVE_METALES, JSON.stringify(metales));
      } catch (e) {}
    }
  }

  if (hayNovedad) avisoTrofeo(metal);
}

function avisoTrofeo(metal) {
  const iconos = { bronce: "🥉", plata: "🥈", oro: "🥇", arcoiris: "🌈" };
  const nombres = { arcoiris: "arcoíris" };
  const icono = iconos[metal] || "🏆";
  const texto = metal
    ? "¡Trofeo de " + (nombres[metal] || metal) + " conseguido!"
    : "¡Trofeo conseguido!";

  const aviso = document.createElement("a");
  aviso.href = "trofeos.html";
  aviso.textContent = icono + " " + texto + " Ver mis trofeos";
  aviso.style.cssText =
    "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);" +
    "background:#14213d;color:#fff;padding:12px 20px;border-radius:6px;" +
    "font:600 0.95rem 'Segoe UI',system-ui,sans-serif;text-decoration:none;" +
    "box-shadow:0 4px 16px rgba(0,0,0,0.25);z-index:1000;";
  document.body.appendChild(aviso);
  setTimeout(() => aviso.remove(), 6000);
}
