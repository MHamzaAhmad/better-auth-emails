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
            <Body style={{ ...main, backgroundColor: muted }}>
                <Container style={container}>
                    <Section style={header}>
                        <Text style={{ ...logo, color: foreground }}>{appName}</Text>
                    </Section>

                    <Hr style={{ ...hr, borderColor: border }} />

                    <Section style={content}>
                        <Text style={{ ...paragraph, color: foreground }}>
                            Hi {userName},
                        </Text>
                        <Text style={{ ...paragraph, color: foreground }}>
                            Use the following code to {typeMessages[type]}:
                        </Text>

                        <Section style={codeContainer}>
                            <Text style={{ ...code, color: foreground, backgroundColor: muted }}>
                                {otp}
                            </Text>
                        </Section>

                        <Text style={{ ...hint, color: mutedForeground }}>
                            This code will expire in 10 minutes. If you didn't request
                            this, you can safely ignore this email.
                        </Text>
                    </Section>

                    <Section style={{ ...footer, backgroundColor: muted }}>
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

const codeContainer = {
    textAlign: 'center' as const,
    margin: '32px 0',
};

const code = {
    display: 'inline-block',
    padding: '16px 32px',
    fontSize: '32px',
    fontWeight: '700',
    letterSpacing: '8px',
    borderRadius: '0px',
    border: '2px solid #000',
    boxShadow: '4px 4px 0px 0px #000',
};
const hint = { fontSize: '14px', lineHeight: '22px', margin: '0 0 8px' };
const footer = { padding: '24px' };
const footerText = { fontSize: '12px', textAlign: 'center' as const, margin: '0' };
