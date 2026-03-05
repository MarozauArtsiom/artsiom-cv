import type { Metadata } from "next";
import StyledComponentsRegistry from "@/styles/registry";
import GlobalStyle from "@/styles/GlobalStyle";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import data from "@/lib/data";

export const metadata: Metadata = {
  title: `${data.personal.name} — ${data.personal.title}`,
  description: data.personal.summary,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <StyledComponentsRegistry>
          <GlobalStyle />
          <Header />
          <main>{children}</main>
          <Footer />
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
