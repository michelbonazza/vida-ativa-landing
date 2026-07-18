import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071d45",
};

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = host.includes("localhost") ? "http" : "https";

  return {
    metadataBase: new URL(`${protocol}://${host}`),
    title: "Vida Ativa Academia | Horizontina/RS",
    description: "Musculação, aulas em grupo, treino personalizado e acompanhamento de verdade em Horizontina. Conheça a Vida Ativa Academia.",
    keywords: ["academia em Horizontina", "Vida Ativa Academia", "musculação", "personal trainer", "aulas em grupo"],
    alternates: { canonical: "/" },
    robots: { index: true, follow: true },
    icons: {
      icon: "/images/logo-vida-ativa.png",
      apple: "/images/logo-vida-ativa.png",
    },
    openGraph: {
      title: "Vida Ativa Academia",
      description: "Seu ritmo. Seu treino. Sua vida ativa.",
      type: "website",
      locale: "pt_BR",
      images: [{ url: "/og.png", width: 1536, height: 1024, alt: "Vida Ativa Academia" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Vida Ativa Academia",
      description: "Seu ritmo. Seu treino. Sua vida ativa.",
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
