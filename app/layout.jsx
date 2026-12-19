import './globals.css';

export const metadata = {
  title: 'Anni Drumm — Nordic by nature. Digital by passion.',
  description: 'Anni Drumm — digital health, design, human behaviour and technology. Explore selected independent projects.',
  icons: { icon: '/icon.png' },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
