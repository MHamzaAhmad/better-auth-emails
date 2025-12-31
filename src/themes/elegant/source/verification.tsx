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

interface VerificationEmailProps {
    url: string;
    userName?: string;
    appName: string;
    expiresIn?: string;
    // Theme colors (injected at render time)
    primary: string;
    primaryForeground: string;
    background: string;
    foreground: string;
    muted: string;
    mutedForeground: string;
    border: string;
}

export const VerificationEmail = ({
    url = 'https://example.com/verify',
    userName = 'there',
    appName = 'MyApp',
    expiresIn = '24 hours',
    primary = '#6366f1',
    primaryForeground = '#ffffff',
    background = '#ffffff',
    foreground = '#0f172a',
    muted = '#f1f5f9',
    mutedForeground = '#64748b',
    border = '#e2e8f0',
}: VerificationEmailProps) => {
    const previewText = `Verify your email for ${appName}`;

    return (
        <Html>
            <Head />
            <Preview>{previewText}</Preview>
            <Body style={{ ...main, backgroundColor: background }}>
                <Container style={{ ...container, borderColor: border }}>
                    {/* Header */}
                    <Section style={header}>
                        <Text style={{ ...logo, color: foreground }}>{appName}</Text>
                    </Section>

                    <Hr style={{ ...hr, borderColor: border }} />

                    {/* Content */}
                    <Section style={content}>
                        <Text style={{ ...paragraph, color: foreground }}>
                            Hi {userName},
                        </Text>
                        <Text style={{ ...paragraph, color: foreground }}>
                            Thank you for signing up! Please verify your email address by
                            clicking the button below.
                        </Text>

                        <Section style={buttonContainer}>
                            <Button
                                style={{
                                    ...button,
                                    backgroundColor: background,
                                    color: primary,
                                    border: `1px solid ${primary}`,
                                }}
                                href={url}
                            >
                                Verify Email Address
                            </Button>
                        </Section>

                        <Text style={{ ...hint, color: mutedForeground }}>
                            This link will expire in {expiresIn}. If you didn't create an
                            account, you can safely ignore this email.
                        </Text>

                        <Text style={{ ...hint, color: mutedForeground }}>
                            If the button doesn't work, copy and paste this link into your
                            browser:
                        </Text>
                        <Link style={{ ...link, color: primary }} href={url}>
                            {url}
                        </Link>
                    </Section>

                    {/* Footer */}
                    <Section style={{ ...footer, backgroundColor: muted, borderColor: border }}>
                        <Text style={{ ...footerText, color: mutedForeground }}>
                            © {new Date().getFullYear()} {appName}. All rights reserved.
                        </Text>
                        <Text style={{ ...footerHint, color: mutedForeground }}>
                            You received this email because you have an account with {appName}.
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
};

export default VerificationEmail;

// Styles
const main = {
    fontFamily:
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    backgroundColor: '#ffffff',
};

const container = {
    maxWidth: '460px', // More compact
    margin: '40px auto',
    padding: '32px',
    backgroundColor: '#ffffff',
    border: '1px solid #eaeaea', // Visible outline
    borderRadius: '6px', // Slight radius
};

const header = {
    paddingBottom: '24px',
    textAlign: 'center' as const,
};

const logo = {
    fontSize: '20px',
    fontWeight: '600',
    color: '#000000',
    letterSpacing: '-0.5px',
};

const hr = {
    display: 'none',
};

const content = {
    textAlign: 'left' as const,
    padding: '10px 0 20px',
};

const paragraph = {
    fontSize: '14px',
    lineHeight: '22px',
    margin: '0 0 16px',
    color: '#333333',
};

const buttonContainer = {
    margin: '24px 0',
};

const button = {
    display: 'inline-block',
    padding: '10px 24px',
    fontSize: '13px',
    fontWeight: '500',
    textDecoration: 'none',
    borderRadius: '4px',
    letterSpacing: '0.2px',
};

const hint = {
    fontSize: '12px',
    lineHeight: '18px',
    margin: '0 0 10px',
    color: '#666666',
};

const link = {
    fontSize: '12px',
    wordBreak: 'break-all' as const,
    textDecoration: 'underline',
    color: '#000000',
};

const footer = {
    paddingTop: '24px',
    borderTop: '1px solid #eaeaea',
    marginTop: '24px',
};

const footerText = {
    fontSize: '11px',
    lineHeight: '16px',
    color: '#888888',
    margin: '0 0 4px',
};

const footerHint = {
    fontSize: '11px',
    lineHeight: '16px',
    color: '#888888',
    margin: '0',
};
