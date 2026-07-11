"use client";

import {
  useCallback,
  useRef,
  useState,
  type FormEvent,
  type RefObject,
} from "react";
import { budgetOptions, projectTypeOptions, timelineOptions } from "@/data/form-options";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/primitives/button";
import { useOverlayFocus } from "@/components/layout/use-overlay-focus";

type StartProjectModalProps = {
  isOpen: boolean;
  onClose: () => void;
  restoreFocusRef: RefObject<HTMLElement | null>;
  getFallbackFocus: () => HTMLElement | null;
};

type ProjectBrief = {
  name: string;
  business: string;
  email: string;
  projectType: string;
  timeline: string;
  budget: string;
  details: string;
};

type RequiredField = "name" | "email" | "details";
type ValidationErrors = Partial<Record<RequiredField, string>>;

const initialBrief: ProjectBrief = {
  name: "",
  business: "",
  email: "",
  projectType: "",
  timeline: "",
  budget: "",
  details: "",
};

function formatProjectBrief(values: ProjectBrief) {
  const rows = [
    ["Name", values.name],
    ["Email", values.email],
    ["Business or project name", values.business],
    ["Project type", values.projectType],
    ["Budget range", values.budget],
    ["Timeline", values.timeline],
    ["Project details", values.details],
  ].filter(([, value]) => value.trim().length > 0);

  return rows.map(([label, value]) => `${label}:\n${value.trim()}`).join("\n\n");
}

