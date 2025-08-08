export const metadata = {
  title: "Qyou – Kö",
  description: "Snygg kö-app med Supabase",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
