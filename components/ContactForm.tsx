"use client";

import { FormEvent, useRef, useState } from "react";
import { Button } from "@/components/Button";

type ContactFormProps = {
  showNote?: boolean;
  note?: string;
  compact?: boolean;
  /** Dark panel layout matching the contact page mockup */
  variant?: "default" | "panel";
};

type FormStatus = "idle" | "submitting" | "success" | "error";

/** Digits only, E.164 range (7–15). Formatting chars (+, spaces, dashes, etc.) allowed in input. */
function isValidPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (!/^\+?[\d\s().-]{7,22}$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

function sanitizePhoneInput(value: string): string {
  return value.replace(/[^\d\s+().-]/g, "");
}

export function ContactForm({
  showNote,
  note,
  compact,
  variant = "default",
}: ContactFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function validatePhone(value: string): string | null {
    const trimmed = value.trim();
    if (!trimmed) return "Please enter a phone number.";
    if (!isValidPhone(trimmed)) {
      return "Enter a valid phone number (7–15 digits).";
    }
    return null;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    if (variant === "panel") {
      const error = validatePhone(phone);
      if (error) {
        setPhoneError(error);
        return;
      }
      setPhoneError(null);
    }

    const data = new FormData(form);
    if (variant === "panel") {
      data.set("phone", phone.trim());
    }
    for (const file of files) {
      data.append("attachments", file);
    }

    setStatus("submitting");
    setErrorMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: data,
      });
      const payload = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        throw new Error(
          payload?.error || "Unable to send your message. Please try again."
        );
      }

      setStatus("success");
      form.reset();
      setFiles([]);
      setPhone("");
      setPhoneError(null);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Unable to send your message. Please try again."
      );
    }
  }

  function onFilesSelected(list: FileList | null) {
    if (!list?.length) return;
    setFiles((prev) => [...prev, ...Array.from(list)].slice(0, 8));
  }

  if (variant === "panel") {
    const fieldClass =
      "box-border w-full min-w-0 max-w-full min-h-12 border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 transition-[border-color,background,box-shadow] duration-300 focus:border-signal/55 focus:bg-white/[0.06] focus:outline-none focus:shadow-[0_0_0_3px_rgba(43,191,82,0.12)] sm:min-h-[3.25rem]";
    const fieldErrorClass =
      "border-red-400/70 focus:border-red-400/80 focus:shadow-[0_0_0_3px_rgba(248,113,113,0.15)]";
    const labelClass =
      "mb-2 block font-mono text-sm font-medium uppercase tracking-[0.18em] text-white sm:text-xs sm:tracking-[0.2em]";

    return (
      <form
        onSubmit={onSubmit}
        className="w-full min-w-0 max-w-full space-y-4 sm:space-y-5"
        noValidate
      >
        <div className="grid grid-cols-2 gap-3 [&>*]:min-w-0 sm:gap-5">
          <label className="block min-w-0">
            <span className={labelClass}>First Name</span>
            <input
              name="firstName"
              required
              placeholder="First name"
              className={fieldClass}
              autoComplete="given-name"
            />
          </label>
          <label className="block min-w-0">
            <span className={labelClass}>Last Name</span>
            <input
              name="lastName"
              required
              placeholder="Last name"
              className={fieldClass}
              autoComplete="family-name"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 [&>*]:min-w-0 sm:grid-cols-2 sm:gap-5">
          <label className="block min-w-0">
            <span className={labelClass}>Email</span>
            <input
              name="email"
              type="email"
              required
              placeholder="Enter your email"
              className={fieldClass}
              autoComplete="email"
            />
          </label>
          <label className="block min-w-0">
            <span className={labelClass}>Phone</span>
            <input
              name="phone"
              type="tel"
              inputMode="tel"
              required
              value={phone}
              placeholder="+1 (604) 575-8853"
              className={`${fieldClass} ${phoneError ? fieldErrorClass : ""}`}
              autoComplete="tel"
              aria-invalid={phoneError ? true : undefined}
              aria-describedby={phoneError ? "phone-error" : undefined}
              onChange={(e) => {
                const next = sanitizePhoneInput(e.target.value);
                setPhone(next);
                if (phoneError) setPhoneError(validatePhone(next));
              }}
              onBlur={() => setPhoneError(validatePhone(phone))}
            />
            {phoneError ? (
              <span
                id="phone-error"
                className="mt-1.5 block text-sm leading-snug text-red-300 sm:text-[12px]"
                role="alert"
              >
                {phoneError}
              </span>
            ) : null}
          </label>
        </div>

        <label className="block min-w-0">
          <span className={labelClass}>Company</span>
          <input
            name="company"
            placeholder="Enter your company"
            className={fieldClass}
            autoComplete="organization"
          />
        </label>

        <label className="block min-w-0">
          <span className={labelClass}>Project Brief</span>
          <textarea
            name="brief"
            required
            rows={4}
            placeholder="Type your project brief"
            className={`${fieldClass} max-h-56 resize-y break-words`}
          />
        </label>

        <div className="min-w-0">
          <span className={labelClass}>Attachments</span>
          <div
            className={[
              "flex min-h-[4.75rem] flex-col items-stretch gap-3 border px-4 py-3.5 transition-[border-color,background] duration-300 sm:min-h-[5.25rem] sm:flex-row sm:items-center sm:justify-between sm:gap-4",
              dragActive
                ? "border-signal/50 bg-signal/10"
                : "border-dashed border-white/25 bg-white/[0.03]",
            ].join(" ")}
            onDragOver={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setDragActive(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setDragActive(false);
            }}
            onDrop={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setDragActive(false);
              onFilesSelected(e.dataTransfer.files);
            }}
          >
            <p className="min-w-0 flex-1 text-sm leading-snug text-white">
              {files.length > 0
                ? files.map((f) => f.name).join(", ")
                : "Drop CAD, STEP, IGES, STL, PDF, or supporting docs — or browse."}
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="shrink-0 border border-white/40 px-4 py-2.5 text-sm font-semibold uppercase tracking-[0.14em] text-white transition-[background,border-color,color] duration-300 hover:border-signal hover:bg-signal hover:text-white sm:px-5 sm:text-[13px]"
            >
              Browse Files
            </button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".step,.stp,.iges,.igs,.stl,.pdf,.dwg,.dxf,.png,.jpg,.jpeg,.zip"
              className="sr-only"
              onChange={(e) => {
                onFilesSelected(e.target.files);
                e.target.value = "";
              }}
            />
          </div>
        </div>

        <Button
          type="submit"
          className="mt-1 w-full"
          showArrow
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Sending…" : "Send Message"}
        </Button>

        {status === "success" && (
          <p className="font-mono text-sm uppercase tracking-[0.14em] text-signal sm:text-[13px]">
            ● Message sent — we respond within 24H
          </p>
        )}
        {status === "error" && errorMessage && (
          <p
            className="font-mono text-sm uppercase tracking-[0.14em] text-red-300 sm:text-[13px]"
            role="alert"
          >
            ● {errorMessage}
          </p>
        )}
      </form>
    );
  }

  const fieldClass =
    "box-border w-full min-w-0 max-w-full min-h-11 border border-ghost-border bg-transparent px-3 py-2.5 text-sm text-ink placeholder:text-meta/50 focus:border-signal focus:outline-none sm:px-4 sm:py-3";

  const labelTextClass =
    "mb-1.5 block break-words font-mono text-sm uppercase tracking-[0.14em] text-meta sm:mb-2 sm:text-xs sm:tracking-[0.16em]";

  return (
    <form onSubmit={onSubmit} className="w-full min-w-0 max-w-full space-y-3.5 sm:space-y-4">
      <div
        className={
          compact
            ? "grid gap-3.5 [&>*]:min-w-0 sm:gap-4"
            : "grid gap-3.5 [&>*]:min-w-0 sm:gap-4 md:grid-cols-2"
        }
      >
        <label className="block min-w-0 max-w-full">
          <span className={labelTextClass}>Full Name *</span>
          <input
            name="name"
            required
            placeholder="FULL NAME"
            className={fieldClass}
          />
        </label>
        <label className="block min-w-0 max-w-full">
          <span className={labelTextClass}>Email *</span>
          <input
            name="email"
            type="email"
            required
            placeholder="EMAIL"
            className={fieldClass}
          />
        </label>
      </div>
      <label className="block min-w-0 max-w-full">
        <span className={labelTextClass}>Company</span>
        <input name="company" placeholder="COMPANY" className={fieldClass} />
      </label>
      <label className="block min-w-0 max-w-full">
        <span className={labelTextClass}>Project Brief *</span>
        <textarea
          name="brief"
          required
          rows={compact ? 4 : 5}
          placeholder="PROJECT BRIEF"
          className={`${fieldClass} max-h-64 resize-y break-words`}
        />
      </label>
      {showNote && note && (
        <p className="max-w-full break-words text-pretty text-sm leading-relaxed text-meta">
          {note}
        </p>
      )}
      <Button
        type="submit"
        className="w-full max-w-full sm:w-auto"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Sending…" : "Open a line"}
      </Button>
      {status === "success" && (
        <p className="max-w-full break-words text-pretty font-mono text-sm uppercase tracking-[0.12em] text-signal sm:text-[13px] sm:tracking-[0.14em]">
          ● Message sent — we respond within 24H
        </p>
      )}
      {status === "error" && errorMessage && (
        <p
          className="max-w-full break-words text-pretty font-mono text-sm uppercase tracking-[0.12em] text-red-600 sm:text-[13px] sm:tracking-[0.14em]"
          role="alert"
        >
          ● {errorMessage}
        </p>
      )}
    </form>
  );
}
