/**
 * PII Masking Utility
 * Masks sensitive personal information in text according to data protection standards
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
  
  // Full phone numbers
  const phoneRegex = /\b(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/g;
  return text.replace(phoneRegex, (match) => {
    const digits = match.replace(/\D/g, "");
    return "***-***-" + digits.slice(-4);
  });
};

// Name patterns: masks names when they appear after common identifiers
const maskName = (text: string): string => {
  // Pattern for "name is X" or "It's X" or "This is X"
  const namePatterns = [
    /(?:my name is|name is|I'm|I am|this is|it's)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/gi,
    /(?:full name[^:]*:|name[^:]*:)\s*([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/gi,
  ];
  
  namePatterns.forEach(pattern => {
    text = text.replace(pattern, (match, name) => {
      const maskedName = name.split(/\s+/).map((part: string) => 
        part.charAt(0) + "***"
      ).join(" ");
      return match.replace(name, maskedName);
    });
  });
  
  return text;
};

// Address patterns: masks street numbers and postcodes
const maskAddress = (text: string): string => {
  // UK postcodes
  const postcodeRegex = /\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/gi;
  text = text.replace(postcodeRegex, "*** ***");
  
  // Street numbers
  const streetNumberRegex = /\b(\d+)\s+([\w\s]+(?:street|road|avenue|lane|drive|way|close|court|place|crescent))\b/gi;
  text = text.replace(streetNumberRegex, "*** $2");
  
  return text;
};

// Item/Order numbers: partially mask product codes
const maskItemNumber = (text: string): string => {
  // Pattern like "Q 62699" or "262699"
  const itemPattern = /\b([A-Z]?\s?)(\d{5,})\b/gi;
  return text.replace(itemPattern, (_, prefix, number) => {
    const masked = number.slice(0, 2) + "***";
    return (prefix || "") + masked;
  });
};

// Financial amounts: keep visible but could be masked if needed
const maskFinancialAmount = (text: string): string => {
  // Currently keeping amounts visible for audit purposes
  // Uncomment below to mask:
  // const amountRegex = /£\d+(?:,\d{3})*(?:\.\d{2})?/g;
  // return text.replace(amountRegex, "£***");
  return text;
};

/**
 * Main PII masking function
 * Applies all masking rules to the input text
 */
export const maskPII = (text: string): string => {
  let maskedText = text;
  
  maskedText = maskEmail(maskedText);
  maskedText = maskPhoneNumber(maskedText);
  maskedText = maskName(maskedText);
  maskedText = maskAddress(maskedText);
  maskedText = maskItemNumber(maskedText);
  maskedText = maskFinancialAmount(maskedText);
  
  return maskedText;
};

/**
 * Check if text contains any PII
 */
export const containsPII = (text: string): boolean => {
  return maskPII(text) !== text;
};
