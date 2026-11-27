// WhatsApp Utility for SAMATH ENGINEERING WORKS
export const WHATSAPP_NUMBER = '919047615098';
export const DISPLAY_PHONE = '9047615098';
export const BUSINESS_NAME = 'SAMATH ENGINEERING WORKS';
export const BUSINESS_LOCATION = 'SAMATH ENGINEERING WORKS - 621 704';

/**
 * Generate a direct WhatsApp click-to-chat URL with properly encoded message
 * @param {string} message 
 * @returns {string}
 */
export const getWhatsAppLink = (message = '') => {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${WHATSAPP_NUMBER}${encoded ? `?text=${encoded}` : ''}`;
};

/**
 * Generate Product Enquiry WhatsApp URL
 * @param {string} productName 
 * @param {string} category 
 * @returns {string}
 */
export const getProductEnquiryLink = (productName, category = '') => {
  const msg = `Hello ${BUSINESS_NAME}, I am interested in ${productName}${category ? ` (${category})` : ''}. Please share the price and availability.`;
  return getWhatsAppLink(msg);
};

/**
 * Generate Service Enquiry WhatsApp URL
 * @param {string} serviceName 
 * @returns {string}
 */
export const getServiceEnquiryLink = (serviceName) => {
  const msg = `Hello, I need your ${serviceName}. Please share the details.`;
  return getWhatsAppLink(msg);
};

/**
 * Open WhatsApp link in new tab or current window depending on device
 * @param {string} url 
 */
export const openWhatsApp = (url) => {
  window.open(url, '_blank', 'noopener,noreferrer');
};
