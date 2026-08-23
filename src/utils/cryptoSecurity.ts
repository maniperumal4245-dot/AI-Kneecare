/**
 * Cryptographic utility for generating secure SHA-256 digital document audit digests
 * and verification signatures using the standard browser Web Crypto API.
 */
export async function generateDocumentDigest(payload: object | string): Promise<{
  hash: string;
  shortHash: string;
  timestamp: string;
  verificationId: string;
}> {
  const content = typeof payload === 'string' ? payload : JSON.stringify(payload);
  const encoder = new TextEncoder();
  const data = encoder.encode(content);
  
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  
  const shortHash = `${hashHex.slice(0, 8).toUpperCase()}-${hashHex.slice(8, 16).toUpperCase()}`;
  const timestamp = new Date().toISOString();
  const verificationId = `SEC-SIG-${Date.now().toString(36).toUpperCase()}-${hashHex.slice(0, 6).toUpperCase()}`;

  return {
    hash: hashHex,
    shortHash,
    timestamp,
    verificationId
  };
}
