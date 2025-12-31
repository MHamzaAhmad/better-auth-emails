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

interface VerificationEmailProps {
    url: string;
    userName?: string;
    appName: string;
    expiresIn?: string;
    // Theme colors (injected at render time)
    brandColor: string;
    buttonText: string;
    backgroundColor: string;
    textColor: string;
    secondaryBackground: string;
    secondaryTextColor: string;
    borderColor: string;
}

export const VerificationEmail = ({
    url = 'https://example.com/verify',
    userName = 'there',
    appName = 'MyApp',
    expiresIn = '24 hours',
    brandColor = '#00ff41',
    buttonText = '#000000',
    backgroundColor = '#000000',
    textColor = '#00ff41',
    secondaryBackground = '#0d0d0d',
    borderColor = '#00ff41',
    secondaryTextColor = '#008f11',
}: VerificationEmailProps) => {
    const previewText = `Verify your email for ${appName}`;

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
                            INITIATING EMAIL VERIFICATION PROTOCOL...
                        </Text>

                        <Section style={buttonContainer}>
                            <Button
                                style={{
                                    ...button,
                                    backgroundColor: brandColor,
                                    color: buttonText,
                                    boxShadow: `0 0 10px ${brandColor}`
                                }}
                                href={url}
                            >
                                EXECUTE_VERIFICATION
                            </Button>
                        </Section>

                        <Text style={{ ...hint, color: secondaryTextColor, border: `1px dashed ${secondaryTextColor}`, padding: '10px' }}>
                            SESSION TERMINATES IN: {expiresIn}
                        </Text>

                        <Text style={{ ...hint, color: secondaryTextColor }}>
                            MANUAL OVERRIDE:
                        </Text>
                        <Link style={{ ...link, color: brandColor }} href={url}>
                            {url}
                        </Link>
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

export default VerificationEmail;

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
    borderRadius: '0', // Sharp corners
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

const buttonContainer = {
    margin: '32px 0',
};

const button = {
    display: 'inline-block',
    padding: '12px 24px',
    fontSize: '14px',
    fontWeight: '700',
    textDecoration: 'none',
    borderRadius: '0',
    fontFamily: "Consolas, 'Courier New', monospace",
    textTransform: 'uppercase' as const,
};

const hint = {
    fontSize: '12px',
    lineHeight: '20px',
    margin: '0 0 10px',
    fontFamily: "Consolas, 'Courier New', monospace",
};

const link = {
    fontSize: '12px',
    wordBreak: 'break-all' as const,
    textDecoration: 'underline',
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

const footerHint = {
    fontSize: '11px',
    margin: '0',
    fontFamily: "Consolas, 'Courier New', monospace",
};
