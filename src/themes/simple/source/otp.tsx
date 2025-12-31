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
    brandColor = '#000000',
    buttonText = '#ffffff',
    backgroundColor = '#ffffff',
    textColor = '#000000',
    secondaryBackground = '#f5f5f5',
    secondaryTextColor = '#666666',
    borderColor = '#e5e5e5',
}: OtpEmailProps) => {
    const previewText = `Your verification code for ${appName}`;

    return (
        <Html>
            <Head />
            <Preview>{previewText}</Preview>
            <Body style={{ ...main, backgroundColor: backgroundColor, color: textColor }}>
                <Container style={{ ...container, borderColor: borderColor }}>
                    <Section style={{ ...header, borderBottom: `1px solid ${borderColor}` }}>
                        <Text style={logo}>{appName}</Text>
                    </Section>

                    <Section style={content}>
                        <Text style={paragraph}>Hi {userName},</Text>
                        <Text style={paragraph}>
                            Use the following code to {typeMessages[type]}:
                        </Text>

                        <Section style={{ ...codeContainer, backgroundColor: secondaryBackground, borderColor: borderColor }}>
                            <Text style={{ ...code, color: textColor }}>
                                {otp}
                            </Text>
                        </Section>

                        <Text style={{ ...hint, color: secondaryTextColor }}>
                            Code expires in 10 minutes.
                        </Text>
                    </Section>

                    <Section style={{ ...footer, borderTop: `1px solid ${borderColor}` }}>
                        <Text style={{ ...footerText, color: secondaryTextColor }}>
                            © {new Date().getFullYear()} {appName}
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
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
};

const container = { maxWidth: '600px', margin: '0 auto' };
const header = { padding: '24px' };
const logo = { fontSize: '20px', fontWeight: '600', margin: '0' };
const hr = { borderTop: '1px solid', margin: '0 24px' };
const content = { padding: '24px' };
const paragraph = { fontSize: '16px', lineHeight: '24px', margin: '0 0 16px' };
const codeContainer = { textAlign: 'center' as const, margin: '32px 0' };
const code = {
    display: 'inline-block',
    padding: '16px 32px',
    fontSize: '32px',
    fontWeight: '700',
    letterSpacing: '8px',
    borderRadius: '8px',
};
const hint = { fontSize: '14px', lineHeight: '22px', margin: '0 0 8px' };
const footer = { padding: '24px' };
const footerText = { fontSize: '12px', textAlign: 'center' as const, margin: '0' };
