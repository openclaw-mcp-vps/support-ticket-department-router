import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TicketRouter — Auto-route support tickets to the right department",
  description: "AI analyzes support tickets and automatically routes to the correct department with confidence scores. Integrates with Zendesk, Intercom, and Freshdesk."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d600308a-17a7-4edf-9258-9cb27b9a7fbb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
