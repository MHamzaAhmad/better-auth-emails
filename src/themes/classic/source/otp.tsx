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
    brandColor = '#1a1a1a',
    buttonText = '#ffffff',
    backgroundColor = '#fdfbf7',
    textColor = '#1a1a1a',
    secondaryBackground = '#f0ede6',
    secondaryTextColor = '#666666',
    borderColor = '#dcd8d0',
}: OtpEmailProps) => {
    const previewText = `Your verification code for ${appName}`;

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
                            Use the following code to {typeMessages[type]}:
                        </Text>

                        <Section style={{ ...codeContainer, backgroundColor: secondaryBackground, borderColor: borderColor }}>
                            <Text style={{ ...code, color: textColor }}>
                                {otp}
                            </Text>
                        </Section>

                        <Text style={{ ...hint, color: secondaryTextColor }}>
                            Code expires in 10 minutes. If you didn't request this, you can
                            safely ignore this email.
                        </Text>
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

export default OtpEmail;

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
    borderBottom: '3px double #dcd8d0',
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
    fontSize: '17px',
    lineHeight: '28px',
    margin: '0 0 24px',
    fontFamily: '"Georgia", "Times New Roman", "Times", serif',
    color: '#1a1a1a',
};

const codeContainer = {
    textAlign: 'center' as const,
    margin: '32px 0',
    padding: '24px',
    borderTop: '1px solid #dcd8d0',
    borderBottom: '1px solid #dcd8d0',
};

const code = {
    display: 'inline-block',
    fontSize: '36px',
    fontWeight: '700',
    letterSpacing: '6px',
    fontFamily: '"Georgia", "Times New Roman", "Times", serif',
};

const hint = {
    fontSize: '14px',
    lineHeight: '24px',
    margin: '0 0 16px',
    fontFamily: '"Georgia", "Times New Roman", "Times", serif',
    fontStyle: 'italic',
    color: '#666666',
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
