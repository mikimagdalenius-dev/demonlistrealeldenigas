"use client";

// Cambia entre el diseño "catálogo negro" y el clásico tipo Pointercrate.
// El tema vive en <html data-theme> (lo pone el script de layout.tsx antes de pintar)
// y se guarda en localStorage, así las páginas siguen siendo estáticas (ISR).
export function ThemeToggle({ className }: { className?: string }) {
  function toggle() {
    const next = document.documentElement.dataset.theme === "pc" ? "cat" : "pc";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* modo privado: solo dura la visita */ }
  }

  return (
    <button type="button" onClick={toggle} className={className} title="Switch design">
      <span aria-hidden="true">◐</span>{" "}
      <span className="only-cat">Classic style</span>
      <span className="only-pc">New style</span>
    </button>
  );
}

// Se ejecuta en <head> antes del primer pintado para que no parpadee el otro diseño.
export const themeScript = `try{if(localStorage.getItem("theme")==="pc")document.documentElement.dataset.theme="pc"}catch(e){}`;
