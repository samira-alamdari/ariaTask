import './globals.css';
import Providers from './providers';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main className='py-2 px-4'>
        <Providers>{children}</Providers>
        </main>
      </body>
    </html>
  );
}
