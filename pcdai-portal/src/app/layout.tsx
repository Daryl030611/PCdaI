import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "PCdaI | Partido Comunista da Igualdade", description: "Igualdade, desenvolvimento e soberania nacional." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="pt-BR"><body>{children}</body></html>; }