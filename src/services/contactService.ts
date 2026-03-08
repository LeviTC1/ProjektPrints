export interface ContactFormPayload {
  firstName: string;
  lastName: string;
  email: string;
  services: string[];
  message: string;
}

export interface ContactFormResult {
  ok: boolean;
  message: string;
}

export async function submitContactForm(
  payload: ContactFormPayload,
): Promise<ContactFormResult> {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const responseData = (await response.json().catch(() => null)) as
      | ContactFormResult
      | null;

    if (!response.ok) {
      return {
        ok: false,
        message:
          responseData?.message ??
          "An error occurred while processing the form. Please try again.",
      };
    }

    return {
      ok: responseData?.ok ?? true,
      message: responseData?.message ?? "Message sent successfully.",
    };
  } catch {
    return {
      ok: false,
      message:
        "API endpoint not configured yet. Connect /api/contact to backend handling.",
    };
  }
}
