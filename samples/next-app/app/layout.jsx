import "./globals.css";
import { ToddlerProvider } from "./provider";

export const metadata = {
  title: "Toddler UI Next sample",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-tui-mode="adult">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>
      <body>
        <ToddlerProvider>{children}</ToddlerProvider>
      </body>
    </html>
  );
}
