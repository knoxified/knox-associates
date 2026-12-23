import { siWhatsapp } from 'simple-icons';

export default function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d={siWhatsapp.path} />
    </svg>
  );
}
