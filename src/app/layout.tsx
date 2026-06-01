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

const themeInitScript = `
(function(){
  try {
    var m = localStorage.getItem('theme-mode');
    if (m !== 'light' && m !== 'dark') {
      m = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', m);
    if (m === 'dark') {
      document.documentElement.style.backgroundColor = '#0f172a';
      document.documentElement.style.color = '#e2e8f0';
    }
  } catch(e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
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
