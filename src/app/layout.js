import "./globals.css";

export const metadata = {
  title: "For You ❤️",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
