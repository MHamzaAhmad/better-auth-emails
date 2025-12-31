export default function Home() {
    return (
        <div>
            <h1>Better Auth Emails Example</h1>
            <p>
                This example demonstrates how to use the <code>better-auth-emails</code>{' '}
                plugin with Next.js.
            </p>

            <h2>Features to Test</h2>
            <ul>
                <li>
                    <strong>Sign Up</strong>: Registers a user and sends a verification email.
                    (Also sends a welcome email if enabled in hooks).
                </li>
                <li>
                    <strong>Forgot Password</strong>: Sends a password reset email.
                </li>
            </ul>

            <div style={{ padding: 20, background: '#f5f5f5', borderRadius: 8 }}>
                <h3>Configuration</h3>
                <p>Check <code>lib/auth.ts</code> to see how the email plugin is configured.</p>
                <pre>{`...getEmailConfig({
  provider: 'resend',
  apiKey: process.env.RESEND_API_KEY,
  from: 'hello@example.com',
  theme: 'modern'
})`}</pre>
            </div>
        </div>
    );
}
