/**
 * Avatar seed and palette for the boring-avatars component (MIT, local rendering:
 * the user's name never leaves the server). The colours mirror the theme tokens
 * in globals.css, because the library takes plain hex strings.
 */
export const AVATAR_COLORS = ["#15803D", "#22C55E", "#FFD600", "#F59E0B", "#1F2937"];

/** The name drives the avatar. Falls back to the email when no name is set. */
export function avatarSeed(user: { name: string | null; email: string }): string {
  return user.name?.trim() || user.email;
}
