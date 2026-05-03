import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChurnGuard – Predict Which Customers Will Churn Next Month",
  description: "Analyzes usage patterns, support tickets, and billing data to predict customer churn 30 days in advance with actionable retention suggestions."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8fc898f3-48d1-4974-a5b8-39c73eb84b48"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
