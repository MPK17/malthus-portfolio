import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Malthus Nana | IT Infrastructure & Operations', description: 'Portfolio de Malthus Nana — administration systèmes, production IT, gestion de transition et coordination opérationnelle.', metadataBase: new URL('https://malthusnana.com'), openGraph: { title: 'Malthus Nana | IT Infrastructure & Operations', description: 'Systems Administration · IT Production · Transition Management', url: 'https://malthusnana.com', siteName: 'Malthus Nana', type: 'website', images: [{ url: '/images/portrait.jpg', width: 800, height: 800, alt: 'Malthus Nana' }] } };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="fr"><body>{children}</body></html>; }
