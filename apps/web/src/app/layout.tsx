import './global.css';

export const metadata = {
  title: 'Học từ vựng',
  description: 'Luyện từ tiếng Anh tiểu học',
  // Authorship for browsers, search engines and anyone reading the source.
  authors: [{ name: 'Ms Minh Phước' }],
  creator: 'Ms Minh Phước',
  publisher: 'Ms Minh Phước',
  other: { copyright: '© 2026 Ms Minh Phước. All rights reserved.' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="shell">{children}</div>
      </body>
    </html>
  );
}
