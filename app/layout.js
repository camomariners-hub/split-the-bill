import "./globals.css";

export const metadata = {
  title: "Split the Bill",
  description: "A simple bill splitter that runs on your device.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
