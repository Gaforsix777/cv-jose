// ===== Tema oscuro =====
const root = document.documentElement;
const toggleBtn = document.getElementById('btnDark');
const THEME_KEY = 'cv_theme';

function applyTheme(theme){
  if(theme === 'dark'){
    root.setAttribute('data-theme','dark');
    toggleBtn.innerHTML = "<i class='bx bx-sun'></i> Modo claro";
  }else{
    root.removeAttribute('data-theme');
    toggleBtn.innerHTML = "<i class='bx bx-moon'></i> Modo oscuro";
  }
  localStorage.setItem(THEME_KEY, theme);
}
applyTheme(localStorage.getItem(THEME_KEY) || 'light');
toggleBtn.addEventListener('click', () => {
  const isDark = root.getAttribute('data-theme') === 'dark';
  applyTheme(isDark ? 'light' : 'dark');
});

// ===== Utilidades =====
document.getElementById('btnPrint').addEventListener('click', () => window.print());
document.getElementById('btnScrollTop').addEventListener('click', () => {
  window.scrollTo({top:0, behavior:'smooth'});
});
document.getElementById('year').textContent = `© ${new Date().getFullYear()} José Ramiro Laime Miranda`;

// ===== Colapsables =====
document.querySelectorAll('.collapsible').forEach(h => {
  h.addEventListener('click', () => {
    const wrap = h.closest('.card') || h.parentElement;
    wrap.classList.toggle('collapsed');
  });
});

// ===== EmailJS (opcional, si usas formulario) =====
// Reemplaza con tus claves si quieres habilitar envío real:
const SERVICE_ID = "TU_SERVICE_ID";
const TEMPLATE_ID = "TU_TEMPLATE_ID";
const PUBLIC_KEY = "TU_PUBLIC_KEY";

if (window.emailjs && PUBLIC_KEY !== "TU_PUBLIC_KEY") {
  emailjs.init(PUBLIC_KEY);
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.textContent = "Enviando...";
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form);
      statusEl.textContent = "¡Mensaje enviado! Gracias por escribir.";
      form.reset();
    } catch (err) {
      console.error(err);
      statusEl.textContent = "Error al enviar. Intenta nuevamente.";
    }
  });
}
