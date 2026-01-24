import { IoLogoGithub } from "react-icons/io";

export const Footer = () => {
  return (
    <footer className="plasmo-flex-shrink-0 plasmo-bg-[#f0f9ff] plasmo-p-3 plasmo-text-center plasmo-border-t plasmo-border-[#e0f2fe]">
      <a
        href="https://github.com/Adedoyin-Emmanuel/leetbase"
        target="_blank"
        rel="noopener noreferrer"
        className="plasmo-flex plasmo-items-center plasmo-justify-center plasmo-gap-2 plasmo-text-xs plasmo-font-medium plasmo-text-primary hover:plasmo-underline"
      >
        <IoLogoGithub className="plasmo-h-3 plasmo-w-3" />
        Contribute to this project on GitHub
      </a>
    </footer>
  );
};
