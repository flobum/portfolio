import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rohan Fleming — Design & Product Owner",
  description:
    "Portfolio of Rohan Fleming — 10 years in product design, with experience at Atlassian, Dovetail, and Zitcha.",
  openGraph: {
    title: "Rohan Fleming — Design & Product Owner",
    description:
      "Product designer and product owner based in Sydney, with a decade of experience building enterprise and consumer products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
