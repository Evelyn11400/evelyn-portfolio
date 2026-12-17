import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Evelyn Li — Digital Designer & Creative Marketer",
  description: "Evelyn Li is a digital designer and creative marketer focused on social media, short-form video, visual design and digital experiences.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body>{children}</body></html>}
