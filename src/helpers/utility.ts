export const getWhatsappNumber = (phone: string | undefined) => {
    // Remove everything except numbers
    return phone
        ? phone.replace(/\D/g, "")
        : import.meta.env.VITE_WHATSAPP_NUMBER.replace(/\D/g, "");
};

export const getWhatsappUrl = (phone: string | undefined, message: string) => {
    const whatsappNumber = getWhatsappNumber(phone);
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
};
