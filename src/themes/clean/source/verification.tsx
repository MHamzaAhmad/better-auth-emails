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
    brandColor: string;
    buttonText: string;
    backgroundColor: string;
    textColor: string;
    secondaryBackground: string;
    secondaryTextColor: string;
    borderColor: string;
}

export const VerificationEmail = ({
    url = 'https://example.com/verify',
    userName = 'there',
    appName = 'MyApp',
    expiresIn = '24 hours',
    brandColor = '#6366f1',
    buttonText = '#ffffff',
    backgroundColor = '#ffffff',
    textColor = '#0f172a',
    secondaryBackground = '#f1f5f9',
    secondaryTextColor = '#64748b',
    borderColor = '#e2e8f0',
}: VerificationEmailProps) => {
    const previewText = `Verify your email for ${appName}`;

    return (
        <Html>
            <Head />
            <Preview>{previewText}</Preview>
            <Body style={{ ...main, backgroundColor: backgroundColor }}>
                <Container style={container}>
                    {/* Header */}
                    <Section style={{ ...header, borderBottom: `1px solid ${borderColor}` }}>
                        <Text style={{ ...logo, color: textColor }}>{appName}</Text>
                    </Section>

                    {/* Content */}
                    <Section style={content}>
                        <Text style={{ ...paragraph, color: textColor }}>
                            Hi {userName},
                        </Text>
                        <Text style={{ ...paragraph, color: textColor }}>
                            Thank you for signing up! Please verify your email address by
                            clicking the button below.
                        </Text>

                        <Section style={buttonContainer}>
                            <Button
                                style={{
                                    ...button,
                                    backgroundColor: brandColor,
                                    color: buttonText,
                                }}
                                href={url}
                            >
                                Verify Email Address
                            </Button>
                        </Section>

                        <Text style={{ ...hint, color: secondaryTextColor }}>
                            This link will expire in {expiresIn}. If you didn't create an
                            account, you can safely ignore this email.
                        </Text>

                        <Text style={{ ...hint, color: secondaryTextColor }}>
                            If the button doesn't work, copy and paste this link into your
                            browser:
                        </Text>
                        <Link style={{ ...link, color: brandColor }} href={url}>
                            {url}
                        </Link>
                    </Section>

                    {/* Footer */}
                    <Section style={{ ...footer, backgroundColor: secondaryBackground }}>
                        <Text style={{ ...footerText, color: secondaryTextColor }}>
                            © {new Date().getFullYear()} {appName}. All rights reserved.
                        </Text>
                        <Text style={{ ...footerHint, color: secondaryTextColor }}>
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
