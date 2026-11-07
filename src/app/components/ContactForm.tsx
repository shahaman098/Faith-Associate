export const CONTACT_ZOHO_FORM_URL = "https://zfrmz.eu/kBHoqCaeCvfuvnAoOW06";

type ContactFormProps = {
  publicationTitle?: string;
  className?: string;
};

export function ContactForm({ publicationTitle, className = "" }: ContactFormProps) {
  return (
    <div className={`bg-white ${className}`}>
      {publicationTitle ? (
        <div className="border-b border-slate-100 bg-[var(--blue-subtle)] px-5 py-3 text-sm text-slate-700 sm:px-6">
          Mention <span className="font-semibold text-slate-950">{publicationTitle}</span> in your enquiry so the team can route it correctly.
        </div>
      ) : null}

      <iframe
        src={CONTACT_ZOHO_FORM_URL}
        title="Contact Faith Associates"
        aria-label="Contact Faith Associates"
        loading="lazy"
        width="100%"
        height={700}
        className="block w-full rounded-[12px] border-0 bg-white"
        allowFullScreen
      >
        Loading…
      </iframe>
    </div>
  );
}
