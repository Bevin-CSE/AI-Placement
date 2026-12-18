"use client";

import { useEffect, useRef, useState } from "react";
import * as sdk from "@d-id/client-sdk";

type DIDInterviewerProps = {
  text?: string;
  speakTrigger?: number;
  onSpeakingChange?: (speaking: boolean) => void;
};

export default function DIDInterviewer({
  text = "Hello! Welcome to your mock technical interview. Let's begin.",
  speakTrigger = 0,
  onSpeakingChange,
}: DIDInterviewerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const agentManagerRef = useRef<any>(null);
  const lastSpeakTriggerRef = useRef<number>(0);

  // Keep the latest callback without restarting the D-ID connection.
  const onSpeakingChangeRef = useRef(onSpeakingChange);

  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    onSpeakingChangeRef.current = onSpeakingChange;
  }, [onSpeakingChange]);

  /*
   * IMPORTANT:
   * This effect must run only once when the component mounts.
   * Do NOT put onSpeakingChange in this dependency array.
   */
  useEffect(() => {
    let mounted = true;

    async function connectAgent() {
      try {
        const agentId = process.env.NEXT_PUBLIC_DID_AGENT_ID;
        const clientKey = process.env.NEXT_PUBLIC_DID_CLIENT_KEY;

        if (!agentId || !clientKey) {
          throw new Error(
            "D-ID Agent ID or Client Key is missing from .env.local"
          );
        }

        const callbacks = {
          onSrcObjectReady(value: MediaStream) {
            if (videoRef.current) {
              videoRef.current.srcObject = value;

              videoRef.current.play().catch(() => {});
            }

            return value;
          },

          onVideoStateChange(state: string) {
            console.log("D-ID video state:", state);

            if (!mounted) return;

            if (state === "STOP") {
              onSpeakingChangeRef.current?.(false);
            } else {
              onSpeakingChangeRef.current?.(true);
            }
          },

          onConnectionStateChange(state: string) {
            console.log("D-ID connection state:", state);

            if (!mounted) return;

            if (state === "connected") {
              setConnected(true);
              setLoading(false);
              setError("");
            }

            if (
              state === "disconnected" ||
              state === "closed" ||
              state === "fail"
            ) {
              setConnected(false);
            }
          },

          onError(error: any) {
            console.error("D-ID error:", error);

            if (!mounted) return;

            setError(
              error?.message ||
                "D-ID connection error. Please check your D-ID credits."
            );

            setLoading(false);
            setConnected(false);

            onSpeakingChangeRef.current?.(false);
          },
        };

        const agentManager = await sdk.createAgentManager(agentId, {
          auth: {
            type: "key",
            clientKey,
          },
          callbacks,
        });

        if (!mounted) {
          await agentManager.disconnect();
          return;
        }

        agentManagerRef.current = agentManager;

        await agentManager.connect();

        if (mounted) {
          setConnected(true);
          setLoading(false);
        }
      } catch (err: any) {
        console.error("Failed to connect D-ID agent:", err);

        if (!mounted) return;

        setConnected(false);
        setLoading(false);

        setError(
          err?.message ||
            "Failed to connect D-ID agent. Please check your D-ID credits."
        );

        onSpeakingChangeRef.current?.(false);
      }
    }

    connectAgent();

    return () => {
      mounted = false;

      if (agentManagerRef.current) {
        try {
          agentManagerRef.current.disconnect();
        } catch {}

        agentManagerRef.current = null;
      }
    };
  }, []);

  /*
   * Automatically make the D-ID avatar speak whenever
   * speakTrigger changes.
   */
  useEffect(() => {
    if (!connected) return;
    if (!agentManagerRef.current) return;
    if (!text.trim()) return;
    if (speakTrigger === 0) return;

    if (lastSpeakTriggerRef.current === speakTrigger) {
      return;
    }

    lastSpeakTriggerRef.current = speakTrigger;

    async function speakWithAvatar() {
      try {
        onSpeakingChangeRef.current?.(true);

        await agentManagerRef.current.speak({
          type: "text",
          input: text,
        });
      } catch (err) {
        console.error("D-ID speak error:", err);

        onSpeakingChangeRef.current?.(false);
      }
    }

    speakWithAvatar();
  }, [connected, text, speakTrigger]);

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="relative overflow-hidden rounded-2xl bg-black shadow-xl">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted={false}
          className="aspect-video w-full object-cover"
        />

        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/70 text-white">
            Connecting interviewer...
          </div>
        )}

        {error && (
          <div className="absolute bottom-0 left-0 right-0 bg-red-600/90 p-3 text-sm font-medium text-white">
            {error}
          </div>
        )}

        {connected && (
          <div className="absolute left-3 top-3 rounded-full bg-green-500 px-3 py-1 text-xs font-medium text-white">
            AI Interviewer Connected
          </div>
        )}
      </div>
    </div>
  );
}