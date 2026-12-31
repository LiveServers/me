import "./globals.css";
import { site } from "../lib/site";
export const metadata = { metadataBase: site };
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.theme||''}catch{}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
