import "./globals.css";

export const metadata = {
  title: "Dashboard",
  description: "Dashboard Application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
