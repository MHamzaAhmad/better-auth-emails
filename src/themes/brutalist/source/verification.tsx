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
            <Body style={{ ...main, backgroundColor: muted }}>
                <Container style={container}>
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
                                    backgroundColor: primary,
                                    color: primaryForeground,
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
                    <Section style={{ ...footer, backgroundColor: muted }}>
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
        "Menlo, Monaco, 'Courier New', monospace",
};

const container = {
    maxWidth: '600px',
    margin: '40px auto',
    padding: '20px',
    border: '2px solid #000',
    boxShadow: '4px 4px 0px 0px #000',
    backgroundColor: '#fff',
};

const header = {
    padding: '24px',
};

const logo = {
    fontSize: '20px',
    fontWeight: '700',
    margin: '0',
    textTransform: 'uppercase' as const,
    letterSpacing: '1px',
};

const hr = {
    borderTop: '2px solid #000',
    margin: '0 24px',
};

const content = {
    padding: '24px',
};

const paragraph = {
    fontSize: '16px',
    lineHeight: '24px',
    margin: '0 0 16px',
};

const buttonContainer = {
    textAlign: 'center' as const,
    margin: '32px 0',
};

const button = {
    display: 'inline-block',
    padding: '14px 32px',
    fontSize: '16px',
    fontWeight: '700',
    textDecoration: 'none',
    borderRadius: '0px',
    border: '2px solid #000',
    boxShadow: '4px 4px 0px 0px #000',
    transition: 'all 0.1s', // Email clients ignore this but good for preview
};

const hint = {
    fontSize: '14px',
    lineHeight: '22px',
    margin: '0 0 8px',
};

const link = {
    fontSize: '12px',
    wordBreak: 'break-all' as const,
};

const footer = {
    padding: '24px',
};

const footerText = {
    fontSize: '12px',
    textAlign: 'center' as const,
    margin: '0 0 8px',
};

const footerHint = {
    fontSize: '11px',
    textAlign: 'center' as const,
    margin: '0',
};
