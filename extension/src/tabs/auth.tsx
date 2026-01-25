import { IoLogoGithub } from "react-icons/io";

import { Button } from "~components/buttton";

export const AuthPrompt = ({ handleAuth }: { handleAuth: () => void }) => {
  return (
    <div className="plasmo-p-5 plasmo-h-full plasmo-flex plasmo-flex-col plasmo-justify-center plasmo-text-center plasmo-space-y-6">
      <div>
        <h2 className="plasmo-text-2xl plasmo-font-bold plasmo-text-gray-900">Welcome Leetcoder</h2>
        <p className="plasmo-text-gray-500 plasmo-mt-2">
          Let's get you started, first authenticate with Github.
        </p>
      </div>

      <Button
        className="plasmo-w-full plasmo-bg-[#24292f]  plasmo-text-white plasmo-py-6 plasmo-rounded-full plasmo-flex plasmo-items-center plasmo-justify-center plasmo-gap-x-2"
        onClick={handleAuth}
      >
        <IoLogoGithub className="plasmo-h-4 plasmo-w-4" />
        Authenticate with GitHub
      </Button>
    </div>
  );
};
