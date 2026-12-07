/**
 * Builds an avatar URL from mc-heads.net using the player's IGN.
 * Bedrock players typically prefix with a dot (e.g. `.PlayerName`),
 * so we strip the leading dot for skin lookup or fall back cleanly on error.
 */
export function getMinecraftAvatarUrl(ign: string, size = 64): string {
  const cleaned = ign.trim().replace(/^\./, '');
  if (!cleaned) {
    return '/images/logo.webp';
  }
  return `https://mc-heads.net/avatar/${encodeURIComponent(cleaned)}/${size}`;
}

export function isValidMinecraftIgn(ign: string): boolean {
  const trimmed = ign.trim();
  // Allow standard Java (3-16 alphanumeric/underscore) or Bedrock dot-prefix
  return /^\.?[A-Za-z0-9_]{3,16}$/.test(trimmed);
}
