import React, { useLayoutEffect, useRef } from "react";
import clsx from "clsx";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectLink } from "@/lib/data";
import { useTranslations } from "@/lib/i18n";

/** Renders `**bold**` segments. */
export const FormattedText: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split("**").map((part, i) => (i % 2 ? <strong key={i} className="text-ink font-semibold">{part}</strong> : part))}
  </>
);

export const Section: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({ id, title, children }) => (
  <section id={id} className="grid lg:grid-cols-[220px_minmax(0,1fr)] gap-x-12 gap-y-6">
    <h2 className="section-title">{title}</h2>
    <div>{children}</div>
  </section>
);

export const StackList: React.FC<{ stack: string[] }> = ({ stack }) => (
  <p className="mt-4 text-sm text-ink-3">{stack.join(", ")}</p>
);

export const ProjectLinks: React.FC<{ name: string; links: ProjectLink[] }> = ({ name, links }) => {
  const { t } = useTranslations();
  if (links.length === 0) return null;
  return (
    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
      {links.map(link => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${name}: ${t(link.label)}`}
          className="link font-semibold inline-flex items-center gap-1"
        >
          {t(link.label)} <ArrowUpRight size={16} aria-hidden />
        </a>
      ))}
    </div>
  );
};

interface DialogProps {
  label: string;
  onClose: () => void;
  className?: string;
  children: React.ReactNode;
}

/** Native modal dialog: the browser provides the focus trap, inert background and focus restore. */
export const Dialog: React.FC<DialogProps> = ({ label, onClose, className, children }) => {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    // showModal() focuses the first control; both dialogs are search-first.
    dialog?.querySelector("input")?.focus();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={clsx("dialog", className)}
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      onClick={event => {
        // The dialog has no padding, so only backdrop clicks target the element itself.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {children}
    </dialog>
  );
};

export const CloseButton: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { t } = useTranslations();
  return (
    <button onClick={onClose} aria-label={t("Close")} className="shrink-0 size-11 -mr-2 grid place-items-center text-ink-2 hover:text-accent">
      <X size={22} aria-hidden />
    </button>
  );
};
