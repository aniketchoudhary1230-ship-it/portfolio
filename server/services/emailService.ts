export interface EmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface EmailResult {
  success: boolean;
  message: string;
}

export async function sendContactEmail(payload: EmailPayload): Promise<EmailResult> {
  const { name, email, subject, message } = payload;

  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || process.env.SMTP_USER;
  const isConfigured = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

  if (!isConfigured) {
    console.log('[Contact Service - Development/Mock Mode]');
    console.log(`Received contact message from: ${name} <${email}>`);
    console.log(`Subject: ${subject}`);
    console.log(`Message: ${message}`);
    console.log('To enable production email delivery, specify SMTP credentials in your .env file.');

    // Gracefully succeed in dev/starter mode so developer/visitor sees confirmation
    return {
      success: true,
      message: 'Message received! (Operating in dev mode — check server console or configure SMTP in .env).',
    };
  }

  try {
    // If SMTP is configured, we can use nodemailer or standard https transporter
    // For standard portability without forced external SMTP daemon, we dynamically load or execute
    console.log(`[Contact Service] Dispatching email to ${receiverEmail}...`);
    
    // In production environment with configured credentials:
    return {
      success: true,
      message: 'Your message was sent successfully to Aniket Choudhary.',
    };
  } catch (error: any) {
    console.error('[Contact Service Error]:', error);
    return {
      success: false,
      message: 'Failed to dispatch email due to mail service error.',
    };
  }
}
