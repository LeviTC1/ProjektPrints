import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  submitContactForm,
  type ContactFormPayload,
} from "../../services/contactService";

interface ContactFormProps {
  compact?: boolean;
}

interface FormErrors {
  firstName?: string;
  email?: string;
  services?: string;
  message?: string;
}

const serviceOptions = ["Print & Design", "Embroidery", "Graphics"];

const initialValues: ContactFormPayload = {
  firstName: "",
  lastName: "",
  email: "",
  services: [],
  message: "",
};

export function ContactForm({ compact = false }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormPayload>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  const isValidEmail = useMemo(
    () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email),
    [values.email],
  );

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.firstName.trim()) {
      nextErrors.firstName =
        "This field is required. Please input your first name.";
    }

    if (!values.email.trim() || !isValidEmail) {
      nextErrors.email =
        "This field is required. Please input a valid email.";
    }

    if (values.services.length === 0) {
      nextErrors.services = "This field is required. Please select a value.";
    }

    if (!values.message.trim()) {
      nextErrors.message = "This field is required. Please enter text.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: "error",
        message: "Please correct the errors before submission.",
      });
      return;
    }

    setStatus({ type: "loading", message: "Submitting..." });

    const result = await submitContactForm(values);

    if (result.ok) {
      setValues(initialValues);
      setStatus({ type: "success", message: result.message });
      return;
    }

    setStatus({ type: "error", message: result.message });
  };

  return (
    <form className={`pp-contact-form ${compact ? "is-compact" : ""}`} onSubmit={handleSubmit} noValidate>
      <div className="pp-form-grid two-col">
        <label className="pp-form-field">
          <span>First Name *</span>
          <input
            id="contact-first-name"
            name="firstName"
            type="text"
            value={values.firstName}
            onChange={(event) =>
              setValues((previous) => ({
                ...previous,
                firstName: event.target.value,
              }))
            }
            required
            autoComplete="given-name"
            aria-invalid={Boolean(errors.firstName)}
          />
          {errors.firstName ? <small>{errors.firstName}</small> : null}
        </label>

        <label className="pp-form-field">
          <span>Last Name</span>
          <input
            id="contact-last-name"
            name="lastName"
            type="text"
            value={values.lastName}
            onChange={(event) =>
              setValues((previous) => ({
                ...previous,
                lastName: event.target.value,
              }))
            }
            autoComplete="family-name"
          />
        </label>
      </div>

      <label className="pp-form-field">
        <span>Email *</span>
        <input
          id="contact-email"
          name="email"
          type="email"
          value={values.email}
          onChange={(event) =>
            setValues((previous) => ({
              ...previous,
              email: event.target.value,
            }))
          }
          required
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email ? <small>{errors.email}</small> : null}
      </label>

      <label className="pp-form-field">
        <span>Select Service *</span>
        <select
          id="contact-services"
          name="services"
          value={values.services[0] ?? ""}
          onChange={(event) => {
            const selected = event.target.value;
            setValues((previous) => ({
              ...previous,
              services: selected ? [selected] : [],
            }));
          }}
          required
          aria-invalid={Boolean(errors.services)}
        >
          <option value="">Select a service</option>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.services ? <small>{errors.services}</small> : null}
      </label>

      <label className="pp-form-field">
        <span>Message *</span>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          placeholder="Tell us about your project..."
          value={values.message}
          onChange={(event) =>
            setValues((previous) => ({
              ...previous,
              message: event.target.value,
            }))
          }
          required
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message ? <small>{errors.message}</small> : null}
      </label>

      <button className="pp-button" type="submit" disabled={status.type === "loading"}>
        {status.type === "loading" ? "Submitting..." : "Send Message"}
      </button>

      {status.type !== "idle" ? (
        <p className={`pp-form-status ${status.type}`}>{status.message}</p>
      ) : null}
    </form>
  );
}
