export const PHONE_DISPLAY = "011 2721 9357";
export const PHONE_TEL = "+201127219357";      // للاتصال
export const WHATSAPP_NUMBER = "201127219357"; // للواتساب: أرقام بس

/** رابط واتساب برسالة جاهزة */
export const whatsappUrl = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// ضع رابط صفحات العميل هنا
export const FACEBOOK_URL = "#";
export const INSTAGRAM_URL = "#";
export const TIKTOK_URL = "#";