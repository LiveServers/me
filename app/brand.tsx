import icons from "./icons.json";
import {
  Linkedin,
  Github,
  Facebook,
  Instagram,
  Link2,
  Music2,
  BookOpen,
  Play,
} from "lucide-react";
export function Brand({ name }: { name: string }) {
  const path = (icons as Record<string, string>)[name.toLowerCase()];
  const Icon =
    (
      {
        LinkedIn: Linkedin,
        GitHub: Github,
        Facebook,
        Instagram,
        TikTok: Music2,
        Medium: BookOpen,
        YouTube: Play,
      } as Record<string, typeof Link2>
    )[name] || Link2;
  return path ? (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden
    >
      <path d={path} />
    </svg>
  ) : (
    <Icon size={20} aria-hidden />
  );
}
