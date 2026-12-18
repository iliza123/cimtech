export default function NewsletterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <main className="min-w-0">{children}</main>;
}
