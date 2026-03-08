export interface ContactSubmissionPayload {
  firstName: string;
  lastName: string;
  email: string;
  services: string[];
  message: string;
}

interface ValidationResult {
  ok: boolean;
  message?: string;
}

const allowedServices = new Set(["Print & Design", "Embroidery", "Graphics"]);

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

export function validateContactPayload(payload: unknown): ValidationResult {
  if (!isObject(payload)) {
    return { ok: false, message: "Invalid request body." };
  }

  const firstName = payload.firstName;
  const email = payload.email;
  const services = payload.services;
  const message = payload.message;

  if (typeof firstName !== "string" || firstName.trim().length === 0) {
    return { ok: false, message: "This field is required. Please input your first name." };
  }

  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: "This field is required. Please input a valid email." };
  }

  if (!isStringArray(services) || services.length === 0) {
    return { ok: false, message: "This field is required. Please select a value." };
  }

  if (services.some((service) => !allowedServices.has(service))) {
    return { ok: false, message: "One or more selected services are invalid." };
  }

  if (typeof message !== "string" || message.trim().length === 0) {
    return { ok: false, message: "This field is required. Please enter text." };
  }

  return { ok: true };
}

export function buildContactSuccessMessage(payload: unknown) {
  if (!isObject(payload)) {
    return "Message sent successfully.";
  }

  const firstName = typeof payload.firstName === "string" ? payload.firstName.trim() : "";
  if (firstName.length === 0) {
    return "Message sent successfully.";
  }

  return `Message sent successfully, ${firstName}.`;
}
