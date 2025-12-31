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
            <Body style={{ ...main, backgroundColor: background, color: foreground }}>
                <Container style={{ ...container }}>
                    <Section style={header}>
                        <Text style={{ ...logo, color: foreground }}>{appName}</Text>
                    </Section>

                    <Section style={content}>
                        <Text style={{ ...paragraph, color: foreground }}>
                            Hi {userName},
                        </Text>
                        <Text style={{ ...paragraph, color: foreground }}>
                            Here is the one-time code to {typeMessages[type]}:
                        </Text>

                        <Section style={codeContainer}>
                            <Text style={{ ...code, color: foreground, backgroundColor: muted }}>
                                {otp}
                            </Text>
                        </Section>

                        <Text style={{ ...hint, color: mutedForeground }}>
                            The code expires in 10 minutes. If you didn't request this,
                            you can ignore this message.
                        </Text>
                    </Section>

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
    color: '#334155',
};

const codeContainer = {
    margin: '32px 0 40px',
};

const code = {
    display: 'inline-block',
    padding: '16px 24px',
    fontSize: '28px',
    fontWeight: '700',
    letterSpacing: '4px',
    borderRadius: '8px',
};

const hint = {
    fontSize: '13px',
    lineHeight: '22px',
    margin: '0 0 10px',
    color: '#64748b',
};

const footer = {
    padding: '40px 0 0',
    borderTop: '1px solid #f1f5f9',
    marginTop: '40px',
};

const footerText = {
    fontSize: '12px',
    margin: '0 0 8px',
    color: '#94a3b8',
};
