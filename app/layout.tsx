import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GitHub Hiring Skill Extractor",
  description: "Extract real skills from GitHub profiles automatically. Analyze repos, frameworks, code quality, and contribution patterns for smarter hiring decisions."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="229346a1-f53f-47b4-b824-035eb93eaa86"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
