import Avatar from "boring-avatars";
import { AVATAR_COLORS, avatarSeed } from "@/lib/avatar";

interface UserAvatarProps {
  user: { name: string | null; email: string };
  /** Width and height in pixels. */
  size: number;
}

/**
 * The user's profile picture, generated from their name (or email). The same
 * name always gives the same picture. Safe to render on the server.
 */
export function UserAvatar({ user, size }: UserAvatarProps) {
  const label = user.name?.trim() || user.email;
  return (
    <span role="img" aria-label={`Profile picture of ${label}`} className="inline-block shrink-0 rounded-full">
      <Avatar name={avatarSeed(user)} colors={AVATAR_COLORS} variant="beam" size={size} />
    </span>
  );
}
