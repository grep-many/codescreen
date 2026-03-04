"use client";

import { useUserRole } from "@/hooks";
import { useRouter } from "next/navigation";
import { LoaderUI, InterviewScheduleUI } from "@/components";

function SchedulePage() {
  const router = useRouter();

  const { isInterviewer, isLoading } = useUserRole();

  if (isLoading) return <LoaderUI />;
  if (!isInterviewer) return router.push("/");

  return <InterviewScheduleUI />;
}
export default SchedulePage;
