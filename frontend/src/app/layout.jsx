import "./globals.css";
export const metadata = {
  title: "ClientNest | Customer relationship management",
  description:
    "Organize client contacts, schedule follow-ups and track deals through the sales pipeline.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
