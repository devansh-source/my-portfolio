import emailjs from "@emailjs/browser";

const form = document.getElementById("contact-form");
const button = form.querySelector("button");
const status = form.querySelector(".form-status");

const showStatus = (text, type = "") => {
  status.textContent = text;
  status.className = `form-status ${type}`;
};

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = new FormData(form);
  button.disabled = true;
  button.textContent = "Sending...";
  showStatus("");

  try {
    // These settings come from the environment variables saved in Vercel
    await emailjs.send(
      import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
      {
        name: data.get("name"),
        to_name: "Devansh",
        email: data.get("email"),
        to_email: "panchal2824@gmail.com",
        message: data.get("message"),
      },
      import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
    );
    form.reset();
    showStatus("Thank you. Your message has been sent.", "success");
  } catch {
    showStatus("Your message wasn't sent. Please try again, or contact me on LinkedIn.", "error");
  } finally {
    button.disabled = false;
    button.textContent = "Send message";
  }
});
