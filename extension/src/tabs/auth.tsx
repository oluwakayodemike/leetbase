import { IoLogoGithub } from "react-icons/io";

import { Button } from "~components/buttton";

export const AuthPrompt = ({ handleAuth }: { handleAuth: () => void }) => {
  return (
    <div className="p-5 h-full flex flex-col justify-center text-center space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Welcome Leetcoder</h2>
        <p className="text-gray-500 mt-2">
          Let's get you started, first authenticate with Github.
        </p>
      </div>

      <Button
        className="w-full bg-[#24292f]  text-white py-6 rounded-full flex items-center justify-center gap-x-2"
        onClick={handleAuth}
      >
        <IoLogoGithub className="h-4 w-4" />
        Authenticate with GitHub
      </Button>
    </div>
  );
};
