import React, { useState } from 'react';
import { Download, Share, PlusSquare, MoreVertical, X, Smartphone } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'banner';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'header' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      {variant === 'header' ? (
        <button
          onClick={handleClick}
          className="min-h-[40px] px-3 py-2 rounded-xl bg-blue-600 text-white text-xs sm:text-sm font-bold hover:bg-blue-700 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm"
          title="Instalar no celular"
          aria-label="Instalar aplicativo no celular"
        >
          <Download size={16} />
          <span className="hidden sm:inline">Instalar app</span>
        </button>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src="/pwa-192x192.png"
              alt="Ícone do EstudoFácil"
              className="w-12 h-12 rounded-xl shrink-0 object-cover"
            />
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                Instale o EstudoFácil no celular
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Acesso rápido pela tela inicial e estudo mesmo offline.
              </p>
            </div>
          </div>
          <button
            onClick={handleClick}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <Download size={18} />
            Instalar no celular
          </button>
        </div>
      )}

      {showGuide && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          onClick={() => setShowGuide(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Como instalar o EstudoFácil"
        >
          <div
            className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/pwa-192x192.png"
                  alt="Ícone do EstudoFácil"
                  className="w-12 h-12 rounded-xl shrink-0 object-cover"
                />
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Instalar EstudoFácil
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Adicione à tela inicial do seu celular
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowGuide(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Fechar"
              >
                <X size={20} />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    1
                  </span>
                  <span>
                    No Safari, toque no botão <strong className="inline-flex items-center gap-1"><Share size={14} /> Compartilhar</strong> na barra inferior.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    2
                  </span>
                  <span>
                    Role as opções e toque em <strong className="inline-flex items-center gap-1"><PlusSquare size={14} /> Adicionar à Tela de Início</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    3
                  </span>
                  <span>
                    Confirme tocando em <strong>Adicionar</strong> no canto superior direito.
                  </span>
                </li>
              </ol>
            ) : (
              <div className="space-y-4 text-sm text-slate-700 dark:text-slate-200">
                <div className="space-y-2">
                  <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Smartphone size={16} className="text-blue-600 dark:text-blue-400" />
                    No Android (Chrome / Edge)
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Toque no menu <strong className="inline-flex items-center gap-0.5"><MoreVertical size={14} /></strong> no canto superior direito do navegador e escolha <strong>Instalar aplicativo</strong> ou <strong>Adicionar à tela inicial</strong>.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Share size={16} className="text-blue-600 dark:text-blue-400" />
                    No iPhone / iPad (Safari)
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Toque em <strong>Compartilhar</strong> e depois em <strong>Adicionar à Tela de Início</strong>.
                  </p>
                </div>
              </div>
            )}

            <button
              onClick={() => setShowGuide(false)}
              className="w-full min-h-[48px] py-3 rounded-2xl bg-slate-900 dark:bg-blue-600 text-white font-bold hover:bg-slate-800 dark:hover:bg-blue-700 transition-colors"
            >
              Entendi
            </button>
          </div>
        </div>
      )}
    </>
  );
};
