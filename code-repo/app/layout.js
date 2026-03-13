export const metadata = {
  title: 'Next.js Fullstack Starter',
  description: 'A fullstack Next.js app managed by pnpm'
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body style={{ fontFamily: 'Arial, sans-serif', margin: 0, padding: '2rem', lineHeight: 1.5 }}>
        {children}
      </body>
    </html>
  );
}
