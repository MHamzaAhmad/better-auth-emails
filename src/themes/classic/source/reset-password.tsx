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

interface ResetPasswordEmailProps {
    url: string;
    userName?: string;
    appName: string;
    expiresIn?: string;
    primary: string;
    primaryForeground: string;
    background: string;
    foreground: string;
    muted: string;
    mutedForeground: string;
    border: string;
}

export const ResetPasswordEmail = ({
    url = 'https://example.com/reset',
    userName = 'there',
    appName = 'MyApp',
    expiresIn = '1 hour',
    primary = '#6366f1',
    primaryForeground = '#ffffff',
    background = '#ffffff',
    foreground = '#0f172a',
    muted = '#f1f5f9',
    mutedForeground = '#64748b',
    border = '#e2e8f0',
}: ResetPasswordEmailProps) => {
    const previewText = `Reset your password for ${appName}`;

    return (
        <Html>
            <Head />
            <Preview>{previewText}</Preview>
            <Body style={{ ...main, backgroundColor: background, color: foreground }}>
                <Container style={{ ...container, borderColor: border }}>
                    <Section style={{ ...header, borderBottomColor: border }}>
                        <Text style={{ ...logo, color: foreground }}>{appName}</Text>
                    </Section>

                    <Section style={content}>
                        <Text style={{ ...paragraph, color: foreground }}>
                            Hi {userName},
                        </Text>
                        <Text style={{ ...paragraph, color: foreground }}>
                            We received a request to reset your password. Click the button
                            below to choose a new password.
                        </Text>

                        <Section style={buttonContainer}>
                            <Button
                                style={{
                                    ...button,
                                    backgroundColor: primary,
                                    color: primaryForeground,
                                }}
                                href={url}
                            >
                                Reset Password
                            </Button>
                        </Section>

                        <Text style={{ ...hint, color: mutedForeground }}>
                            This link will expire in {expiresIn}. If you didn't request a
                            password reset, you can safely ignore this email.
                        </Text>

                        <Text style={{ ...hint, color: mutedForeground }}>
                            If the button doesn't work, copy and paste this link:
                        </Text>
                        <Link style={{ ...link, color: primary }} href={url}>
                            {url}
                        </Link>
                    </Section>

                    <Section style={{ ...footer, borderTopColor: border, backgroundColor: muted }}>
                        <Text style={{ ...footerText, color: mutedForeground }}>
                            © {new Date().getFullYear()} {appName}. All Rights Reserved.
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
};

export default ResetPasswordEmail;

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
    borderRadius: '0',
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
