import { createContext, useCallback, useContext, useState } from 'react';

// Avisos rápidos no canto da tela ("Adicionado a Quero ver")
const ToastContext = createContext(() => {});

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const mostrar = useCallback((texto, tipo = 'info') => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, texto, tipo }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }, []);

  return (
    <ToastContext.Provider value={mostrar}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex flex-col items-center gap-2 px-4" aria-live="polite">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`animate-[subir_.2s_ease-out] rounded-xl border-[3px] px-4 py-3 text-sm font-semibold shadow-[0_18px_36px_-16px_rgba(43,27,23,.6)] ${
              t.tipo === 'erro' ? 'border-cine-danger bg-bm-rosa-claro text-cine-danger' : 'border-cine-text bg-cine-surface text-cine-text'
            }`}
          >
            {t.texto}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
