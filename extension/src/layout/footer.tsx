import { IoLogoGithub } from "react-icons/io";

export const Footer = () => {
  return (
    <footer className="flex-shrink-0 bg-[#f0f9ff] p-3 text-center border-t border-[#e0f2fe]">
      <a
        href="https://github.com/Adedoyin-Emmanuel/leetbase"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 text-xs font-medium text-primary hover:underline"
      >
        <IoLogoGithub className="h-3 w-3" />
        Star this project on GitHub
      </a>
    </footer>
  );
};
