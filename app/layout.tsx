import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import BackgroundPaths from "@/components/BackgroundPaths";
import Providers from "@/components/Providers";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata: Metadata = {
  title: "Hassan Abid | Front-End Developer",
  description:
    "Hassan Abid is a Front-End Developer building modern, responsive websites with React, JavaScript and Tailwind CSS.",
};

export const viewport: Viewport = {
  themeColor: "#05070a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <BackgroundPaths />
          <ScrollProgress />
          <div className="relative z-10">{children}</div>
        </Providers>
      </body>
    </html>
  );
}
