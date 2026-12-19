"use client";

import { Conversation } from "@/app/components/cvi/components/conversation";
import { CVIProvider } from "@/app/components/cvi/components/cvi-provider";
import { useObservableEvent } from "@/app/components/cvi/hooks/cvi-events-hooks";
import { useCallback } from "react";

type TavusInterviewerProps = {
  conversationUrl: string;
  className?: string;
  onTranscript?: (text: string, role: "user" | "pal") => void;
  onSpeakingChange?: (role: "user" | "pal", speaking: boolean) => void;
};

export default function TavusInterviewer({
  conversationUrl,
  className = "",
  onTranscript,
  onSpeakingChange,
}: TavusInterviewerProps) {
  const handleEvent = useCallback(
    (event: any) => {
      if (
        event.message_type !== "conversation" ||
        !event.event_type
      ) {
        return;
      }

      if (event.event_type === "conversation.utterance.streaming") {
        const role = event.properties?.role;

        if (role === "pal" || role === "replica") {
          onTranscript?.(
            event.properties?.speech || "",
            "pal"
          );
        }

        if (role === "user") {
          onTranscript?.(
            event.properties?.speech || "",
            "user"
          );
        }
      }

      if (event.event_type === "conversation.started_speaking") {
        const role = event.properties?.role;

        if (role === "pal" || role === "replica") {
          onSpeakingChange?.("pal", true);
        }

        if (role === "user") {
          onSpeakingChange?.("user", true);
        }
      }

      if (event.event_type === "conversation.stopped_speaking") {
        const role = event.properties?.role;

        if (role === "pal" || role === "replica") {
          onSpeakingChange?.("pal", false);
        }

        if (role === "user") {
          onSpeakingChange?.("user", false);
        }
      }
    },
    [onTranscript, onSpeakingChange]
  );

  useObservableEvent(handleEvent);

  if (!conversationUrl) {
    return (
      <div
        className={`flex min-h-[600px],w-full items-center justify-center rounded-3xl bg-black text-white ${className}`}
      >
        Connecting to AI interviewer...
      </div>
    );
  }

return (
  <div
    className={`w-full overflow-hidden rounded-3xl bg-black ${className}`}
  >
    <CVIProvider>
      <Conversation
        conversationUrl={conversationUrl}
        onLeave={() => {
          console.log("Tavus conversation ended");
        }}
      />
    </CVIProvider>
  </div>
);
}