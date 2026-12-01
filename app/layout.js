import "./globals.css";

export const metadata = {
  title: "Split the Bill",
  description: "A simple bill splitter that runs on your device.",
};

// Runs before the page paints: use the saved theme, or fall back to the
// system setting, so there is no flash of the wrong theme.
const themeScript = `
try {
  var saved = localStorage.getItem("theme");
  var dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
} catch (e) {}
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
