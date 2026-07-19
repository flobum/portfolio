import { Bricolage_Grotesque, Manrope } from "next/font/google";
import "../globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`site-shell ${bricolage.variable} ${manrope.variable} min-h-screen font-body antialiased`}
    >
      {children}
    </div>
  );
}
