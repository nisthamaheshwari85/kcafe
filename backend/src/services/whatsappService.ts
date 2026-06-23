import twilio from "twilio";

let client: twilio.Twilio | null = null;

const getClient = () => {
  if (!client && process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
    client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
  }
  return client;
};

export const sendWhatsAppUpdate = async (toPhone: string, orderId: string, status: string, name: string) => {
  if (!toPhone) return;
  
  // Basic formatting: prefix with +91 if not present
  // Clean phone number: keep only digits
  let cleaned = toPhone.replace(/[^0-9]/g, '');
  // If it starts with 91 and is exactly 12 digits, strip the 91
  if (cleaned.startsWith('91') && cleaned.length === 12) {
    cleaned = cleaned.substring(2);
  }
  let formattedPhone = `+91${cleaned}`;

  const statusMessages: Record<string, string> = {
    // Order statuses
    pending: "has been received and is pending confirmation",
    confirmed: "has been confirmed and is in queue",
    preparing: "is now being prepared by our chefs 👨‍🍳",
    ready: "is ready! 🎉",
    delivered: "has been delivered. Enjoy your meal! ☕",
    cancelled: "has been cancelled. We apologize for the inconvenience.",
    
    // Reservation statuses
    "res-pending": "table reservation has been received and is pending confirmation",
    "res-confirmed": "table reservation is confirmed! We look forward to seeing you.",
    "res-cancelled": "table reservation has been cancelled.",
    "res-completed": "table reservation is completed. Thank you for visiting K's Cafe!"
  };

  const isReservation = orderId.startsWith("RES-");
  const displayId = isReservation ? orderId.slice(4, 10) : orderId.slice(-6);
  const typeText = isReservation ? "reservation" : "order";
  
  // Use res- prefix for looking up reservation statuses if needed, or just use the status directly if mapped
  const lookupStatus = isReservation ? `res-${status}` : status;

  const messageStr = `Hi ${name}! Your K's Cafe ${typeText} (${displayId}) ${statusMessages[lookupStatus] || 'has been updated to ' + status}.`;

  const twilioClient = getClient();

  if (!twilioClient) {
    console.log(`\n======================================`);
    console.log(`[MOCK WHATSAPP] To: ${formattedPhone}`);
    console.log(`Message: ${messageStr}`);
    console.log(`(Provide Twilio keys in .env to send real messages)`);
    console.log(`======================================\n`);
    return;
  }

  try {
    await twilioClient.messages.create({
      body: messageStr,
      from: process.env.TWILIO_WHATSAPP_NUMBER || "whatsapp:+14155238886", // Twilio sandbox default
      to: `whatsapp:${formattedPhone}`
    });
    console.log(`Real WhatsApp message sent to ${formattedPhone}`);
  } catch (err) {
    console.error("Twilio error sending WhatsApp:", err);
  }
};
