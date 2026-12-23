import { social } from "@/public/data/social";
import { FaBehance, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const icons = { WhatsApp: FaWhatsapp, LinkedIn: FaLinkedin, GitHub: FaGithub, Behance: FaBehance };

export default function SocialMedia() {
  return (
    <div className="flex gap-2 pt-3">
      {social.map(({ name, link }) => {
        const Icon = icons[name];
        return (
          <a
            key={name}
            href={link}
            aria-label={name}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-400 bg-white text-xl transition-colors hover:bg-black hover:text-white dark:bg-black dark:hover:bg-white dark:hover:text-black">
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
