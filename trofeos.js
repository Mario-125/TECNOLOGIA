const CLAVE_TROFEOS = "trofeos-juegos";

function leerTrofeos() {
  try {
    const lista = JSON.parse(localStorage.getItem(CLAVE_TROFEOS));
    return Array.isArray(lista) ? lista : [];
  } catch (e) {
    return [];
  }
}

function darTrofeo(numero) {
  const lista = leerTrofeos();
  if (lista.includes(numero)) return;
  lista.push(numero);
  try {
    localStorage.setItem(CLAVE_TROFEOS, JSON.stringify(lista));
  } catch (e) {}
  avisoTrofeo();
}

function avisoTrofeo() {
  const aviso = document.createElement("a");
  aviso.href = "trofeos.html";
  aviso.textContent = "🏆 ¡Trofeo conseguido! Ver mis trofeos";
  aviso.style.cssText =
    "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);" +
    "background:#14213d;color:#fff;padding:12px 20px;border-radius:6px;" +
    "font:600 0.95rem 'Segoe UI',system-ui,sans-serif;text-decoration:none;" +
    "box-shadow:0 4px 16px rgba(0,0,0,0.25);z-index:1000;";
  document.body.appendChild(aviso);
  setTimeout(() => aviso.remove(), 6000);
}
