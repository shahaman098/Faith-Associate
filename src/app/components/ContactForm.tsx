"use client";

import Link from "next/link";
import { useId, useMemo, useState, type FormEvent } from "react";

const serviceIntents = [
  {
    label: "Mosque governance & management",
    href: "/services/mosque-services",
    hint: "Browse mosque services first if you need training, policies or elections.",
  },
  {
    label: "Madrassah support",
    href: "/services/madrassah-support",
    hint: "Teacher training, safer recruitment and safeguarding for supplementary schools.",
  },
  {
    label: "Safeguarding",
    href: "/services/safeguarding",
    hint: "See the safeguarding courses before booking a conversation.",
  },
  {
    label: "Protective security / Martyn’s Law",
    href: "/projects/mosque-security",
    hint: "Security training, risk assessment and Martyn’s Law support.",
  },
  {
    label: "Leadership / Academy",
    href: "/projects/faith-associates-academy",
    hint: "Accredited leadership programmes for trustees and managers.",
  },
  {
    label: "Imam services",
    href: "/services/imam-services",
    hint: "Chaplaincy, e-safety and non-theological leadership support.",
  },
  {
    label: "Mosque Expo",
    href: "/projects/mosque-expo",
    hint: "Sector gathering, exhibitors and programme details.",
  },
  {
    label: "British Beacon Mosque Awards",
    href: "/projects/british-beacon-mosque-awards",
    hint: "Nominations, awards and recognition.",
  },
  {
    label: "Publications",
    href: "/publications",
    hint: "Guides and toolkits you can request or download.",
  },
  {
    label: "Events & networks",
    href: "/events",
    hint: "Upcoming events and sector networks.",
  },
  {
    label: "International work",
    href: "/international",
    hint: "Partnerships and programmes outside the UK.",
  },
  {
    label: "Partnership / other",
    href: "/contact",
    hint: "Tell us briefly what you need and the team will route it.",
  },
] as const;

const roles = [
  "Mosque trustee / manager",
  "Madrassah leader / teacher",
  "Imam / faith leader",
  "Charity / public-sector partner",
  "Supplier / exhibitor",
  "Other",
] as const;

type ContactFormProps = {
  publicationTitle?: string;
  defaultInterest?: string;
  defaultEmail?: string;
  className?: string;
};

function matchInterest(value?: string) {
  if (!value) return "";
  const normalised = value.toLowerCase();
  const exact = serviceIntents.find((intent) => intent.label.toLowerCase() === normalised);
  if (exact) return exact.label;
  return (
    serviceIntents.find((intent) =>
      normalised.includes(intent.label.split("/")[0].trim().toLowerCase().slice(0, 12)),
    )?.label ?? ""
  );
}

