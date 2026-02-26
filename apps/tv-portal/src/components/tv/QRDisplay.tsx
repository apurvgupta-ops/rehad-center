"use client";
import { QRCodeSVG } from "qrcode.react";

interface QRDisplayProps {
  value: string;
  size?: number;
}

export const QRDisplay = ({ value, size = 280 }: QRDisplayProps) => {
  return (
    <div className="bg-white p-6 rounded-2xl inline-block">
      <QRCodeSVG value={value} size={size} level="H" includeMargin={false} />
    </div>
  );
};
