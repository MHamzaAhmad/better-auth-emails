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
    brandColor: string;
    buttonText: string;
    backgroundColor: string;
    textColor: string;
    secondaryBackground: string;
    secondaryTextColor: string;
    borderColor: string;
}

export const ResetPasswordEmail = ({
    url = 'https://example.com/reset',
    userName = 'there',
    appName = 'MyApp',
    expiresIn = '1 hour',
    brandColor = '#000000',
    buttonText = '#ffffff',
    backgroundColor = '#ffffff',
    textColor = '#000000',
    secondaryBackground = '#f5f5f5',
    secondaryTextColor = '#666666',
    borderColor = '#e5e5e5',
}: ResetPasswordEmailProps) => {
    const previewText = `Reset your password for ${appName}`;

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
                            Click the button below to reset your password.
                        </Text>

                        <Button
                            style={{
                                ...button,
                                backgroundColor: brandColor,
                                color: buttonText,
                            }}
                            href={url}
                        >
                            Reset Password
                        </Button>

                        <Text style={{ ...hint, color: secondaryTextColor }}>
                            Link expires in {expiresIn}
                        </Text>

                        <Text style={{ ...hint, color: secondaryTextColor }}>
                            Or paste this link: <Link style={{ color: textColor }} href={url}>{url}</Link>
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

export default ResetPasswordEmail;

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
const buttonContainer = { textAlign: 'center' as const, margin: '32px 0' };
const button = {
    display: 'inline-block',
    padding: '14px 32px',
    fontSize: '16px',
    fontWeight: '600',
    textDecoration: 'none',
    borderRadius: '4px',
};
const hint = { fontSize: '14px', lineHeight: '22px', margin: '0 0 8px' };
const link = { fontSize: '12px', wordBreak: 'break-all' as const };
const footer = { padding: '24px' };
const footerText = { fontSize: '12px', textAlign: 'center' as const, margin: '0' };
