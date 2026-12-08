/**
 * Signed copy links for the service agreement.
 * The signing record travels in the part of the link after "#", which browsers never send to a
 * server, so client details aren't stored or logged anywhere new. /agreement/signed/ reads it back.
 */
export type SignedCopy = {
  /** Agreement version that was signed. */
  v: string;
  /** The signing record, in order: [label, value]. */
  r: [string, string][];
  /** Consent statements the signer ticked, word for word. */
  c: string[];
};

export function encodeSignedCopy(copy: SignedCopy): string {
  const bytes = new TextEncoder().encode(JSON.stringify(copy));
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeSignedCopy(hash: string): SignedCopy | null {
  try {
    const b64 = hash.replace(/^#/, '').replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
    const copy = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (ch) => ch.charCodeAt(0))));
    if (typeof copy?.v !== 'string' || !Array.isArray(copy.r) || !Array.isArray(copy.c)) return null;
    return copy as SignedCopy;
  } catch {
    return null;
  }
}

/** SHA-256 of the agreement wording on the page, normalised the same way at signing and when viewing. */
export async function agreementFingerprint(): Promise<string> {
  const text = (document.getElementById('agreement-text')?.textContent ?? '').replace(/\s+/g, ' ').trim();
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
