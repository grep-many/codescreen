"use client";
import Link from "next/link";
import { Button } from "./ui/button";
import { SparklesIcon } from "lucide-react";

export const DashboardButton = () => {
  const isCandidate = false;
  if (isCandidate) return;
  return (
    <Link href={"/dashboard"}>
      <Button className="gap-2 font-medium" size={"sm"}>
        <SparklesIcon className="size-4" />
        Dashboard
      </Button>
    </Link>
  );
};
