import type { ThemeColors, OtpEmailData } from '../../types';

/**
 * Pre-compiled Otp email template
 * Generated from React Email source - DO NOT EDIT
 */
export function renderOtpEmail(
    data: OtpEmailData,
    colors: ThemeColors
): string {
    return interpolate(TEMPLATE, {
        ...data,
        ...colors,
        year: String(new Date().getFullYear()),
    });
}

const TEMPLATE = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd"><html dir="ltr" lang="en"><head><meta content="text/html; charset=UTF-8" http-equiv="Content-Type"><meta name="x-apple-disable-message-reformatting"></head><body style="font-family:&quot;Georgia&quot;, &quot;Times New Roman&quot;, &quot;Times&quot;, serif;background-color:{{backgroundColor}};color:{{textColor}}"><div style="display:none;overflow:hidden;line-height:1px;opacity:0;max-height:0;max-width:0">Your verification code for {{appName}}<div> ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿</div></div><table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="max-width:580px;margin:40px auto;background-color:#ffffff;border:1px solid #dcd8d0;padding:0;border-color:{{borderColor}}"><tbody><tr style="width:100%"><td><table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="padding:32px;border-bottom:1px solid {{borderColor}};text-align:center"><tbody><tr><td><p style="font-size:28px;line-height:24px;margin:0;font-weight:700;letter-spacing:1px;text-transform:uppercase;font-family:&quot;Georgia&quot;, &quot;Times New Roman&quot;, &quot;Times&quot;, serif">{{appName}}</p></td></tr></tbody></table><table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="padding:40px 32px"><tbody><tr><td><p style="font-size:17px;line-height:28px;margin:0 0 24px;font-family:&quot;Georgia&quot;, &quot;Times New Roman&quot;, &quot;Times&quot;, serif;color:#1a1a1a">Hi {{userName}},</p><p style="font-size:17px;line-height:28px;margin:0 0 24px;font-family:&quot;Georgia&quot;, &quot;Times New Roman&quot;, &quot;Times&quot;, serif;color:#1a1a1a">Use the following code to verify your email:</p><table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="text-align:center;margin:32px 0;padding:24px;border-top:1px solid #dcd8d0;border-bottom:1px solid #dcd8d0;background-color:{{secondaryBackground}};border-color:{{borderColor}}"><tbody><tr><td><p style="font-size:36px;line-height:24px;margin:16px 0;display:inline-block;font-weight:700;letter-spacing:6px;font-family:&quot;Georgia&quot;, &quot;Times New Roman&quot;, &quot;Times&quot;, serif;color:{{textColor}}">{{otp}}</p></td></tr></tbody></table><p style="font-size:14px;line-height:24px;margin:0 0 16px;font-family:&quot;Georgia&quot;, &quot;Times New Roman&quot;, &quot;Times&quot;, serif;font-style:italic;color:{{secondaryTextColor}}">Code expires in 10 minutes. If you didn&#x27;t request this, you can safely ignore this email.</p></td></tr></tbody></table><table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="padding:24px 32px;border-top:1px solid {{borderColor}};background-color:{{secondaryBackground}}"><tbody><tr><td><p style="font-size:13px;line-height:24px;margin:0 0 8px;text-align:center;font-family:&quot;Georgia&quot;, &quot;Times New Roman&quot;, &quot;Times&quot;, serif;color:{{secondaryTextColor}}">© 2026 {{appName}}. All rights reserved.</p><p style="font-size:13px;line-height:24px;margin:0 0 8px;text-align:center;font-family:&quot;Georgia&quot;, &quot;Times New Roman&quot;, &quot;Times&quot;, serif;color:{{secondaryTextColor}}">You received this email because you signed up for {{appName}}.</p></td></tr></tbody></table></td></tr></tbody></table></body></html>`;

function interpolate(
    template: string,
    vars: Record<string, string | undefined>
): string {
    return template.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] ?? '');
}