export function StartProjectModal({
  isOpen,
  onClose,
  restoreFocusRef,
  getFallbackFocus,
}: StartProjectModalProps) {
  const dialogRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const detailsRef = useRef<HTMLTextAreaElement>(null);
  const shouldRestoreFocusRef = useRef(true);
  const [values, setValues] = useState(initialBrief);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [status, setStatus] = useState("");
  const [copyFallback, setCopyFallback] = useState("");
  const closeModal = useCallback(() => onClose(), [onClose]);

  useOverlayFocus({
    isOpen,
    containerRef: dialogRef,
    initialFocusRef: nameRef,
    restoreFocusRef,
    shouldRestoreFocusRef,
    onEscape: closeModal,
    getFallbackFocus,
  });

  function updateValue(field: keyof ProjectBrief, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setStatus("");

    if (field === "name" || field === "email" || field === "details") {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  function validateBrief() {
    const nextErrors: ValidationErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = "Enter your name.";
    }

    if (!values.email.trim()) {
      nextErrors.email = "Enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!values.details.trim()) {
      nextErrors.details = "Tell us what you are trying to build or improve.";
    }

    setErrors(nextErrors);

    const firstInvalidField = (Object.keys(nextErrors) as RequiredField[])[0];

    if (firstInvalidField) {
      setStatus("Please complete the required fields.");
      const fieldRefs = {
        name: nameRef,
        email: emailRef,
        details: detailsRef,
      };
      window.requestAnimationFrame(() => fieldRefs[firstInvalidField].current?.focus());
      return false;
    }

    return true;
  }

  function continueByEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validateBrief()) {
      return;
    }

    const subjectName = values.business.trim() || values.name.trim();
    const subject = `RushiCo project inquiry — ${subjectName}`;
    const body = formatProjectBrief(values);
    const mailto = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setStatus("Opening your email app with the project brief.");
    setCopyFallback("");
    window.location.href = mailto;
  }

  async function copyProjectBrief() {
    const brief = formatProjectBrief(values);

    if (!brief) {
      setStatus("Add some project details before copying the brief.");
      return;
    }

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }

      await navigator.clipboard.writeText(brief);
      setCopyFallback("");
      setStatus("Project brief copied.");
    } catch {
      setCopyFallback(brief);
      setStatus("Could not copy the project brief. Select the text and copy it manually.");
    }
  }

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50">
      <button
        aria-label="Close Start a Project modal overlay"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 bg-bg/75 backdrop-blur-sm"
        onClick={closeModal}
      />
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="start-project-title"
        tabIndex={-1}
        className="absolute inset-x-4 top-4 mx-auto max-h-[calc(100dvh-2rem)] max-w-6xl overflow-y-auto overscroll-contain border border-line bg-[#f1e8d2] p-5 text-bg shadow-2xl sm:p-8 lg:top-10 lg:max-h-[calc(100dvh-5rem)]"
      >
        <div className="mb-10 flex items-center justify-between gap-4">
          <p className="text-sm font-semibold uppercase text-bg/55">Project inquiry</p>
          <Button
            variant="ghost"
            onClick={closeModal}
            className="border-bg/25 bg-transparent !text-bg hover:border-bg hover:!text-bg active:border-bg active:!text-bg"
          >
            Close
          </Button>
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2
              id="start-project-title"
              className="max-w-xl text-5xl font-semibold leading-[0.95] sm:text-7xl"
            >
              Start a Project
            </h2>
            <p className="mt-6 max-w-md text-base leading-7 text-bg/65">
              Tell us what you are building, what needs to change, and where you
              want the project to go.
            </p>
          </div>

          <form className="grid gap-6" noValidate onSubmit={continueByEmail}>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field
                id="project-name"
                label="Full name"
                placeholder="Your name"
                value={values.name}
                onChange={(value) => updateValue("name", value)}
                error={errors.name}
                inputRef={nameRef}
                required
              />
              <Field
                id="project-business"
                label="Business / project"
                placeholder="Project name"
                value={values.business}
                onChange={(value) => updateValue("business", value)}
              />
            </div>
            <Field
              id="project-email"
              label="Email"
              placeholder="you@example.com"
              type="email"
              value={values.email}
              onChange={(value) => updateValue("email", value)}
              error={errors.email}
              inputRef={emailRef}
              required
            />
            <SelectField
              id="project-type"
              label="Project type"
              options={projectTypeOptions}
              value={values.projectType}
              onChange={(value) => updateValue("projectType", value)}
            />
            <div className="grid gap-6 sm:grid-cols-2">
              <SelectField
                id="project-timeline"
                label="Timeline"
                options={timelineOptions}
                value={values.timeline}
                onChange={(value) => updateValue("timeline", value)}
              />
              <SelectField
                id="project-budget"
                label="Budget range"
                options={budgetOptions}
                value={values.budget}
                onChange={(value) => updateValue("budget", value)}
              />
            </div>
            <label className="grid gap-2" htmlFor="project-details">
              <span className="text-xs font-semibold uppercase text-bg/55">
                Project details <span aria-hidden="true">*</span>
              </span>
              <textarea
                ref={detailsRef}
                id="project-details"
                name="details"
                rows={4}
                required
                value={values.details}
                onChange={(event) => updateValue("details", event.target.value)}
                aria-invalid={Boolean(errors.details)}
                aria-describedby={errors.details ? "project-details-error" : undefined}
                placeholder="What are you trying to build or improve?"
                className="resize-none border-0 border-b border-bg/50 bg-transparent px-0 py-3 text-bg placeholder:text-bg/35 focus:border-bg focus:outline-none"
              />
              {errors.details ? (
                <span id="project-details-error" className="text-sm font-semibold text-[#8c2417]">
                  {errors.details}
                </span>
              ) : null}
            </label>

            <div className="flex flex-col gap-4 border-t border-bg/20 pt-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button type="submit" className="sm:self-start">
                  Continue by Email
                </Button>
                <Button
                  variant="line"
                  onClick={copyProjectBrief}
                  className="border-bg/40 !text-bg hover:border-bg hover:!text-bg active:border-bg active:!text-bg sm:self-start"
                >
                  Copy Project Brief
                </Button>
              </div>
              <p className="text-sm leading-6 text-bg/65">
                Prefer to write directly?{" "}
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="inline-flex min-h-11 touch-manipulation items-center font-semibold text-bg underline decoration-bg/40 underline-offset-4 hover:decoration-bg active:decoration-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bg"
                >
                  {siteConfig.contactEmail}
                </a>
              </p>
              <p role="status" aria-live="polite" className="min-h-6 text-sm font-semibold text-bg/75">
                {status}
              </p>
              {copyFallback ? (
                <label className="grid gap-2" htmlFor="project-brief-fallback">
                  <span className="text-xs font-semibold uppercase text-bg/55">
                    Project brief
                  </span>
                  <textarea
                    id="project-brief-fallback"
                    readOnly
                    rows={8}
                    value={copyFallback}
                    onFocus={(event) => event.currentTarget.select()}
                    className="resize-y border border-bg/30 bg-transparent p-3 text-sm leading-6 text-bg focus:border-bg focus:outline-none"
                  />
                </label>
              ) : null}
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

type FieldProps = {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  error?: string;
  inputRef?: RefObject<HTMLInputElement | null>;
};

function Field({
  id,
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  required = false,
  error,
  inputRef,
}: FieldProps) {
  return (
    <label className="grid gap-2" htmlFor={id}>
      <span className="text-xs font-semibold uppercase text-bg/55">
        {label} {required ? <span aria-hidden="true">*</span> : null}
      </span>
      <input
        ref={inputRef}
        id={id}
        name={id}
        type={type}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        placeholder={placeholder}
        className="border-0 border-b border-bg/50 bg-transparent px-0 py-3 text-bg placeholder:text-bg/35 focus:border-bg focus:outline-none"
      />
      {error ? (
        <span id={`${id}-error`} className="text-sm font-semibold text-[#8c2417]">
          {error}
        </span>
      ) : null}
    </label>
  );
}

type SelectFieldProps = {
  id: string;
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
};

function SelectField({ id, label, options, value, onChange }: SelectFieldProps) {
  return (
    <label className="grid gap-2" htmlFor={id}>
      <span className="text-xs font-semibold uppercase text-bg/55">{label}</span>
      <select
        id={id}
        name={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="border-0 border-b border-bg/50 bg-transparent px-0 py-3 text-bg focus:border-bg focus:outline-none"
      >
        <option value="">Select one</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
