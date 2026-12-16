// Business phone: 08048060834 -> International India WhatsApp format: 918048060834
export const WHATSAPP_NUMBER = '918048060834';

export function getWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export function getProductWhatsAppUrl(productName) {
  const cleanName = productName || 'your apparel products';
  return getWhatsAppUrl(
    `Hello MK Textiles, I am interested in ${cleanName}. Please share the details and wholesale quotation.`
  );
}

export function getGeneralQuoteWhatsAppUrl(customContext = '') {
  const message = customContext
    ? `Hello MK Textiles, I would like to request a wholesale quotation for ${customContext}. Please share details.`
    : 'Hello MK Textiles, I would like to enquire about bulk apparel manufacturing and request a wholesale quotation.';
  return getWhatsAppUrl(message);
}

export function getCustomisationWhatsAppUrl() {
  return getWhatsAppUrl(
    'Hello MK Textiles, I am looking for customised apparel with our logo, colours and branding. Please share customisation options and wholesale quotation.'
  );
}
