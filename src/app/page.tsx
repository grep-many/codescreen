import { Button } from "@/components/ui/button";
import { SignedIn, SignedOut, SignIn, SignInButton, UserAvatar } from "@clerk/nextjs";

export default function Home() {
  return (
    <main className="">
      <SignInButton>
        <Button>Sign in</Button>
      </SignInButton>
    </main>
  );
}
