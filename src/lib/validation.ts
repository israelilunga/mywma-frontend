const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isValidEmail = (value: string) => value.length <= 254 && EMAIL_RE.test(value.trim());
/** 8 caractères minimum ; 128 maximum pour éviter les entrées démesurées (hachage coûteux côté serveur). */
export const isValidPassword = (value: string) => value.length >= 8 && value.length <= 128;
export const isValidOtp = (value: string) => /^\d{6}$/.test(value);
