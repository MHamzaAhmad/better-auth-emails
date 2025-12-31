import {
    Body,
    Button,
    Container,
    Head,
    Heading,
    Hr,
    Html,
    Link,
    Preview,
    Section,
    Text,
} from '@react-email/components';
import * as React from 'react';

interface MagicLinkEmailProps {
    url: string;
    userName?: string;
    appName: string;
    expiresIn?: string;
    primary: string;
    primaryForeground: string;
    background: string;
    foreground: string;
    muted: string;
    mutedForeground: string;
    border: string;
}

export const MagicLinkEmail = ({
    url = 'https://example.com/magic',
    userName = 'there',
    appName = 'MyApp',
    expiresIn = '15 minutes',
    primary = '#8b5cf6',
    primaryForeground = '#ffffff',
    background = '#fafafa',
    foreground = '#18181b',
    muted = '#f4f4f5',
    mutedForeground = '#71717a',
    border = '#e4e4e7',
}: MagicLinkEmailProps) => {
    const previewText = `Sign in to ${appName}`;

    return (
        <Html>
            <Head />
            <Preview>{previewText}</Preview>
            <Body style={{ ...main, backgroundColor: muted }}>
                <Container style={container}>
                    <Section style={{ ...card, backgroundColor: background, borderColor: border }}>
                        <Section style={{ ...headerBar, backgroundColor: primary }} />

                        <Section style={cardContent}>
                            <Heading style={{ ...heading, color: foreground }}>
                                {appName}
                            </Heading>

                            <Heading as="h2" style={{ ...subheading, color: foreground }}>
                                Sign In
                            </Heading>

                            <Text style={{ ...paragraph, color: foreground }}>
                                Hey {userName}! ✨
                            </Text>
                            <Text style={{ ...paragraph, color: foreground }}>
                                Click below to sign in to your account instantly.
                                No password needed!
                            </Text>

                            <Button
                                style={{
                                    ...button,
                                    backgroundColor: primary,
                                    color: primaryForeground,
                                }}
                                href={url}
                            >
                                Sign In →
                            </Button>

                            <Text style={{ ...hint, color: mutedForeground }}>
                                Link expires in {expiresIn}
                            </Text>

                            <Hr style={{ ...hr, borderColor: border }} />

                            <Text style={{ ...small, color: mutedForeground }}>
                                Or copy: <Link style={{ color: primary }} href={url}>{url}</Link>
                            </Text>
                        </Section>
                    </Section>

                    <Text style={{ ...footer, color: mutedForeground }}>
                        © {new Date().getFullYear()} {appName}
                    </Text>
                </Container>
            </Body>
        </Html>
    );
};

export default MagicLinkEmail;

const main = {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    padding: '40px 0',
};
const container = { maxWidth: '480px', margin: '0 auto' };
const card = { borderRadius: '16px', border: '1px solid', overflow: 'hidden' };
const headerBar = { height: '4px' };
const cardContent = { padding: '40px 32px', textAlign: 'center' as const };
const heading = { fontSize: '24px', fontWeight: '700', margin: '0 0 24px' };
const subheading = { fontSize: '18px', fontWeight: '600', margin: '0 0 16px' };
const paragraph = { fontSize: '15px', lineHeight: '24px', margin: '0 0 12px' };
const button = {
    display: 'inline-block',
    padding: '16px 40px',
    fontSize: '15px',
    fontWeight: '600',
    textDecoration: 'none',
    borderRadius: '50px',
    margin: '24px 0',
};
const hint = { fontSize: '13px', margin: '0 0 16px' };
const hr = { borderTop: '1px solid', margin: '24px 0' };
const small = { fontSize: '12px', lineHeight: '20px' };
const footer = { fontSize: '12px', textAlign: 'center' as const, margin: '24px 0 0' };
