import { WHATSAPP_URL } from '@/lib/order-utils';

const WhatsAppButton = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[9999] w-14 h-14 rounded-full flex items-center justify-center animate-bounce-gentle"
      style={{
        background: '#25D366',
        boxShadow: '0 4px 24px rgba(37, 211, 102, 0.5)',
      }}
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7 fill-current text-primary-foreground" style={{ color: 'white' }}>
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.128 6.744 3.046 9.378L1.054 31.39l6.2-1.966A15.9 15.9 0 0016.004 32C24.826 32 32 24.826 32 16.004 32 7.176 24.826 0 16.004 0zm9.35 22.616c-.39 1.1-1.932 2.012-3.166 2.278-.846.18-1.95.322-5.67-1.218-4.762-1.97-7.826-6.81-8.064-7.126-.23-.316-1.93-2.572-1.93-4.904 0-2.332 1.224-3.476 1.658-3.952.39-.43 1.032-.64 1.646-.64.198 0 .376.01.536.018.434.02.652.044 .938.724.358.85 1.23 3.002 1.338 3.222.108.22.216.518.068.816-.14.306-.264.442-.484.694-.22.252-.43.446-.65.716-.198.242-.42.502-.178.936.242.434 1.076 1.774 2.312 2.874 1.59 1.414 2.93 1.852 3.344 2.058.414.206.656.172.898-.104.25-.282 1.064-1.236 1.348-1.662.276-.426.56-.354.938-.212.382.14 2.424 1.144 2.84 1.352.414.208.69.314.792.484.1.17.1.992-.29 2.092z"/>
      </svg>
    </a>
  );
};

export default WhatsAppButton;
