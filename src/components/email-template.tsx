import * as React from "react";

interface EmailTemplateProps {
  fullName: string;
  email: string;
  message: string;
}

/** Plain email body for messages sent through the portfolio contact form. */
export const EmailTemplate: React.FC<Readonly<EmailTemplateProps>> = ({ fullName, email, message }) => (
  <div>
    <h1>Message from {fullName}</h1>
    <p>Reply to: {email}</p>
    <blockquote style={{ whiteSpace: "pre-wrap" }}>{message}</blockquote>
  </div>
);
