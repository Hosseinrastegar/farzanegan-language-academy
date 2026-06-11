import type {Metadata} from 'next';
import { Vazirmatn } from 'next/font/google';
import './globals.css';

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  variable: '--font-vazirmatn',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'آکادمی زبان انگلیسی | استاد دانشگاه آزاد مشهد',
  description: 'یادگیری اصولی زبان انگلیسی زیر نظر استاد دانشگاه آزاد مشهد',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="font-sans antialiased bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-50 transition-colors duration-300" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
