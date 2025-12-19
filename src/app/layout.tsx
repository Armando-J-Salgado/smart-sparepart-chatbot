import type { Metadata } from "next";
import {work} from '@/app/ui/fonts';
import "@/app/ui/globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s | Buscador de Repuestos",
    default: "Buscador de Repuestos",
  },
  description: "El agente con IA que te ahorra tiempo buscando repuestos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${work.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
