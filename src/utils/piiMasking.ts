/**
 * PII Masking Utility
 * Masks sensitive personal information: emails, phone numbers, credit cards
 */

// Email pattern: masks middle of local part and domain
const maskEmail = (text: string): string => {
  const emailRegex = /([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  return text.replace(emailRegex, (_, local, domain) => {
    const maskedLocal = local.charAt(0) + "***";
    const domainParts = domain.split(".");
    const maskedDomain = domainParts[0].charAt(0) + "***." + domainParts.slice(1).join(".");
    return `${maskedLocal}@${maskedDomain}`;
  });
};

// Phone number patterns: masks most digits, keeps last 4
const maskPhoneNumber = (text: string): string => {
  // Pattern for "ending in XXXX" or similar
  const endingPattern = /ending in (\d{4})/gi;
  text = text.replace(endingPattern, "ending in ****");
  
  // Full phone numbers (various formats)
  const phoneRegex = /\b(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/g;
  return text.replace(phoneRegex, (match) => {
    const digits = match.replace(/\D/g, "");
    return "***-***-" + digits.slice(-4);
  });
};

// Credit card numbers: masks all but last 4 digits
const maskCreditCard = (text: string): string => {
  // Pattern for credit card numbers (13-19 digits, with or without separators)
  const ccRegex = /\b(\d{4}[-\s]?){3,4}\d{1,4}\b/g;
  return text.replace(ccRegex, (match) => {
    const digits = match.replace(/\D/g, "");
    if (digits.length >= 13 && digits.length <= 19) {
      return "**** **** **** " + digits.slice(-4);
    }
    return match;
  });
};

// Brand/company name masking
const maskBrandName = (text: string): string => {
  // Mask "Next" as a company name (case-insensitive, word boundary)
  return text.replace(/\bNext\b/gi, "[REDACTED]");
};

/**
 * Main PII masking function
 * Applies masking for emails, phone numbers, credit cards, and brand names
 */
export const maskPII = (text: string): string => {
  let maskedText = text;
  
  maskedText = maskEmail(maskedText);
  maskedText = maskPhoneNumber(maskedText);
  maskedText = maskCreditCard(maskedText);
  maskedText = maskBrandName(maskedText);
  
  return maskedText;
};

/**
 * Check if text contains any PII
 */
export const containsPII = (text: string): boolean => {
  return maskPII(text) !== text;
};
