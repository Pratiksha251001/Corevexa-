import emailjs from "@emailjs/browser";

async function sendContactEmail(formData) {
  const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } =
    import.meta.env;

  if (
    !VITE_EMAILJS_SERVICE_ID ||
    !VITE_EMAILJS_TEMPLATE_ID ||
    !VITE_EMAILJS_PUBLIC_KEY
  ) {
    throw new Error("EmailJS configuration is incomplete.");
  }

  return emailjs.send(
    VITE_EMAILJS_SERVICE_ID,
    VITE_EMAILJS_TEMPLATE_ID,
    formData,
    { publicKey: VITE_EMAILJS_PUBLIC_KEY },
  );
}

export default sendContactEmail;
