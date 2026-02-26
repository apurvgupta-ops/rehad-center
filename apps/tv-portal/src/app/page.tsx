"use client";
import { useEffect, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { QRDisplay } from "@/components/tv/QRDisplay";
import { TVHeader } from "@/components/layout/TVHeader";
import { useSession } from "@/hooks/useSession";
import { useRealtimeSession } from "@/hooks/useRealtimeSession";

export default function WelcomePage() {
  const router = useRouter();
  const { session, loading, createSession } = useSession();
  const [mobileUrl] = useState(
    process.env.NEXT_PUBLIC_MOBILE_URL || "http://localhost:3002",
  );

  useEffect(() => {
    createSession();
  }, [createSession]);

  const handleLinked = useCallback(
    (_patientId: string) => {
      if (session) router.push(`/dashboard?token=${session.sessionToken}`);
    },
    [session, router],
  );

  useRealtimeSession({
    sessionToken: session?.sessionToken ?? null,
    onLinked: handleLinked,
  });

  return (
    <div className="flex flex-col h-full">
      <TVHeader />
      <div className="flex-1 flex flex-col items-center justify-center gap-10">
        <h1 className="text-tv-2xl font-bold text-center">
          Welcome to Your Recovery
        </h1>
        <p className="text-tv-base text-gray-300 text-center max-w-3xl">
          Open the recovery link on your phone and scan the QR code below to
          begin.
        </p>
        {loading && <p className="text-tv-sm text-gray-400">Loading...</p>}
        {session && (
          <div className="flex flex-col items-center gap-6">
            <QRDisplay
              value={JSON.stringify({
                token: session.sessionToken,
                url: mobileUrl,
              })}
            />
            <p className="text-tv-xs text-gray-400">
              Visit <span className="text-accent font-bold">{mobileUrl}</span>{" "}
              on your phone
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
