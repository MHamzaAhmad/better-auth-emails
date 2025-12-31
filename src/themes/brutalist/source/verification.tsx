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
    brandColor = '#000000',
    buttonText = '#ffffff',
    backgroundColor = '#ffffff',
    textColor = '#000000',
    secondaryBackground = '#e0e0e0',
    secondaryTextColor = '#404040',
    borderColor = '#000000',
}: VerificationEmailProps) => {
    const previewText = `Verify your email for ${appName}`;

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
                    {/* Header */}
                    <Section style={{ ...header, borderBottom: `2px solid ${borderColor}` }}>
                        <Text style={{ ...logo, color: textColor }}>{appName}</Text>
                    </Section>


                    {/* Content */}
                    <Section style={content}>
                        <Text style={{ ...paragraph, color: textColor }}>
                            Hi {userName},
                        </Text>
                        <Text style={{ ...paragraph, color: textColor }}>
                            WELCOME TO THE CLUB. VERIFY YOUR EMAIL OR GET OUT.
                        </Text>

                        <Section style={buttonContainer}>
                            <Button
                                style={{
                                    ...button,
                                    backgroundColor: brandColor,
                                    color: buttonText,
                                    boxShadow: `4px 4px 0 0 ${secondaryTextColor}`
                                }}
                                href={url}
                            >
                                VERIFY EMAIL
                            </Button>
                        </Section>

                        <Text style={{ ...hint, color: textColor, border: `1px solid ${borderColor}`, padding: '12px' }}>
                            LINK DIES IN: {expiresIn}
                        </Text>

                        <Text style={{ ...hint, color: textColor }}>
                            PASTE THIS IF BUTTON BROKE:
                        </Text>
                        <Link style={{ ...link, color: brandColor, backgroundColor: secondaryBackground }} href={url}>
                            {url}
                        </Link>
                    </Section>

                    {/* Footer */}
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

export default VerificationEmail;

// Styles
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

const buttonContainer = {
    textAlign: 'center' as const,
    margin: '32px 0',
};

const button = {
    display: 'inline-block',
    padding: '14px 32px',
    fontSize: '16px',
    fontWeight: '700',
    textDecoration: 'none',
    borderRadius: '0px',
    border: '2px solid #000',
    boxShadow: '4px 4px 0px 0px #000',
    transition: 'all 0.1s', // Email clients ignore this but good for preview
};

const hint = {
    fontSize: '14px',
    lineHeight: '22px',
    margin: '0 0 8px',
};

const link = {
    fontSize: '12px',
    wordBreak: 'break-all' as const,
};

const footer = {
    padding: '24px',
};

const footerText = {
    fontSize: '12px',
    textAlign: 'center' as const,
    margin: '0 0 8px',
};

const footerHint = {
    fontSize: '11px',
    textAlign: 'center' as const,
    margin: '0',
};
