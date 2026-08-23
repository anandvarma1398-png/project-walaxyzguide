// WhatsApp integration utilities for PROJECT WALA (Powered by Anand Varma / Guide Classes)

export const DEFAULT_WHATSAPP_NUMBER = '919657060806';

export const getWhatsAppNumber = () => {
  try {
    const saved = localStorage.getItem('projectwala_settings');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.whatsappNumber) return parsed.whatsappNumber;
    }
  } catch (e) {
    // fallback
  }
  return DEFAULT_WHATSAPP_NUMBER;
};

export const generateWhatsAppMessage = (data) => {
  const { type, name, phone, email, username, message, orderId, items, total, address, paymentMode } = data;
  
  switch(type) {
    case 'registration':
      return `Hi, my name is ${name || '[NAME]'}. My phone number is ${phone || '[PHONE]'}. My Gmail is ${email || '[EMAIL]'}. I want to join Guide Classes.`;
    
    case 'password-reset':
      return `Hi, I need to reset my password. My username is: ${username || '[USERNAME]'}. Please help me recover my account on PROJECT WALA.`;
    
    case 'order': {
      const itemsList = Array.isArray(items) 
        ? items.map(item => `• ${item.name} (Qty: ${item.quantity || 1}) - ₹${item.sellingPrice || item.price}`).join('\n')
        : (items || '1x Item');
      return `*NEW ORDER - PROJECT WALA*\n\nOrder ID: ${orderId || 'ORD' + Date.now().toString().slice(-6)}\nName: ${name || 'Customer'}\nPhone: ${phone || 'N/A'}\nDelivery Address: ${address || 'Tuition Center Pickup'}\nPayment Mode: ${paymentMode || 'Cash on Delivery'}\n\n*Items Ordered:*\n${itemsList}\n\n*Total Amount Payable:* ₹${total}\n\nPlease confirm my order. Thank you!`;
    }

    case 'contact':
      return `Hi Anand Sir / Guide Classes, my name is ${name || 'Student'}. My query is:\n\n${message || 'I have a question about courses and study materials.'}`;
    
    default:
      return message || 'Hi PROJECT WALA / Guide Classes (Powered by Anand Varma)';
  }
};

// Generate WhatsApp direct link
export const generateWhatsAppLink = (phoneNumber, message) => {
  const targetNumber = phoneNumber || getWhatsAppNumber();
  const encodedMessage = encodeURIComponent(message);
  const cleanPhone = targetNumber.replace(/\D/g, '');
  const formattedPhone = cleanPhone.length === 10 ? '91' + cleanPhone : cleanPhone;
  return `https://wa.me/${formattedPhone}?text=${encodedMessage}`;
};

// Validate Indian phone number (10 digits starting with 6-9)
export const isValidPhoneNumber = (phone) => {
  if (!phone) return false;
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 && /^[6-9]/.test(digits);
};

// Validate email format
export const isValidEmail = (email) => {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};
