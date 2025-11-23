import validator from "validator";

// Validate URL: must include http:// or https://
export function isValidURL(url) {
  if (!url) return false;
  return validator.isURL(url, {
    require_protocol: true, // must include http:// or https://
    protocols: ["http", "https"],
  });
}

// Validate custom short code: A–Z, a–z, 0–9, length 6–8
export function isValidCode(code) {
  return /^[A-Za-z0-9]{6,8}$/.test(code);
}
