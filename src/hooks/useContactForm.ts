import { useReducer, useCallback } from "react";
import { useTranslation } from "react-i18next";

type StatusState = {
  type: "success" | "error";
  message: string;
};

type FormState = {
  status: StatusState | null;
  isLoading: boolean;
  errors: Record<string, string>;
};

type FormAction =
  | { type: "SUBMIT_START" }
  | { type: "SUBMIT_SUCCESS"; payload: string }
  | { type: "SUBMIT_ERROR"; payload: string }
  | { type: "SET_ERRORS"; payload: Record<string, string> }
  | { type: "RESET" };

const initialState: FormState = {
  status: null,
  isLoading: false,
  errors: {},
};

function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case "SUBMIT_START":
      return { ...state, isLoading: true, status: null, errors: {} };
    case "SUBMIT_SUCCESS":
      return {
        ...state,
        isLoading: false,
        status: { type: "success", message: action.payload },
        errors: {},
      };
    case "SUBMIT_ERROR":
      return {
        ...state,
        isLoading: false,
        status: { type: "error", message: action.payload },
      };
    case "SET_ERRORS":
      return { ...state, errors: action.payload };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

// Regex dérivée de la spécification HTML pour la validation des emails, contrainte aux TLD d'au moins deux caractères.
const EMAIL_PATTERN = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

/**
 * Hook personnalisé pour gérer la logique du formulaire de contact.
 * Gère l'état du formulaire, la validation et la soumission via Formspree.
 */

export function useContactForm() {
  const { t } = useTranslation();
  const [state, dispatch] = useReducer(formReducer, initialState);

  const validateForm = useCallback(
    (formData: FormData) => {
      const nextErrors: Record<string, string> = {};
      const name = (formData.get("name") ?? "").toString().trim();
      const email = (formData.get("email") ?? "").toString().trim();
      const message = (formData.get("message") ?? "").toString().trim();

      if (!name) {
        nextErrors.name = t("form.requiredField");
      }

      if (!email) {
        nextErrors.email = t("form.requiredField");
      } else if (!EMAIL_PATTERN.test(email)) {
        nextErrors.email = t("form.invalidEmail");
      }

      if (!message) {
        nextErrors.message = t("form.requiredField");
      } else if (message.length < 10) {
        nextErrors.message = t("form.messageTooShort");
      }

      if (Object.keys(nextErrors).length > 0) {
        dispatch({ type: "SET_ERRORS", payload: nextErrors });
        return false;
      }

      return true;
    },
    [t]
  );

  const translateFormspreeMessage = useCallback(
    (raw?: string) => {
      if (!raw) {
        return t("form.error");
      }

      if (/should be an email/i.test(raw)) {
        return t("form.invalidEmail");
      }

      return raw;
    },
    [t]
  );

  const submitForm = useCallback(
    async (formData: FormData, formElement: HTMLFormElement) => {
      if (!validateForm(formData)) {
        dispatch({
          type: "SUBMIT_ERROR",
          payload: t("form.validationError"),
        });
        return;
      }

      dispatch({ type: "SUBMIT_START" });

      try {
        const response = await fetch("https://formspree.io/f/mnngqnwv", {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });

        if (response.ok) {
          dispatch({ type: "SUBMIT_SUCCESS", payload: t("form.success") });
          formElement.reset();
        } else {
          let message = t("form.error");

          try {
            const data = await response.json();
            if (Array.isArray(data.errors) && data.errors.length > 0) {
              const combined = data.errors
                .map((entry: { message?: string }) => entry?.message)
                .filter((entry: unknown): entry is string => typeof entry === "string")
                .join(" ");

              if (combined) {
                message = combined;
              }
            } else if (typeof data.error === "string") {
              message = data.error;
            }
          } catch {
            // Échec du parsing JSON ; repli sur le message générique.
          }

          dispatch({
            type: "SUBMIT_ERROR",
            payload: translateFormspreeMessage(message),
          });
        }
      } catch {
        dispatch({
          type: "SUBMIT_ERROR",
          payload: t("form.networkError"),
        });
      }
    },
    [t, validateForm, translateFormspreeMessage]
  );

  return {
    state,
    submitForm,
  };
}
