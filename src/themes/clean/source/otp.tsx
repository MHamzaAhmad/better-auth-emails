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
    brandColor: string;
    buttonText: string;
    backgroundColor: string;
    textColor: string;
    secondaryBackground: string;
    secondaryTextColor: string;
    borderColor: string;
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
    brandColor = '#6366f1',
    buttonText = '#ffffff',
    backgroundColor = '#ffffff',
    textColor = '#0f172a',
    secondaryBackground = '#f1f5f9',
    secondaryTextColor = '#64748b',
    borderColor = '#e2e8f0',
}: OtpEmailProps) => {
    const previewText = `Your verification code for ${appName}`;

    return (
        <Html>
            <Head />
            <Preview>{previewText}</Preview>
            <Body style={{ ...main, backgroundColor: backgroundColor }}>
                <Container style={container}>
                    <Section style={{ ...header, borderBottom: `1px solid ${borderColor}` }}>
                        <Text style={{ ...logo, color: textColor }}>{appName}</Text>
                    </Section>

                    {/* Content */}
                    <Section style={content}>
                        <Text style={{ ...paragraph, color: textColor }}>
                            Hi {userName},
                        </Text>
                        <Text style={{ ...paragraph, color: textColor }}>
                            Use the following code to {typeMessages[type]}:
                        </Text>

                        <Section style={codeContainer}>
                            <Text style={{ ...code, color: textColor, backgroundColor: secondaryBackground }}>
                                {otp}
                            </Text>
                        </Section>

                        <Text style={{ ...hint, color: secondaryTextColor }}>
                            This code will expire in 10 minutes. If you didn't request
                            this, you can safely ignore this email.
                        </Text>
                    </Section>

                    <Section style={{ ...footer, backgroundColor: secondaryBackground }}>
                        <Text style={{ ...footerText, color: secondaryTextColor }}>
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
