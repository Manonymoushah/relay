import { resendClient, sender } from "../lib/resend.js";
import { createWelcomeEmailTemplate } from "./emailTemplates.js";

export const sendWelcomeEmail = async (email, name, clientURL) => {
  if (!sender?.email || !sender?.name) {
    throw new Error(
      "Email sender information is missing (EMAIL_FROM / EMAIL_FROM_NAME)"
    );
  }
  if (!email) {
    throw new Error("Recipient email is required to send welcome email");
  }
  if (!clientURL) {
    throw new Error("Client URL is required to send welcome email");
  }
  const { data, error } = await resendClient.emails.send({
    from: `${sender.name} <${sender.email}>`,
    to: email,
    subject: "Welcome to Relay!",
    html: createWelcomeEmailTemplate(name, clientURL),
    text: `Hello ${name},\n\nWelcome to Relay! We're excited to have you on board. Visit us at ${clientURL} to get started.\n\nBest regards,\nThe Relay Team`,
  });
  if (error) {
    console.error("Error sending welcome email:", error);
    throw new Error("Failed to send welcome email");
  }

  console.log("Welcome email sent successfully:", data);
};
