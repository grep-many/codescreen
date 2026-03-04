import { CallRecording } from "@stream-io/video-react-sdk";
import { toast } from "sonner";
import { format } from "date-fns";
import { calculateRecordingDuration } from "@/lib";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { CalendarIcon, ClockIcon, CopyIcon, PlayIcon } from "lucide-react";
import { Button } from "./ui/button";

export function RecordingCard({ recording }: { recording: CallRecording }) {
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(recording.url);
      toast.success("Recording link copied to clipboard");
    } catch (error) {
      toast.error("Failed to copy link to clipboard");
    }
  };

  const formattedStartTime = recording.start_time
    ? format(new Date(recording.start_time), "MMM d, yyyy, hh:mm a")
    : "Unknown";

  const duration =
    recording.start_time && recording.end_time
      ? calculateRecordingDuration(recording.start_time, recording.end_time)
      : "Unknown duration";

  return (
    <Card className="group transition-all hover:shadow-md">
      {/* CARD HEADER */}
      <CardHeader className="space-y-1">
        <div className="space-y-2">
          <div className="flex flex-col gap-1.5">
            <div className="text-muted-foreground flex items-center gap-2 text-sm">
              <CalendarIcon className="h-3.5 w-3.5" />
              <span>{formattedStartTime}</span>
            </div>
            <div className="text-muted-foreground flex items-center gap-2 text-sm">
              <ClockIcon className="h-3.5 w-3.5" />
              <span>{duration}</span>
            </div>
          </div>
        </div>
      </CardHeader>

      {/* CARD CONTENT */}

      <CardContent>
        <div
          className="bg-muted/50 group flex aspect-video w-full cursor-pointer items-center justify-center rounded-lg"
          onClick={() => window.open(recording.url, "_blank")}
        >
          <div className="bg-background/90 group-hover:bg-primary flex size-12 items-center justify-center rounded-full transition-colors">
            <PlayIcon className="text-muted-foreground group-hover:text-primary-foreground size-6 transition-colors" />
          </div>
        </div>
      </CardContent>
      <CardFooter className="gap-2">
        <Button className="flex-1" onClick={() => window.open(recording.url, "_blank")}>
          <PlayIcon className="mr-2 size-4" />
          Play Recording
        </Button>
        <Button variant="secondary" onClick={handleCopyLink}>
          <CopyIcon className="size-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
