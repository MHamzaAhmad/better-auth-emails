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
    secondaryBackground = '#e0e0e0',
    secondaryTextColor = '#404040',
    borderColor = '#000000',
}: OtpEmailProps) => {
    const previewText = `Your verification code for ${appName}`;

    return (
        <Html>
            <Head />
            <Preview>{previewText}</Preview>
            <Body style={{ ...main, backgroundColor: secondaryBackground }}>
                <Container style={{
                    ...container,
                    backgroundColor: backgroundColor,
                    borderColor: borderColor,
                    boxShadow: `4px 4px 0 0 ${borderColor}`
                }}>
                    <Section style={{ ...header, borderBottom: `2px solid ${borderColor}` }}>
                        <Text style={{ ...logo, color: textColor }}>{appName}</Text>
                    </Section>

                    <Section style={content}>
                        <Text style={{ ...paragraph, color: textColor }}>
                            Hi {userName},
                        </Text>
                        <Text style={{ ...paragraph, color: textColor }}>
                            USE THIS CODE TO {typeMessages[type].toUpperCase()}:
                        </Text>

                        <Section style={{ ...codeContainer, backgroundColor: secondaryBackground, borderColor: borderColor, border: `2px solid ${borderColor}`, boxShadow: `4px 4px 0 0 ${borderColor}` }}>
                            <Text style={{ ...code, color: textColor }}>
                                {otp}
                            </Text>
                        </Section>

                        <Text style={{ ...hint, color: textColor, border: `1px solid ${borderColor}`, padding: '12px' }}>
                            CODE DIES IN 10 MIN.
                        </Text>
                    </Section>

                    <Section style={{ ...footer, borderTop: `2px solid ${borderColor}` }}>
                        <Text style={{ ...footerText, color: textColor }}>
                            © {new Date().getFullYear()} {appName}. NO RIGHTS RESERVED.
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
