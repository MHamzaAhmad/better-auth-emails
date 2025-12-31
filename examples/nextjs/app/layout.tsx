import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Better Auth Emails Example',
    description: 'Example app showing better-auth-emails integration',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif' }}>
                <main style={{ maxWidth: 800, margin: '0 auto', padding: 20 }}>
                    {children}
                </main>
            </body>
        </html>
    );
}
