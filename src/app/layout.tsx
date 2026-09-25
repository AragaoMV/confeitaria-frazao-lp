import "./globals.css";
import type { Metadata } from "next";
import { Amiri, Chau_Philomene_One } from "next/font/google";

const amiri = Amiri({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-amiri',
});

const chau = Chau_Philomene_One({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-chau',
});

export const metadata: Metadata = {
  // metadataBase resolve caminhos relativos na hora da publicação
  metadataBase: new URL('https://www.marcelafrazaodoces.com.br'), // ATENÇÃO: Troque pelo seu domínio real
  
  title: "Marcela Frazão Doces | Confeitaria Artesanal",
  description: "Doces artesanais feitos com amor em Gama, Santa Maria e Valparaíso.", //[cite: 1]
  keywords: ["confeitaria", "doces artesanais", "bolos", "doces modelados", "festa", "Gama DF", "Valparaíso GO", "Santa Maria DF"],
  
  // Configuração para pré-visualização no WhatsApp e Redes Sociais
  openGraph: {
    title: "Marcela Frazão Doces | Confeitaria",
    description: "Doces artesanais feitos com amor para o seu evento ou dia a dia.",
    url: "https://www.marcelafrazaodoces.com.br", 
    siteName: "Marcela Frazão Doces",
    images: [
      {
        url: "/imagens/logo.png",
        width: 1200,
        height: 630,
        alt: "Bolos e Doces Artesanais Marcela Frazão",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  
  // Garante que o Google rastreie (follow) e indexe (index) a página
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${amiri.variable} ${chau.variable}`}>
      {/* Adicionamos o suppressHydrationWarning aqui no body! */}
      <body 
        className="bg-fundo text-secundaria font-serif antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}