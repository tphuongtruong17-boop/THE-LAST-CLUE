import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "THE LAST CLUE — Hồ sơ điều tra",
  description: "Trò chơi điều tra trinh thám nhiều người chơi."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>{children}</body></html>;
}
