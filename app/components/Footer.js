export default function Footer() {
  return (
    <footer className="bg-green-800 text-white pt-8 pb-4 px-4 mt-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between gap-6 items-center md:items-start">
        {/* Logo și date firmă */}
        <div className="flex flex-col items-center md:items-start mb-4 md:mb-0 w-full md:w-1/3">
          <img src="/logo-casa-green.png" alt="Casa Green Logo" className="w-28 mb-2" />
          <span className="font-bold text-lg tracking-wide">Casa Green</span>
          <span className="text-sm">Constructora e Inmobiliaria</span>
          <span className="text-xs mt-2 text-green-100">Dirección: Jirón Pampa de Camarones 156, Pichanaki</span>
          <span className="text-xs text-green-100">RUC: 20608518713</span>
          <span className="text-xs text-green-100">Teléfono: +51 964 502 994</span>
          <span className="text-xs text-green-100">Email: informes@casagreen.com</span>
        </div>

        {/* Linkuri utile */}
        <div className="flex flex-col items-center mb-4 md:mb-0 w-full md:w-1/3">
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 text-sm font-semibold">
            <a href="/condiciones" className="hover:text-green-300 transition">Condiciones de uso</a>
            <a href="/cookies" className="hover:text-green-300 transition">Políticas de cookies</a>
            <a href="/legal" className="hover:text-green-300 transition">Información legal</a>
            <a href="/privacidad" className="hover:text-green-300 transition">Políticas de privacidad</a>
            <a href="/libro-reclamaciones" className="hover:text-green-300 transition">Libro de reclamaciones</a>
          </div>
        </div>

        {/* Social media */}
        <div className="flex flex-col items-center w-full md:w-1/3">
          <div className="flex gap-4 mb-2">
            <a href="https://facebook.com/casagreeninmobiliaria" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="28" height="28" fill="currentColor" className="text-white hover:text-green-300 transition" viewBox="0 0 24 24">
                <path d="M22.676 0H1.325C.593 0 0 .593 0 1.326v21.348C0 23.406.593 24 1.325 24h11.497v-9.294H9.691v-3.622h3.131V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.314h3.587l-.467 3.622h-3.12V24h6.116C23.406 24 24 23.406 24 22.674V1.326C24 .593 23.406 0 22.676 0"/>
              </svg>
            </a>
            <a href="https://instagram.com/casagreeninmobiliaria" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg width="28" height="28" fill="currentColor" className="text-white hover:text-green-300 transition" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.206.056 1.977.24 2.436.413.591.217 1.016.477 1.463.924.447.447.707.872.924 1.463.173.459.357 1.23.413 2.436.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.056 1.206-.24 1.977-.413 2.436-.217.591-.477 1.016-.924 1.463-.447.447-.872.707-1.463.924-.459.173-1.23.357-2.436.413-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.206-.056-1.977-.24-2.436-.413a3.516 3.516 0 0 1-1.463-.924 3.511 3.511 0 0 1-.924-1.463c-.173-.459-.357-1.23-.413-2.436C2.175 15.747 2.163 15.367 2.163 12s.012-3.584.07-4.85c.056-1.206.24-1.977.413-2.436a3.511 3.511 0 0 1 .924-1.463 3.512 3.512 0 0 1 1.463-.924c.459-.173 1.23-.357 2.436-.413C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.736 0 8.332.013 7.053.072 5.777.132 4.924.313 4.116.627a5.675 5.675 0 0 0-2.09 1.36A5.671 5.671 0 0 0 .627 4.116C.313 4.924.132 5.777.072 7.053.013 8.332 0 8.736 0 12c0 3.264.013 3.668.072 4.947.06 1.276.241 2.129.555 2.937.33.828.8 1.488 1.36 2.09.602.56 1.262 1.03 2.09 1.36.808.314 1.661.495 2.937.555C8.332 23.987 8.736 24 12 24c3.264 0 3.668-.013 4.947-.072 1.276-.06 2.129-.241 2.937-.555a5.675 5.675 0 0 0 2.09-1.36 5.673 5.673 0 0 0 1.36-2.09c.314-.808.495-1.661.555-2.937.059-1.279.072-1.683.072-4.947s-.013-3.668-.072-4.947c-.06-1.276-.241-2.129-.555-2.937a5.671 5.671 0 0 0-1.36-2.09A5.671 5.671 0 0 0 19.884.627C19.076.313 18.223.132 16.947.072 15.668.013 15.264 0 12 0zm0 5.838A6.162 6.162 0 1 0 18.163 12 6.169 6.169 0 0 0 12 5.838zm0 10.162A4 4 0 1 1 16 12a4.006 4.006 0 0 1-4 4zm6.406-11.845a1.44 1.44 0 1 0 1.44 1.44 1.439 1.439 0 0 0-1.44-1.44z"/>
              </svg>
            </a>
            <a href="https://www.youtube.com/@casagreeninmobiliaria" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <svg width="28" height="28" fill="currentColor" className="text-white hover:text-green-300 transition" viewBox="0 0 24 24">
                <path d="M23.498 6.186a2.993 2.993 0 0 0-2.112-2.112C19.353 3.5 12 3.5 12 3.5s-7.353 0-9.386.574a2.993 2.993 0 0 0-2.112 2.112C0 8.22 0 12 0 12s0 3.78.502 5.814a2.993 2.993 0 0 0 2.112 2.112C4.647 20.5 12 20.5 12 20.5s7.353 0 9.386-.574a2.993 2.993 0 0 0 2.112-2.112C24 15.78 24 12 24 12s0-3.78-.502-5.814zm-13.386 9.567V7.247l6.545 4.253-6.545 4.253z"/>
              </svg>
            </a>
            <a href="https://www.tiktok.com/@casagreeninmobiliaria" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
              <svg width="28" height="28" fill="currentColor" className="text-white hover:text-green-300 transition" viewBox="0 0 24 24">
                <path d="M17.25 2.003a1.58 1.58 0 0 1 1.58 1.579v2.293a4.207 4.207 0 0 0 2.41.722h.376A1.58 1.58 0 0 1 23.195 8.18a9.546 9.546 0 0 1-2.366-.307v7.447c0 4.338-3.571 7.868-7.968 7.868s-7.968-3.53-7.968-7.868c0-3.314 2.016-6.151 5.008-7.395v2.34A5.495 5.495 0 1 0 12 21.484a5.5 5.5 0 0 0 5.5-5.5V2.003h-.25z"/>
              </svg>
            </a>
          </div>
          <span className="text-xs text-green-200">© {new Date().getFullYear()} Casa Green. Todos los derechos reservados.</span>
        </div>
      </div>
    </footer>
  );
}
