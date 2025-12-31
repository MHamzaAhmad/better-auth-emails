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

const TEMPLATE = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd"><html dir="ltr" lang="en"><head><meta content="text/html; charset=UTF-8" http-equiv="Content-Type"><meta name="x-apple-disable-message-reformatting"></head><body style="font-family:Menlo, Monaco, &#x27;Courier New&#x27;, monospace;background-color:{{secondaryBackground}}"><div style="display:none;overflow:hidden;line-height:1px;opacity:0;max-height:0;max-width:0">Your verification code for {{appName}}<div> ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿</div></div><table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="max-width:600px;margin:40px auto;padding:20px;border:2px solid #000;box-shadow:4px 4px 0 0 {{borderColor}};background-color:{{backgroundColor}};border-color:{{borderColor}}"><tbody><tr style="width:100%"><td><table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="padding:24px;border-bottom:2px solid {{borderColor}}"><tbody><tr><td><p style="font-size:20px;line-height:24px;margin:0;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:{{textColor}}">{{appName}}</p></td></tr></tbody></table><table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="padding:24px"><tbody><tr><td><p style="font-size:16px;line-height:24px;margin:0 0 16px;color:{{textColor}}">Hi {{userName}},</p><p style="font-size:16px;line-height:24px;margin:0 0 16px;color:{{textColor}}">USE THIS CODE TO VERIFY YOUR EMAIL:</p><table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="text-align:center;margin:32px 0;background-color:{{secondaryBackground}};border-color:{{borderColor}};border:2px solid {{borderColor}};box-shadow:4px 4px 0 0 {{borderColor}}"><tbody><tr><td><p style="font-size:32px;line-height:24px;margin:16px 0;display:inline-block;padding:16px 32px;font-weight:700;letter-spacing:8px;border-radius:0px;border:2px solid #000;box-shadow:4px 4px 0px 0px #000;color:{{textColor}}">{{otp}}</p></td></tr></tbody></table><p style="font-size:14px;line-height:22px;margin:0 0 8px;color:{{textColor}};border:1px solid {{borderColor}};padding:12px">CODE DIES IN 10 MIN.</p></td></tr></tbody></table><table align="center" width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation" style="padding:24px;border-top:2px solid {{borderColor}}"><tbody><tr><td><p style="font-size:12px;line-height:24px;margin:0;text-align:center;color:{{textColor}}">© 2026 {{appName}}. NO RIGHTS RESERVED.</p></td></tr></tbody></table></td></tr></tbody></table></body></html>`;

function interpolate(
    template: string,
    vars: Record<string, string | undefined>
): string {
    return template.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] ?? '');
}
