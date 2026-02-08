import Image from "next/image";
import { Loader } from "lucide-react";

export default function CallbackPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4 text-center">
      <div className="flex flex-col items-center space-y-6 max-w-md mx-auto">
        <Image
          src="/logo.svg"
          alt="LeetBase Logo"
          width={40}
          height={40}
          priority
        />
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">
            Authenticating with GitHub
          </h1>
          <p className="text-muted-foreground">
            Please wait while we securely complete your login. You will be
            redirected back to the extension shortly.
          </p>
          <br />
          <div className="flex justify-center pt-2">
            <Loader className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
}
