import {
  FormEvent,
  useCallback,
  useMemo,
  type HTMLAttributes,
  type HTMLInputTypeAttribute,
} from "react";
import { useTranslation } from "react-i18next";
import { useContactForm } from "../hooks/useContactForm";

/**
 * Clés des champs du formulaire pour garantir la sécurité du typage.
 */
const FIELD_KEYS = ["name", "email", "message"] as const;

type FieldKey = (typeof FIELD_KEYS)[number];

interface FieldMetadata {
  autoComplete: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  isMultiline?: boolean;
  labelKey: string;
  rows?: number;
  type: HTMLInputTypeAttribute;
}

/**
 * Configuration des métadonnées pour chaque champ du formulaire.
 * Centralise la configuration pour faciliter la maintenance et la génération dynamique du formulaire.
 */
const FIELD_METADATA: Record<FieldKey, FieldMetadata> = {
  name: {
    type: "text",
    autoComplete: "name",
    labelKey: "form.name",
  },
  email: {
    type: "email",
    autoComplete: "email",
    inputMode: "email",
    labelKey: "form.email",
  },
  message: {
    type: "text",
    autoComplete: "off",
    labelKey: "form.message",
    isMultiline: true,
    rows: 5,
  },
};

/**
 * Formulaire de contact avec validation, gestion des erreurs et accessibilité.
 * Utilise `useContactForm` pour la logique métier.
 */
export default function ContactForm() {
  const { t } = useTranslation();
  const { state, submitForm } = useContactForm();
  const { status, isLoading, errors } = state;

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const form = event.currentTarget;
      const formData = new FormData(form);
      await submitForm(formData, form);
    },
    [submitForm]
  );

  const inputClassName = useCallback(
    (hasError: boolean) =>
      `w-full rounded-md border ${
        hasError ? "border-red-500" : "border-gray-300 dark:border-gray-600"
      } bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none transition`,
    []
  );

  const requiredHint = useMemo(
    () => ({
      visual: (
        <span className="text-red-500" aria-hidden="true">
          *
        </span>
      ),
      sr: <span className="sr-only">{t("form.requiredFieldA11y")}</span>,
    }),
    [t]
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-2xl mx-auto bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-base text-gray-900 dark:text-white p-6 md:p-8 rounded-xl space-y-6 transition-colors duration-300"
      aria-labelledby="contact-form-title"
      aria-busy={isLoading}
      noValidate
      {...(status ? { "aria-describedby": "form-status" } : {})}
    >
      <h2
        id="contact-form-title"
        className="text-2xl font-bold text-primary mb-4 text-center"
      >
        {t("contact.formTitle")}
      </h2>

      {FIELD_KEYS.map((field) => {
        const config = FIELD_METADATA[field];
        const fieldError = errors[field];
        const describedBy = fieldError ? `${field}-error` : undefined;

        return (
          <div key={field}>
            <label
              htmlFor={field}
              className="flex items-center gap-1 text-base font-semibold text-primary dark:text-primary-alt2 mb-1"
            >
              <span>{t(config.labelKey)}</span>
              {requiredHint.visual}
              {requiredHint.sr}
            </label>

            {config.isMultiline ? (
              <textarea
                id={field}
                name={field}
                rows={config.rows}
                required
                aria-required="true"
                aria-invalid={Boolean(fieldError)}
                aria-describedby={describedBy}
                className={inputClassName(Boolean(fieldError))}
              />
            ) : (
              <input
                id={field}
                type={config.type}
                name={field}
                autoComplete={config.autoComplete}
                inputMode={config.inputMode}
                required
                aria-required="true"
                aria-invalid={Boolean(fieldError)}
                aria-describedby={describedBy}
                className={inputClassName(Boolean(fieldError))}
              />
            )}

            {fieldError && (
              <p id={`${field}-error`} className="mt-1 text-sm text-red-500">
                {fieldError}
              </p>
            )}
          </div>
        );
      })}

      <button
        type="submit"
        disabled={isLoading}
        className="bg-primary hover:bg-red-700 text-white font-semibold rounded-md px-6 py-3 transition inline-flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-normal disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <span className="animate-spin" aria-hidden="true">
              ⟳
            </span>
            {t("form.sending")}
          </>
        ) : (
          <>{t("form.send")}</>
        )}
      </button>

      {status && (
        <div
          id="form-status"
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className={`mt-4 rounded-md border px-4 py-3 text-sm font-medium ${
            status.type === "success"
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {status.message}
        </div>
      )}
    </form>
  );
}
