import "./globals.css";
import { Fira_Code } from "next/font/google";

const siteMono = Fira_Code({ subsets: ["latin"], display: "swap" });

export const metadata = {
  title: "DESIGN.md",
  description: "A directory of design systems for AI coding agents"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${siteMono.className} bg-[#0a0a0a] text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
