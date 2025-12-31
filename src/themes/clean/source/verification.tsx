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
            <Body style={{ ...main, backgroundColor: background, color: foreground }}>
                <Container style={{ ...container }}>
                    {/* Header */}
                    <Section style={header}>
                        <Text style={{ ...logo, color: foreground }}>{appName}</Text>
                    </Section>

                    {/* Content */}
                    {/* Content */}
                    <Section style={content}>
                        <Text style={{ ...paragraph, color: foreground }}>
                            Hi {userName},
                        </Text>
                        <Text style={{ ...paragraph, color: foreground }}>
                            Thank you for signing up for {appName}. To complete your registration
                            and access your account, please verify your email address.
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
                            This link will remain active for {expiresIn}. If you did not create
                            an account, no further action is required.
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
                    {/* Footer */}
                    <Section style={{ ...footer, borderColor: border }}>
                        <Text style={{ ...footerText, color: mutedForeground }}>
                            © {new Date().getFullYear()} {appName}. All rights reserved.
                        </Text>
                        <Text style={{ ...footerHint, color: mutedForeground }}>
                            If you have any questions, please contact our support team.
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
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    backgroundColor: '#ffffff',
};

const container = {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '40px 20px',
};

const header = {
    padding: '0 0 40px',
};

const logo = {
    fontSize: '24px',
    fontWeight: '700',
    margin: '0',
    letterSpacing: '-0.5px',
};

const hr = {
    display: 'none',
};

const content = {
    padding: '0',
};

const paragraph = {
    fontSize: '15px',
    lineHeight: '26px',
    margin: '0 0 20px',
    color: '#334155', // Slate-700
};

const buttonContainer = {
    margin: '32px 0 40px',
};

const button = {
    display: 'inline-block',
    padding: '12px 24px',
    fontSize: '14px',
    fontWeight: '600',
    textDecoration: 'none',
    borderRadius: '6px',
    lineHeight: '100%',
};

const hint = {
    fontSize: '13px',
    lineHeight: '22px',
    margin: '0 0 10px',
    color: '#64748b', // Slate-500
};

const link = {
    fontSize: '13px',
    wordBreak: 'break-all' as const,
    textDecoration: 'underline',
};

const footer = {
    padding: '40px 0 0',
    borderTop: '1px solid #f1f5f9',
    marginTop: '40px',
};

const footerText = {
    fontSize: '12px',
    margin: '0 0 8px',
    color: '#94a3b8', // Slate-400
};

const footerHint = {
    fontSize: '12px',
    margin: '0',
    color: '#94a3b8',
};
