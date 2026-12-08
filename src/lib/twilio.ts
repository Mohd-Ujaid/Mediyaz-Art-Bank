import twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;

let twilioClient: twilio.Twilio | null = null;

if (accountSid && authToken && accountSid !== 'AC_dummy_account_sid') {
  twilioClient = twilio(accountSid, authToken);
}

function formatIndianE164(phone: string): string {
  const raw = phone.replace(/^whatsapp:/i, "").trim();
  const digits = raw.replace(/\D/g, "");
  if (raw.startsWith("+")) {
    return `+${digits}`;
  }
  if (digits.length === 10) {
    return `+91${digits}`;
  }
  return `+${digits}`;
}

export async function sendTwilioWhatsApp(to: string, message: string) {
  if (!twilioClient) {
    if (process.env.NODE_ENV !== 'production') {
      const masked = to.replace(/\d(?=\d{4})/g, '*');
      console.log(`[SIMULATED WHATSAPP] To: ${masked}`);
    }
    return;
  }

  const fromNumber = process.env.TWILIO_WHATSAPP_NUMBER || '';
  if (!fromNumber) {
    console.warn('TWILIO_WHATSAPP_NUMBER is not set');
    return;
  }

  const formattedTo = `whatsapp:${formatIndianE164(to)}`;
  const formattedFrom = fromNumber.startsWith('whatsapp:') ? fromNumber : `whatsapp:${fromNumber}`;

  try {
    const response = await twilioClient.messages.create({
      body: message,
      from: formattedFrom,
      to: formattedTo,
    });
    if (process.env.NODE_ENV !== 'production') {
      console.log(`WhatsApp sent successfully. SID: ${response.sid}`);
    }
    return response;
  } catch (error: any) {
    console.warn('[TWILIO WHATSAPP WARNING] (Non-fatal):', error?.message || error);
    return null;
  }
}

