/**
 * One office number with extensions (edits list, items 13–14).
 * Ext. 1 intake & referrals · Ext. 2 client services (24 hours) · Ext. 3 careers · Ext. 4 human resources
 */
export const MAIN_PHONE = "(972) 325-1598";
export const MAIN_PHONE_TEL = "tel:+19723251598";

export type PhoneExt = 1 | 2 | 3 | 4;

/** "(972) 325-1598, ext. 1" */
export const phoneWithExt = (ext: PhoneExt) => `${MAIN_PHONE}, ext. ${ext}`;

/** "tel:+19723251598,1": the phone dials the extension after the call connects. */
export const telWithExt = (ext: PhoneExt) => `${MAIN_PHONE_TEL},${ext}`;
