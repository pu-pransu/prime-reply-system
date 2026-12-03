import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { TopBar } from "@/components/TopBar";

export const metadata: Metadata = {
  title: "Prime Replies",
  description: "Team inbox for Elite Prime investor emails",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <TopBar />
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
