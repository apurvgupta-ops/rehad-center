import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Recovery Portal",
  description: "Guided post-operative recovery platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <main className="h-screen flex flex-col">{children}</main>
      </body>
    </html>
  );
}
