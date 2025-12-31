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
    brandColor = '#111827',
    buttonText = '#ffffff',
    backgroundColor = '#ffffff',
    textColor = '#1f2937',
    secondaryBackground = '#f3f4f6',
    secondaryTextColor = '#6b7280',
    borderColor = '#e5e7eb',
}: VerificationEmailProps) => {
    const previewText = `Verify your email for ${appName}`;

    return (
        <Html>
            <Head />
            <Preview>{previewText}</Preview>
            <Body style={{ ...main, backgroundColor: secondaryBackground }}>
                <Container style={{ ...container, backgroundColor: backgroundColor, borderColor: borderColor }}>
                    <Section style={{ ...header, borderBottom: `1px solid ${borderColor}` }}>
                        <Text style={{ ...logo, color: textColor }}>{appName}</Text>
                    </Section>

                    <Section style={content}>
                        <Text style={{ ...paragraph, color: textColor }}>
                            Hi {userName},
                        </Text>
                        <Text style={{ ...paragraph, color: textColor }}>
                            Thank you for joining {appName}. To complete your registration,
                            please verify your email address.
                        </Text>

                        <Section style={buttonContainer}>
                            <Button
                                style={{
                                    ...button,
                                    backgroundColor: 'transparent',
                                    color: brandColor,
                                    border: `1px solid ${brandColor}`,
                                }}
                                href={url}
                            >
                                Verify Email
                            </Button>
                        </Section>

                        <Text style={{ ...hint, color: secondaryTextColor }}>
                            This link will expire in {expiresIn}. If you didn't create an
                            account, you can safely ignore this email.
                        </Text>

                        <Hr style={{ ...hr, borderColor: borderColor }} />

                        <Text style={{ ...hint, color: secondaryTextColor }}>
                            Or paste this link into your browser:
                        </Text>
                        <Link style={{ ...link, color: brandColor }} href={url}>
                            {url}
                        </Link>
                    </Section>

                    <Section style={footer}>
                        <Text style={{ ...footerText, color: secondaryTextColor }}>
                            © {new Date().getFullYear()} {appName}. All rights reserved.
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
