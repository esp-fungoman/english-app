import './global.css';
import { AdminShell } from '../components/admin-shell';
export const metadata = {
  title: 'Vườn từ vựng · Admin',
  description: 'Quản lý kho từ vựng và lịch học',
  // Authorship for browsers, search engines and anyone reading the source.
  authors: [{ name: 'Ms Minh Phước' }],
  creator: 'Ms Minh Phước',
  publisher: 'Ms Minh Phước',
  other: { copyright: '© 2026 Ms Minh Phước. All rights reserved.' },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>
        <AdminShell>{children}</AdminShell>
      </body>
    </html>
  );
}
