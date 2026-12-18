import "./globals.css";
export const metadata = {
  title: "CommerceAI • Store inventory",
  description:
    "Manage stock, compare products and reserve units at the current price.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
