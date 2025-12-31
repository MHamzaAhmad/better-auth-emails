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

interface ResetPasswordEmailProps {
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

export const ResetPasswordEmail = ({
    url = 'https://example.com/reset',
    userName = 'there',
    appName = 'MyApp',
    expiresIn = '1 hour',
    primary = '#6366f1',
    primaryForeground = '#ffffff',
    background = '#ffffff',
    foreground = '#0f172a',
    muted = '#f1f5f9',
    mutedForeground = '#64748b',
    border = '#e2e8f0',
}: ResetPasswordEmailProps) => {
    const previewText = `Reset your password for ${appName}`;

    return (
        <Html>
            <Head />
            <Preview>{previewText}</Preview>
            <Body style={{ ...main, backgroundColor: background, color: foreground }}>
                <Container style={{ ...container, borderColor: border, backgroundColor: background }}>
                    <Section style={{ ...header, borderColor: border }}>
                        <Text style={{ ...logo, color: primary }}>&gt;_ {appName}</Text>
                    </Section>

                    <Section style={content}>
                        <Text style={{ ...paragraph, color: foreground }}>
                            &gt; Initiating password reset protocol for: <span style={{ color: primary }}>{userName}</span>
                        </Text>
                        <Text style={{ ...paragraph, color: foreground }}>
                            &gt; Authorization required for new credentials.
                        </Text>

                        <Section style={buttonContainer}>
                            <Button
                                style={{
                                    ...button,
                                    backgroundColor: primary,
                                    color: primaryForeground,
                                    border: `1px solid ${primary}`,
                                }}
                                href={url}
                            >
                                [ RESET_CREDENTIALS ]
                            </Button>
                        </Section>

                        <Text style={{ ...hint, color: mutedForeground }}>
                            &gt; TTL: {expiresIn}. Ignore command if unauthorized.
                        </Text>

                        <Text style={{ ...hint, color: mutedForeground }}>
                            &gt; Fallback link:
                        </Text>
                        <Link style={{ ...link, color: primary }} href={url}>
                            {url}
                        </Link>
                    </Section>

                    <Section style={{ ...footer, borderColor: border }}>
                        <Text style={{ ...footerText, color: mutedForeground }}>
                            // © {new Date().getFullYear()} {appName}. System.AllRightsReserved
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
};

export default ResetPasswordEmail;

// Styles
const main = {
    fontFamily: "Consolas, 'Courier New', monospace",
    backgroundColor: '#000000',
};

const container = {
    maxWidth: '600px',
    margin: '40px auto',
    padding: '20px',
    backgroundColor: '#0a0a0a',
    border: '1px solid #333333',
    borderRadius: '0',
};

const header = {
    padding: '20px 0',
    borderBottom: '1px dashed #333333',
    marginBottom: '20px',
};

const logo = {
    fontSize: '20px',
    fontWeight: '700',
    margin: '0',
    fontFamily: "Consolas, 'Courier New', monospace",
    letterSpacing: '-1px',
};

const hr = {
    display: 'none',
};

const content = {
    padding: '20px 0',
};

const paragraph = {
    fontSize: '14px',
    lineHeight: '24px',
    margin: '0 0 16px',
    fontFamily: "Consolas, 'Courier New', monospace",
};

const buttonContainer = {
    margin: '32px 0',
};

const button = {
    display: 'inline-block',
    padding: '12px 24px',
    fontSize: '14px',
    fontWeight: '700',
    textDecoration: 'none',
    borderRadius: '0',
    fontFamily: "Consolas, 'Courier New', monospace",
    textTransform: 'uppercase' as const,
};

const hint = {
    fontSize: '12px',
    lineHeight: '20px',
    margin: '0 0 10px',
    fontFamily: "Consolas, 'Courier New', monospace",
};

const link = {
    fontSize: '12px',
    wordBreak: 'break-all' as const,
    textDecoration: 'underline',
    fontFamily: "Consolas, 'Courier New', monospace",
};

const footer = {
    padding: '20px 0 0',
    borderTop: '1px dashed #333333',
    marginTop: '20px',
};

const footerText = {
    fontSize: '11px',
    margin: '0 0 8px',
    fontFamily: "Consolas, 'Courier New', monospace",
};
