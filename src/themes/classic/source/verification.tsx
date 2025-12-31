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
    brandColor = '#1a1a1a',
    buttonText = '#ffffff',
    backgroundColor = '#fdfbf7',
    textColor = '#1a1a1a',
    secondaryBackground = '#f0ede6',
    secondaryTextColor = '#666666',
    borderColor = '#dcd8d0',
}: VerificationEmailProps) => {
    const previewText = `Verify your email for ${appName}`;

    return (
        <Html>
            <Head />
            <Preview>{previewText}</Preview>
            <Body style={{ ...main, backgroundColor: backgroundColor, color: textColor }}>
                <Container style={{ ...container, borderColor: borderColor }}>
                    {/* Header */}
                    <Section style={{ ...header, borderBottom: `1px solid ${borderColor}` }}>
                        <Text style={logo}>{appName}</Text>
                    </Section>

                    {/* Content */}
                    <Section style={content}>
                        <Text style={paragraph}>Hi {userName},</Text>
                        <Text style={paragraph}>
                            Thank you for signing up! Please verify your email address to
                            complete your registration.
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

                        <Hr style={{ ...hr, borderColor: borderColor }} />

                        <Text style={{ ...hint, color: secondaryTextColor }}>
                            If the button above doesn't work, paste this link into your web
                            browser:
                        </Text>
                        <Link style={{ ...link, color: brandColor }} href={url}>
                            {url}
                        </Link>
                    </Section>

                    {/* Footer */}
                    <Section style={{ ...footer, backgroundColor: secondaryBackground, borderTop: `1px solid ${borderColor}` }}>
                        <Text style={{ ...footerText, color: secondaryTextColor }}>
                            © {new Date().getFullYear()} {appName}. All rights reserved.
                        </Text>
                        <Text style={{ ...footerText, color: secondaryTextColor }}>
                            You received this email because you signed up for {appName}.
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
    fontFamily: '"Georgia", "Times New Roman", "Times", serif',
    backgroundColor: '#fdfbf7',
};

const container = {
    maxWidth: '580px',
    margin: '40px auto',
    backgroundColor: '#ffffff',
    border: '1px solid #dcd8d0',
    padding: '0',
};

const header = {
    padding: '32px',
    borderBottom: '3px double #dcd8d0', // Double border for editorial feel
    textAlign: 'center' as const,
};

const logo = {
    fontSize: '28px',
    fontWeight: '700',
    margin: '0',
    letterSpacing: '1px',
    textTransform: 'uppercase' as const,
    fontFamily: '"Georgia", "Times New Roman", "Times", serif',
};

const hr = {
    display: 'none',
};

const content = {
    padding: '40px 32px',
};

const paragraph = {
    fontSize: '17px', // Slightly larger for readability
    lineHeight: '28px',
    margin: '0 0 24px',
    fontFamily: '"Georgia", "Times New Roman", "Times", serif',
    color: '#1a1a1a',
};

const buttonContainer = {
    textAlign: 'center' as const,
    margin: '40px 0',
};

const button = {
    display: 'inline-block',
    padding: '14px 36px',
    fontSize: '14px',
    fontWeight: '700',
    textDecoration: 'none',
    borderRadius: '0', // Sharp corners
    fontFamily: '"Georgia", "Times New Roman", "Times", serif',
    textTransform: 'uppercase' as const,
    letterSpacing: '1px',
};

const hint = {
    fontSize: '14px',
    lineHeight: '24px',
    margin: '0 0 16px',
    fontFamily: '"Georgia", "Times New Roman", "Times", serif',
    fontStyle: 'italic',
    color: '#666666',
};

const link = {
    fontSize: '14px',
    wordBreak: 'break-all' as const,
    textDecoration: 'underline',
    fontFamily: '"Georgia", "Times New Roman", "Times", serif',
};

const footer = {
    padding: '24px 32px',
    borderTop: '1px solid #dcd8d0',
    backgroundColor: '#fdfbf7',
};

const footerText = {
    fontSize: '13px',
    textAlign: 'center' as const,
    margin: '0 0 8px',
    fontFamily: '"Georgia", "Times New Roman", "Times", serif',
    color: '#666666',
};

const footerHint = {
    fontSize: '12px',
    textAlign: 'center' as const,
    margin: '0',
    fontFamily: '"Georgia", "Times New Roman", "Times", serif',
    color: '#888888',
};
