const defaultBusinessContext = `Business Name: Glam Studio by Priya
Business Type: Salon & Makeup Studio
Location: Koramangala, Bengaluru
Timings: Tuesday–Sunday, 10:00 AM – 8:00 PM (Closed on Mondays)
Contact: 9876543210

SERVICES & PRICING:
- Haircut (Women) – ₹350
- Haircut + Blow Dry – ₹550
- Bridal Makeup (Basic) – ₹5,000
- Bridal Makeup (Premium) – ₹12,000
- Threading (Eyebrows) – ₹50
- Waxing (Full Arms) – ₹200
- Facial (Basic) – ₹600

FAQs:
- Appointment needed? Yes, walk-ins accepted only if slots are available.
- Parking: Available in the basement of the building (free for 2 hours)
- Offers: 20% off on all services for first-time customers`;

const defaultCustomerMessage = 'Sis bata dena, eyebrows aur waxing ka kitna charge hoga? Aur Sunday ko slot milega?';

const businessContextInput = document.querySelector('#businessContext');
const customerMessageInput = document.querySelector('#customerMessage');
const replyOutput = document.querySelector('#replyOutput');
const copyReplyButton = document.querySelector('#copyReply');

function detectHinglish(message) {
  return /\b(sis|bata|kitna|kya|hai|slot|milega|yaar|bhai|didi|aap|karna|chahiye|haan|nahi)\b/i.test(message);
}

function getLine(context, label) {
  const line = context.split('\n').find((item) => item.toLowerCase().startsWith(label.toLowerCase()));
  return line?.split(':').slice(1).join(':').trim();
}

function extractServiceLines(context, message) {
  const lines = context.split('\n').filter((line) => line.trim().startsWith('-'));
  const normalizedMessage = message.toLowerCase();
  return lines.filter((line) => {
    const serviceName = line.split('–')[0].replace('-', '').toLowerCase();
    return serviceName.split(/\s|\(|\)/).some((word) => word.length > 3 && normalizedMessage.includes(word));
  });
}

function generateDemoReply(context, message) {
  const isHinglish = detectHinglish(message);
  const location = getLine(context, 'Location');
  const timings = getLine(context, 'Timings');
  const contact = getLine(context, 'Contact');
  const matchedServices = extractServiceLines(context, message);
  const asksSlot = /slot|appointment|book|booking|available|sunday|monday|tuesday|wednesday|thursday|friday|saturday/i.test(message);
  const asksParking = /parking|park/i.test(message);

  if (matchedServices.length) {
    const serviceList = matchedServices.map((line) => `• ${line.replace('- ', '')}`).join('\n');
    return isHinglish
      ? `Hii! 😊 Bilkul, yeh details hain:\n\n${serviceList}\n\n${asksSlot && timings ? `Humare timings: ${timings}. ` : ''}${contact ? `Slot book karni ho toh ${contact} par WhatsApp/call kar do` : 'Apna preferred date aur time share kar do'} — hum aapki booking help kar denge! 📅`
      : `Hi! 😊 Here are the details:\n\n${serviceList}\n\n${asksSlot && timings ? `Our timings are ${timings}. ` : ''}${contact ? `To book, call or WhatsApp us on ${contact}` : 'Share your preferred date and time'} and we’ll help you reserve a slot! 📅`;
  }

  if (asksParking && context.toLowerCase().includes('parking')) {
    const parking = context.split('\n').filter((line) => /parking/i.test(line)).join('\n');
    return isHinglish
      ? `Haan bilkul! 😊\n\n${parking}\n\n${location ? `Hum ${location} mein hain. ` : ''}Aap kab visit karna chahenge?`
      : `Yes, absolutely! 😊\n\n${parking}\n\n${location ? `We’re at ${location}. ` : ''}Would you like to visit us today?`;
  }

  return isHinglish
    ? `Yeh achha sawaal hai! 😊 Abhi exact detail business context mein available nahi hai.\n\nAap apna phone number share kar dein — owner/team aapko personally call back karke help karega. 📞`
    : `That’s a great question! 😊 We don’t have that exact detail in the business context right now.\n\nCould you share your phone number? The owner or team can call you back personally and help. 📞`;
}

function updateReply() {
  replyOutput.textContent = generateDemoReply(businessContextInput.value, customerMessageInput.value);
}

businessContextInput.value = defaultBusinessContext;
customerMessageInput.value = defaultCustomerMessage;
updateReply();

businessContextInput.addEventListener('input', updateReply);
customerMessageInput.addEventListener('input', updateReply);
copyReplyButton.addEventListener('click', async () => {
  await navigator.clipboard.writeText(replyOutput.textContent);
  copyReplyButton.textContent = 'Copied!';
  setTimeout(() => { copyReplyButton.textContent = 'Copy'; }, 1800);
});
