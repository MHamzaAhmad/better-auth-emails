import {
    Body,
    Container,
    Head,
    Hr,
    Html,
    Preview,
    Section,
    Text,
} from '@react-email/components';
import * as React from 'react';

interface OtpEmailProps {
    otp: string;
    type: 'sign-in' | 'email-verification' | 'forget-password';
    userName?: string;
    appName: string;
    primary: string;
    primaryForeground: string;
    background: string;
    foreground: string;
    muted: string;
    mutedForeground: string;
    border: string;
}

const typeMessages = {
    'sign-in': 'sign in to your account',
    'email-verification': 'verify your email',
    'forget-password': 'reset your password',
};

export const OtpEmail = ({
    otp = '123456',
    type = 'email-verification',
    userName = 'there',
    appName = 'MyApp',
    primary = '#6366f1',
    primaryForeground = '#ffffff',
    background = '#ffffff',
    foreground = '#0f172a',
    muted = '#f1f5f9',
    mutedForeground = '#64748b',
    border = '#e2e8f0',
}: OtpEmailProps) => {
    const previewText = `Your verification code for ${appName}`;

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
                            Here is your {type === 'sign-in' ? 'sign in' : 'verification'}{' '}
                            code. It will expire in 10 minutes.
                        </Text>

                        <Section style={codeContainer}>
                            <Text style={{
                                ...code,
                                backgroundColor: muted,
                                borderColor: border,
                                color: primary,
                                border: `1px solid ${border}`
                            }}>
                                {otp}
                            </Text>
                        </Section>

                        <Text style={{ ...hint, color: mutedForeground }}>
                            If you didn't request this code, you can safely ignore this email.
                        </Text>
                    </Section>

                    {/* Footer */}
                    <Section style={{ ...footer, borderColor: border }}>
                        <Text style={{ ...footerText, color: mutedForeground }}>
                            © {new Date().getFullYear()} {appName}. All rights reserved.
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
};

export default OtpEmail;

// Styles
const main = {
    fontFamily:
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    backgroundColor: '#ffffff',
};

const container = {
    maxWidth: '460px',
    margin: '40px auto',
    padding: '32px',
    backgroundColor: '#ffffff',
    border: '1px solid #eaeaea',
    borderRadius: '6px',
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

const codeContainer = {
    margin: '24px 0',
    textAlign: 'center' as const,
};

const code = {
    display: 'inline-block',
    padding: '16px 24px',
    fontSize: '24px',
    fontWeight: '600',
    letterSpacing: '6px',
    borderRadius: '4px',
};

const hint = {
    fontSize: '12px',
    lineHeight: '18px',
    margin: '0 0 10px',
    color: '#666666',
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
