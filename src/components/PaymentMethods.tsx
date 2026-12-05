import { useState } from 'react';
import { paymentMethods } from '../data/payments';
import type { PaymentMethod } from '../data/payments';
import GlobalModal from './GlobalModal';
import { getTranslations, type Locale } from '../i18n/translations';

export default function PaymentMethods({ lang }: { lang: Locale }) {
  const t = getTranslations(lang);
  const [modalData, setModalData] = useState({
    isOpen: false,
    title: '',
    message: '',
  });

  const handleOpenModal = (method: PaymentMethod) => {
    const localizedMessage = t.payment.messages[method.name as keyof typeof t.payment.messages];
    const finalMessage =
      localizedMessage ||
      t.payment.genericMessage.replace('{method}', method.name);

    setModalData({
      isOpen: true,
      title: `${t.payment.via} ${method.name}`,
      message: finalMessage,
    });
  };

  return (
    <section className="relative">
      <div className="flex flex-wrap justify-center gap-8 md:gap-16">
        {paymentMethods.map((method, i) => {
          const isLink = method.url && method.url !== '#';

          // Subcomponente visual del botón para no repetir código
          const PaymentIcon = () => (
            <>
              <div className="w-16 h-16 bg-white border border-brand-red/30 rounded-xl flex items-center justify-center p-3 group-hover:bg-white/20 group-hover:border-brand-red group-hover:shadow-[0_0_15px_rgba(220,38,38,0.4)] transition-all duration-500">
                <img
                  src={method.icon}
                  alt={`${t.payment.logoAlt} ${method.name}`}
                  className="w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
              <span className="text-brand-light/80 font-mono text-[10px] uppercase tracking-widest group-hover:text-brand-red transition-colors border-b border-transparent group-hover:border-brand-red pb-1">
                {method.name}
              </span>
            </>
          );

          // 2. SEPARACIÓN CLARA: O ES UN ENLACE (<a>) O ES UN BOTÓN (<button>)
          return (
            <div key={i} className="flex flex-col items-center gap-4">
              {isLink ? (
                <a
                  href={method.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center gap-4 cursor-pointer"
                >
                  <PaymentIcon />
                </a>
              ) : (
                <button
                  onClick={() => handleOpenModal(method)}
                  className="group flex flex-col items-center gap-4 cursor-pointer focus:outline-none"
                >
                  <PaymentIcon />
                </button>
              )}
            </div>
          );
        })}
      </div>

      <GlobalModal
        isOpen={modalData.isOpen}
        onClose={() => setModalData({ ...modalData, isOpen: false })}
        title={modalData.title}
        confirmLabel={t.payment.understood}
      >
        <p className="text-lg text-brand-light leading-relaxed">{modalData.message}</p>
      </GlobalModal>
    </section>
  );
}
