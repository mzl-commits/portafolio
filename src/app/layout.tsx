import type { Metadata } from "next";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yuri Mamani Machaca | Full-Stack Developer & Technical Lead",
  description:
    "Portafolio profesional de Yuri Mamani Machaca — Full-Stack Developer, Backend Python/Django, PostgreSQL, React, TypeScript e IoT. Proyectos: Incalpaca SGTB, LogiSmart, Fama, Municipalidad de Choco y PROMUBE.",
  keywords: [
    "Yuri Mamani Machaca",
    "Full-Stack Developer",
    "Python",
    "Django",
    "React",
    "TypeScript",
    "PostgreSQL",
    "LogiSmart",
    "Incalpaca",
    "Fama",
    "Arequipa",
    "Portfolio",
  ],
  openGraph: {
    title: "Yuri Mamani Machaca | Full-Stack Developer & Technical Lead",
    description:
      "Proyectos en producción: Incalpaca SGTB, LogiSmart IoT, Fama, Municipalidad de Choco y PROMUBE.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0b0b0c] text-zinc-100">
        {children}
      </body>
    </html>
  );
}
