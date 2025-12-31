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
    brandColor = '#00ff41',
    buttonText = '#000000',
    backgroundColor = '#000000',
    textColor = '#00ff41',
    secondaryBackground = '#0d0d0d',
    secondaryTextColor = '#008f11',
    borderColor = '#00ff41',
}: OtpEmailProps) => {
    const previewText = `Your verification code for ${appName}`;

    return (
        <Html>
            <Head />
            <Preview>{previewText}</Preview>
            <Body style={{ ...main, backgroundColor: backgroundColor }}>
                <Container style={{
                    ...container,
                    backgroundColor: secondaryBackground,
                    borderColor: borderColor,
                    boxShadow: `0 0 10px ${borderColor}`
                }}>
                    <Section style={{ ...header, borderBottom: `1px solid ${borderColor}` }}>
                        <Text style={{ ...logo, color: textColor, textShadow: `0 0 5px ${textColor}` }}>{appName}</Text>
                    </Section>

                    <Section style={content}>
                        <Text style={{ ...paragraph, color: textColor }}>
                            SYSTEM MESSAGE: Hi {userName},
                        </Text>
                        <Text style={{ ...paragraph, color: textColor }}>
                            INPUT CODE FOR {typeMessages[type].toUpperCase()}:
                        </Text>

                        <Section style={{ ...codeContainer, backgroundColor: secondaryBackground, borderColor: borderColor, border: `1px dashed ${borderColor}`, boxShadow: `0 0 5px ${borderColor}` }}>
                            <Text style={{ ...code, color: textColor, textShadow: `0 0 5px ${textColor}` }}>
                                {otp}
                            </Text>
                        </Section>

                        <Text style={{ ...hint, color: secondaryTextColor, border: `1px dashed ${secondaryTextColor}`, padding: '10px' }}>
                            CODE TERMINATES IN 10 MIN.
                        </Text>
                    </Section>

                    <Section style={{ ...footer, borderTop: `1px solid ${borderColor}` }}>
                        <Text style={{ ...footerText, color: secondaryTextColor }}>
                            © {new Date().getFullYear()} {appName}. SYSTEM OPTIMIZED.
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
    fontFamily: "Consolas, 'Courier New', monospace",
    backgroundColor: '#000000',
};

const container = {
    maxWidth: '600px',
    margin: '40px auto',
    padding: '20px',
    backgroundColor: '#0a0a0a',
    border: '1px solid #333333',
    borderRadius: '0',
};

const header = {
    padding: '20px 0',
    borderBottom: '1px dashed #333333',
    marginBottom: '20px',
};

const logo = {
    fontSize: '20px',
    fontWeight: '700',
    margin: '0',
    fontFamily: "Consolas, 'Courier New', monospace",
    letterSpacing: '-1px',
};

const hr = {
    display: 'none',
};

const content = {
    padding: '20px 0',
};

const paragraph = {
    fontSize: '14px',
    lineHeight: '24px',
    margin: '0 0 16px',
    fontFamily: "Consolas, 'Courier New', monospace",
};

const codeContainer = {
    margin: '32px 0',
    textAlign: 'center' as const,
};

const code = {
    display: 'inline-block',
    padding: '16px 24px',
    fontSize: '32px',
    fontWeight: '700',
    letterSpacing: '8px',
    borderRadius: '0',
    fontFamily: "Consolas, 'Courier New', monospace",
    border: '1px dashed #333333',
};

const hint = {
    fontSize: '12px',
    lineHeight: '20px',
    margin: '0 0 10px',
    fontFamily: "Consolas, 'Courier New', monospace",
};

const footer = {
    padding: '20px 0 0',
    borderTop: '1px dashed #333333',
    marginTop: '20px',
};

const footerText = {
    fontSize: '11px',
    margin: '0 0 8px',
    fontFamily: "Consolas, 'Courier New', monospace",
};
