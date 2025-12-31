import {
    Body,
    Container,
    Head,
    Heading,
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
    'sign-in': 'sign in',
    'email-verification': 'verify your email',
    'forget-password': 'reset your password',
};

export const OtpEmail = ({
    otp = '123456',
    type = 'email-verification',
    userName = 'there',
    appName = 'MyApp',
    primary = '#8b5cf6',
    primaryForeground = '#ffffff',
    background = '#fafafa',
    foreground = '#18181b',
    muted = '#f4f4f5',
    mutedForeground = '#71717a',
    border = '#e4e4e7',
}: OtpEmailProps) => {
    const previewText = `Your code for ${appName}`;

    return (
        <Html>
            <Head />
            <Preview>{previewText}</Preview>
            <Body style={{ ...main, backgroundColor: muted }}>
                <Container style={container}>
                    <Section style={{ ...card, backgroundColor: background, borderColor: border }}>
                        <Section style={{ ...headerBar, backgroundColor: primary }} />

                        <Section style={cardContent}>
                            <Heading style={{ ...heading, color: foreground }}>
                                {appName}
                            </Heading>

                            <Heading as="h2" style={{ ...subheading, color: foreground }}>
                                Your Verification Code
                            </Heading>

                            <Text style={{ ...paragraph, color: foreground }}>
                                Hey {userName}! Use this code to {typeMessages[type]}:
                            </Text>

                            {/* Large prominent code display */}
                            <Section style={{ ...codeBox, backgroundColor: primary }}>
                                <Text style={{ ...code, color: primaryForeground }}>
                                    {otp}
                                </Text>
                            </Section>

                            <Text style={{ ...hint, color: mutedForeground }}>
                                Code expires in 10 minutes
                            </Text>

                            <Hr style={{ ...hr, borderColor: border }} />

                            <Text style={{ ...small, color: mutedForeground }}>
                                Didn't request this? You can safely ignore this email.
                            </Text>
                        </Section>
                    </Section>

                    <Text style={{ ...footer, color: mutedForeground }}>
                        © {new Date().getFullYear()} {appName}
                    </Text>
                </Container>
            </Body>
        </Html>
    );
};

export default OtpEmail;

const main = {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    padding: '40px 0',
};
const container = { maxWidth: '480px', margin: '0 auto' };
const card = { borderRadius: '16px', border: '1px solid', overflow: 'hidden' };
const headerBar = { height: '4px' };
const cardContent = { padding: '40px 32px', textAlign: 'center' as const };
const heading = { fontSize: '24px', fontWeight: '700', margin: '0 0 24px' };
const subheading = { fontSize: '18px', fontWeight: '600', margin: '0 0 16px' };
const paragraph = { fontSize: '15px', lineHeight: '24px', margin: '0 0 24px' };
const codeBox = {
    padding: '24px 32px',
    borderRadius: '12px',
    margin: '0 0 24px',
};
const code = {
    fontSize: '36px',
    fontWeight: '700',
    letterSpacing: '8px',
    margin: '0',
};
const hint = { fontSize: '13px', margin: '0 0 16px' };
const hr = { borderTop: '1px solid', margin: '24px 0' };
const small = { fontSize: '12px', lineHeight: '20px' };
const footer = { fontSize: '12px', textAlign: 'center' as const, margin: '24px 0 0' };
