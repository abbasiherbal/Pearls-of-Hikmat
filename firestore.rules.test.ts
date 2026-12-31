/**
 * Security Rules Verification Spec — Mufradat Unani Materia Medica
 * Documents expected outcomes for the "Dirty Dozen" adversarial payloads
 * defined in security_spec.md when executed against the Firestore Emulator
 * (@firebase/rules-unit-testing).
 */

export const DIRTY_DOZEN_CASES = [
  { id: 1, name: 'Unauthenticated create on /monographs/bad-1', expect: 'PERMISSION_DENIED' },
  { id: 2, name: 'Unverified email create on /monographs/bad-2', expect: 'PERMISSION_DENIED' },
  { id: 3, name: 'Spoofed admin email with email_verified=false delete', expect: 'PERMISSION_DENIED' },
  { id: 4, name: 'Owner spoofing (ownerId !== auth.uid) on create', expect: 'PERMISSION_DENIED' },
  { id: 5, name: 'Shadow field injection (isAdminApproved: true)', expect: 'PERMISSION_DENIED' },
  { id: 6, name: 'Value poisoning (englishName > 120 chars)', expect: 'PERMISSION_DENIED' },
  { id: 7, name: 'Client-forged createdAt timestamp', expect: 'PERMISSION_DENIED' },
  { id: 8, name: 'Immutable ownerId/createdAt modification on update', expect: 'PERMISSION_DENIED' },
  { id: 9, name: 'Invalid / >128 char monograph document ID', expect: 'PERMISSION_DENIED' },
  { id: 10, name: 'Array overflow (>15 items in afal)', expect: 'PERMISSION_DENIED' },
  { id: 11, name: 'Reading another user private draft monograph', expect: 'PERMISSION_DENIED' },
  { id: 12, name: 'Cross-user read/write on /users/{other}/bookmarks/*', expect: 'PERMISSION_DENIED' },
] as const;

export const ADDITIONAL_RED_TEAM_CASES = [
  { id: 13, name: 'Non-admin setting verificationStatus to verified-primary', expect: 'PERMISSION_DENIED' },
  { id: 14, name: 'Public catalog list query where visibility == "public"', expect: 'ALLOWED' },
] as const;
