"use client";
import { DeviceSettings, useCall, VideoPreview } from "@stream-io/video-react-sdk";
import { useEffect, useState } from "react";
import { Card } from "./ui/card";
import { CameraIcon, MicIcon, SettingsIcon } from "lucide-react";
import { Switch } from "./ui/switch";
import { Button } from "./ui/button";

export function MeetingSetup({ onSetupComplete }: { onSetupComplete: () => void }) {
  const [isCameraDisabled, setIsCameraDisabled] = useState(true);
  const [isMicDisabled, setIsMicDisabled] = useState(false);

  const call = useCall();

  if (!call) return null;

  useEffect(() => {
    if (isCameraDisabled) call.camera.disable();
    else call.camera.enable();
  }, [isCameraDisabled, call.camera]);

  useEffect(() => {
    if (isMicDisabled) call.microphone.disable();
    else call.microphone.enable();
  }, [isMicDisabled, call.microphone]);

  const handleJoin = async () => {
    await call.join();
    onSetupComplete();
  };

  return (
    <div className="bg-background/95 flex min-h-screen items-center justify-center p-6">
      <div className="mx-auto w-full max-w-300">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* VIDEO PREVIEW CONTAINER */}
          <Card className="flex flex-col p-6 md:col-span-1">
            <div>
              <h1 className="mb-1 text-xl font-semibold">Camera Preview</h1>
              <p className="text-muted-foreground text-sm">Make sure you look good!</p>
            </div>

            {/* VIDEO PREVIEW */}
            <div className="bg-muted/50 relative mt-4 min-h-100 flex-1 overflow-hidden rounded-xl border">
              <div className="absolute inset-0">
                <VideoPreview className="h-full w-full" />
              </div>
            </div>
          </Card>

          {/* CARD CONTROLS */}

          <Card className="p-6 md:col-span-1">
            <div className="flex h-full flex-col">
              {/* MEETING DETAILS  */}
              <div>
                <h2 className="mb-1 text-xl font-semibold">Meeting Details</h2>
                <p className="text-muted-foreground text-sm break-all">{call.id}</p>
              </div>

              <div className="flex flex-1 flex-col justify-between">
                <div className="spacey-6 mt-8">
                  {/* CAM CONTROL */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 flex h-10 w-10 items-center justify-center rounded-full">
                        <CameraIcon className="text-primary h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">Camera</p>
                        <p className="text-muted-foreground text-sm">
                          {isCameraDisabled ? "Off" : "On"}
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={!isCameraDisabled}
                      onCheckedChange={(checked) => setIsCameraDisabled(!checked)}
                    />
                  </div>

                  {/* MIC CONTROL */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 flex h-10 w-10 items-center justify-center rounded-full">
                        <MicIcon className="text-primary h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">Microphone</p>
                        <p className="text-muted-foreground text-sm">
                          {isMicDisabled ? "Off" : "On"}
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={!isMicDisabled}
                      onCheckedChange={(checked) => setIsMicDisabled(!checked)}
                    />
                  </div>

                  {/* DEVICE SETTINGS */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 flex h-10 w-10 items-center justify-center rounded-full">
                        <SettingsIcon className="text-primary h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">Settings</p>
                        <p className="text-muted-foreground text-sm">Configure devices</p>
                      </div>
                    </div>
                    <DeviceSettings />
                  </div>
                </div>

                {/* JOIN BTN */}
                <div className="mt-8 space-y-3">
                  <Button className="w-full" size="lg" onClick={handleJoin}>
                    Join Meeting
                  </Button>
                  <p className="text-muted-foreground text-center text-xs">
                    Do not worry, our team is super friendly! We want you to succeed. 🎉
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