export function ContactForm({
  publicationTitle,
  defaultInterest,
  defaultEmail = "",
  className = "",
}: ContactFormProps) {
  const idPrefix = useId();
  const firstNameId = `${idPrefix}-first-name`;
  const lastNameId = `${idPrefix}-last-name`;
  const emailId = `${idPrefix}-email`;
  const organisationId = `${idPrefix}-organisation`;
  const interestId = `${idPrefix}-interest`;
  const roleId = `${idPrefix}-role`;
  const messageId = `${idPrefix}-message`;
  const statusId = `${idPrefix}-status`;

  const initialInterest = useMemo(
    () => (publicationTitle ? "Publications" : matchInterest(defaultInterest)),
    [defaultInterest, publicationTitle],
  );

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState(defaultEmail);
  const [organisation, setOrganisation] = useState("");
  const [interest, setInterest] = useState(initialInterest);
  const [role, setRole] = useState("");
  const [message, setMessage] = useState(
    publicationTitle ? `I would like to request: ${publicationTitle}` : "",
  );
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const selectedIntent = serviceIntents.find((item) => item.label === interest);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = publicationTitle
      ? `Publication request: ${publicationTitle}`
      : interest
        ? `Enquiry: ${interest}`
        : "Contact Faith Associates";

    const body = [
      `Name: ${firstName.trim()} ${lastName.trim()}`,
      `Email: ${email.trim()}`,
      `Mosque/Organisation: ${organisation.trim()}`,
      `Service needed: ${interest || "Not specified"}`,
      `Role: ${role || "Not specified"}`,
      publicationTitle ? `Publication: ${publicationTitle}` : "",
      "",
      message.trim(),
    ]
      .filter((line, index, lines) => line !== "" || lines[index - 1] !== "")
      .join("\n");

    const mailto = `mailto:info@faithassociates.co.uk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setStatus("sent");
  };

  return (
    <div className={`overflow-hidden border border-[var(--field-border)] bg-white ${className}`}>
      <div className="bg-[var(--blue)] px-4 py-3 sm:px-5">
        <h3 className="text-[17px] font-semibold text-white sm:text-[18px]">
          Contact Faith Associates
        </h3>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 px-4 py-5 sm:px-5 sm:py-6"
        aria-describedby={status === "sent" ? statusId : undefined}
      >
        <div>
          <p className="field-label">
            Full name <span className="text-[var(--red)]">*</span>
          </p>
          <div className="mt-1.5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            <div>
              <label htmlFor={firstNameId} className="sr-only">
                First name
              </label>
              <input
                id={firstNameId}
                required
                name="firstName"
                autoComplete="given-name"
                placeholder="First name"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                className="field mt-0"
              />
            </div>
            <div>
              <label htmlFor={lastNameId} className="sr-only">
                Last name
              </label>
              <input
                id={lastNameId}
                required
                name="lastName"
                autoComplete="family-name"
                placeholder="Last name"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                className="field mt-0"
              />
            </div>
          </div>
        </div>

        <div>
          <label htmlFor={emailId} className="field-label">
            Email address <span className="text-[var(--red)]">*</span>
          </label>
          <input
            id={emailId}
            required
            type="email"
            name="email"
            autoComplete="email"
            placeholder="name@organisation.org"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="field"
          />
        </div>

        <div>
          <label htmlFor={organisationId} className="field-label">
            Mosque or organisation <span className="text-[var(--red)]">*</span>
          </label>
          <input
            id={organisationId}
            required
            name="organisation"
            autoComplete="organization"
            placeholder="e.g. Al Manaar Cultural Heritage Centre"
            value={organisation}
            onChange={(event) => setOrganisation(event.target.value)}
            className="field"
          />
        </div>

        <div>
          <label htmlFor={interestId} className="field-label">
            Which service do you need? <span className="text-[var(--red)]">*</span>
          </label>
          <select
            id={interestId}
            required
            name="interest"
            value={interest}
            onChange={(event) => setInterest(event.target.value)}
            className="field"
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceIntents.map((intent) => (
              <option key={intent.label} value={intent.label}>
                {intent.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={roleId} className="field-label">
            Your role
          </label>
          <select
            id={roleId}
            name="role"
            value={role}
            onChange={(event) => setRole(event.target.value)}
            className="field"
          >
            <option value="">Select if you can</option>
            {roles.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {selectedIntent && selectedIntent.href !== "/contact" ? (
          <div className="border border-[var(--line)] bg-[var(--soft)] px-4 py-4">
            <p className="type-meta text-[var(--blue)]">Before you send</p>
            <p className="type-body mt-2 text-sm text-[var(--muted)]">{selectedIntent.hint}</p>
            <Link
              href={selectedIntent.href}
              className="type-cta mt-3 inline-flex text-[var(--blue)] underline underline-offset-4 transition hover:text-[var(--blue-dark)]"
            >
              Open the matching page
            </Link>
          </div>
        ) : null}

        <div>
          <label htmlFor={messageId} className="field-label">
            Your message or requirements <span className="text-[var(--red)]">*</span>
          </label>
          <textarea
            id={messageId}
            required
            name="message"
            rows={5}
            placeholder="Tell us about the support, training, or advice your institution needs..."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="field min-h-[120px] resize-y"
          />
        </div>

        <div className="flex justify-center pt-1">
          <button type="submit" className="btn-primary w-full px-8 sm:w-auto">
            Submit enquiry
          </button>
        </div>

        {status === "sent" ? (
          <p id={statusId} role="status" className="text-center text-sm text-[var(--muted)]">
            Your email client should open with the message ready to send.
          </p>
        ) : null}
      </form>
    </div>
  );
}
