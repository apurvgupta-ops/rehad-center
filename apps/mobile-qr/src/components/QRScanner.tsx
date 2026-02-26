"use client";

import { useEffect, useRef, useState } from "react";

interface QRScannerProps {
  onScan: (data: string) => void;
  onError?: (error: string) => void;
}

export const QRScanner = ({ onScan, onError }: QRScannerProps) => {
  const scannerRef = useRef<HTMLDivElement>(null);
  const html5QrCodeRef = useRef<any>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    let mounted = true;

    const startScanner = async () => {
      try {
        const { Html5Qrcode } = await import("html5-qrcode");
        if (!mounted || !scannerRef.current) return;

        const scannerId = "qr-reader";
        scannerRef.current.id = scannerId;

        const html5QrCode = new Html5Qrcode(scannerId);
        html5QrCodeRef.current = html5QrCode;

        await html5QrCode.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 250, height: 250 } },
          (decodedText) => {
            onScan(decodedText);
            html5QrCode.stop().catch(() => {});
          },
          () => {}
        );

        if (mounted) setStarted(true);
      } catch (err) {
        if (mounted) {
          onError?.(
            "Camera access denied. Please allow camera permissions."
          );
        }
      }
    };

    startScanner();

    return () => {
      mounted = false;
      if (html5QrCodeRef.current) {
        html5QrCodeRef.current.stop().catch(() => {});
      }
    };
  }, [onScan, onError]);

  return (
    <div className="space-y-4">
      <div
        ref={scannerRef}
        className="rounded-xl overflow-hidden bg-black"
        style={{ minHeight: 300 }}
      />
      {!started && (
        <p className="text-center text-gray-500 text-sm">
          Starting camera...
        </p>
      )}
      <p className="text-center text-sm text-gray-600">
        Point your camera at the QR code on the TV screen
      </p>
    </div>
  );
};
