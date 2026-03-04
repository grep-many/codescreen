import { DashboardButton, ModeToggle } from "@/components";
import { SignedIn, UserButton } from "@clerk/nextjs";
import { CodeIcon } from "lucide-react";
import Link from "next/link";

export const Navbar = () => (
  <header className="border-b">
    <nav className="container mx-auto flex h-16 items-center">
      <Link
        href="/"
        className="mr-6 flex items-center gap-2 font-mono text-2xl font-semibold transition-opacity hover:opacity-80"
      >
        <CodeIcon className="size-8 text-emerald-500" />
        <span className="bg-linear-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
          CodeScreen
        </span>
      </Link>

      {/* <SignedIn> */}
      <div className="ml-auto flex items-center space-x-4">
        <DashboardButton />
        <ModeToggle />
        <UserButton />
      </div>
      {/* </SignedIn> */}
    </nav>
  </header>
);
