'use strict';

var plugins = require('better-auth/plugins');

var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});

// src/providers/resend.ts
var ResendProvider = class {
  name = "resend";
  client;
  defaultFrom;
  constructor(apiKey, defaultFrom) {
    const ResendClass = __require("resend").Resend;
    this.client = new ResendClass(apiKey);
    this.defaultFrom = defaultFrom ?? "noreply@example.com";
  }
  async send(message) {
    const result = await this.client.emails.send({
      from: message.from ?? this.defaultFrom,
      to: Array.isArray(message.to) ? message.to : [message.to],
      subject: message.subject,
      html: message.html,
      replyTo: message.replyTo
    });
    if (result.error) {
      throw new Error(`Resend error: ${result.error.message}`);
    }
    return { id: result.data?.id ?? "" };
  }
};

// src/providers/index.ts
function createProvider(type, config) {
  switch (type) {
    case "resend":
      return new ResendProvider(config.apiKey, config.from);
    default:
      const _exhaustive = type;
      throw new Error(`Unknown email provider: ${_exhaustive}`);
  }
}

// src/themes/colors.ts
var defaultColors = {
  primary: "#6366f1",
  primaryForeground: "#ffffff",
  background: "#ffffff",
  foreground: "#0f172a",
  muted: "#f1f5f9",
  mutedForeground: "#64748b",
  border: "#e2e8f0",
  accent: "#f1f5f9",
  accentForeground: "#0f172a",
  success: "#22c55e",
  warning: "#f59e0b",
  error: "#ef4444"
};
function mergeColors(overrides) {
  if (!overrides) return { ...defaultColors };
  return { ...defaultColors, ...overrides };
}

// src/themes/types.ts
var baseThemeSettings = {
  containerWidth: 600,
  fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  sectionPadding: 24
};

// src/themes/minimal.ts
var minimalTheme = {
  name: "minimal",
  colors: defaultColors,
  ...baseThemeSettings,
  borderRadius: 4,
  buttonStyle: "rounded",
  headerStyle: "minimal"
};

// src/themes/modern.ts
var modernColors = {
  primary: "#8b5cf6",
  // Vibrant purple
  primaryForeground: "#ffffff",
  background: "#fafafa",
  foreground: "#18181b",
  muted: "#f4f4f5",
  mutedForeground: "#71717a",
  border: "#e4e4e7",
  accent: "#fef3c7",
  accentForeground: "#92400e",
  success: "#10b981",
  warning: "#f59e0b",
  error: "#ef4444"
};
var modernTheme = {
  name: "modern",
  colors: modernColors,
  ...baseThemeSettings,
  borderRadius: 12,
  buttonStyle: "pill",
  headerStyle: "centered"
};

// src/themes/index.ts
var themeRegistry = {
  minimal: minimalTheme,
  modern: modernTheme
};
function getTheme(type, colorOverrides) {
  const baseTheme = themeRegistry[type];
  if (!colorOverrides) {
    return baseTheme;
  }
  return {
    ...baseTheme,
    colors: mergeColors({ ...baseTheme.colors, ...colorOverrides })
  };
}
function createTheme(config) {
  return {
    ...minimalTheme,
    ...config,
    colors: mergeColors(config.colors)
  };
}

// src/templates/verification.ts
function renderVerificationEmail(data, theme) {
  const vars = {
    ...data,
    userName: data.userName ?? "there",
    expiresIn: data.expiresIn ?? "24 hours",
    // Theme variables
    ...theme.colors,
    containerWidth: String(theme.containerWidth),
    sectionPadding: String(theme.sectionPadding),
    buttonRadius: theme.buttonStyle === "pill" ? "50px" : theme.buttonStyle === "square" ? "0" : `${theme.borderRadius}px`,
    headerAlign: theme.headerStyle === "centered" ? "center" : "left",
    year: String((/* @__PURE__ */ new Date()).getFullYear())
  };
  return interpolate(TEMPLATE, vars);
}
var TEMPLATE = `<!doctype html><html lang="und" dir="auto" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office"><head><title>{{title}}</title><!--[if !mso]><!--><meta http-equiv="X-UA-Compatible" content="IE=edge"><!--<![endif]--><meta http-equiv="Content-Type" content="text/html; charset=UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style type="text/css">#outlook a { padding:0; }
      body { margin:0;padding:0;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%; }
      table, td { border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt; }
      img { border:0;height:auto;line-height:100%; outline:none;text-decoration:none;-ms-interpolation-mode:bicubic; }
      p { display:block;margin:13px 0; }</style><!--[if mso]>
    <noscript>
    <xml>
    <o:OfficeDocumentSettings>
      <o:AllowPNG/>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
    </xml>
    </noscript>
    <![endif]--><!--[if lte mso 11]>
    <style type="text/css">
      .mj-outlook-group-fix { width:100% !important; }
    </style>
    <![endif]--><!--[if !mso]><!--><link href="https://fonts.googleapis.com/css?family=Roboto:300,400,500,700" rel="stylesheet" type="text/css"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" type="text/css"><style type="text/css">@import url(https://fonts.googleapis.com/css?family=Roboto:300,400,500,700);
@import url(https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap);</style><!--<![endif]--><style type="text/css">@media only screen and (min-width:480px) {
        .mj-column-per-100 { width:100% !important; max-width: 100%; }
      }</style><style media="screen and (min-width:480px)">.moz-text-html .mj-column-per-100 { width:100% !important; max-width: 100%; }</style></head><body style="word-spacing:normal;background-color:{{background}};"><div style="display:none;font-size:1px;color:#ffffff;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;">{{preview}}</div><div aria-label="{{title}}" aria-roledescription="email" style="background-color:{{background}};" role="article" lang="und" dir="auto"><!-- Header --><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="" role="presentation" style="width:{{containerWidth}}px;" width="NaN" bgcolor="{{background}}" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]--><div style="background:{{background}};background-color:{{background}};margin:0px auto;max-width:{{containerWidth}}px;"><table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background:{{background}};background-color:{{background}};width:100%;"><tbody><tr><td style="direction:ltr;font-size:0px;padding:20px 0;padding-bottom:0;padding-left:{{sectionPadding}}px;padding-right:{{sectionPadding}}px;padding-top:{{sectionPadding}}px;text-align:center;"><!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="vertical-align:top;width:NaNpx;" ><![endif]--><div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%"><tbody><tr><td align="{{headerAlign}}" style="font-size:0px;padding:10px 25px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:20px;font-weight:600;line-height:1;text-align:{{headerAlign}};color:{{foreground}};">{{appName}}</div></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--><!-- Divider --><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="" role="presentation" style="width:{{containerWidth}}px;" width="NaN" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]--><div style="margin:0px auto;max-width:{{containerWidth}}px;"><table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;"><tbody><tr><td style="direction:ltr;font-size:0px;padding:20px 0;padding-bottom:16px;padding-left:{{sectionPadding}}px;padding-right:{{sectionPadding}}px;padding-top:16px;text-align:center;"><!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="vertical-align:top;width:NaNpx;" ><![endif]--><div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%"><tbody><tr><td align="center" style="font-size:0px;padding:10px 25px;word-break:break-word;"><p style="border-top:solid 1px {{border}};font-size:1px;margin:0px auto;width:100%;"></p><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" style="border-top:solid 1px {{border}};font-size:1px;margin:0px auto;width:NaNpx;" role="presentation" width="NaNpx" ><tr><td style="height:0;line-height:0;"> &nbsp;
</td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--><!-- Content Slot --><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="" role="presentation" style="width:{{containerWidth}}px;" width="NaN" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]--><div style="margin:0px auto;max-width:{{containerWidth}}px;"><table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;"><tbody><tr><td style="direction:ltr;font-size:0px;padding:20px 0;padding-bottom:{{sectionPadding}}px;padding-left:{{sectionPadding}}px;padding-right:{{sectionPadding}}px;padding-top:0;text-align:center;"><!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="vertical-align:top;width:NaNpx;" ><![endif]--><div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%"><tbody><tr><td align="left" style="font-size:0px;padding:10px 25px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:16px;line-height:24px;text-align:left;color:{{foreground}};">Hi {{userName}},</div></td></tr><tr><td align="left" style="font-size:0px;padding:10px 25px;padding-top:16px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:16px;line-height:24px;text-align:left;color:{{foreground}};">Thank you for signing up! Please verify your email address by clicking the button below.</div></td></tr><tr><td align="center" style="font-size:0px;padding:10px 25px;padding-top:32px;padding-bottom:32px;word-break:break-word;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="border-collapse:separate;line-height:100%;"><tbody><tr><td align="center" bgcolor="{{primary}}" role="presentation" style="border:none;border-radius:{{buttonRadius}};cursor:auto;mso-padding-alt:14px 32px;background:{{primary}};" valign="middle"><a href="{{url}}" style="display:inline-block;background:{{primary}};color:{{primaryForeground}};font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:16px;font-weight:600;line-height:120%;margin:0;text-decoration:none;text-transform:none;padding:14px 32px;mso-padding-alt:0px;border-radius:{{buttonRadius}};" target="_blank">Verify Email Address</a></td></tr></tbody></table></td></tr><tr><td align="left" style="font-size:0px;padding:10px 25px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:14px;line-height:22px;text-align:left;color:{{mutedForeground}};">This link will expire in {{expiresIn}}. If you didn't create an account, you can safely ignore this email.</div></td></tr><tr><td align="left" style="font-size:0px;padding:10px 25px;padding-top:24px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:12px;line-height:20px;text-align:left;color:{{mutedForeground}};">If the button doesn't work, copy and paste this link into your browser:</div></td></tr><tr><td align="left" style="font-size:0px;padding:10px 25px;padding-top:4px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:12px;line-height:20px;text-align:left;color:{{primary}};">{{url}}</div></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--><!-- Footer --><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="" role="presentation" style="width:{{containerWidth}}px;" width="NaN" bgcolor="{{muted}}" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]--><div style="background:{{muted}};background-color:{{muted}};margin:0px auto;max-width:{{containerWidth}}px;"><table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background:{{muted}};background-color:{{muted}};width:100%;"><tbody><tr><td style="direction:ltr;font-size:0px;padding:20px 0;padding-bottom:{{sectionPadding}}px;padding-left:{{sectionPadding}}px;padding-right:{{sectionPadding}}px;padding-top:{{sectionPadding}}px;text-align:center;"><!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="vertical-align:top;width:NaNpx;" ><![endif]--><div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%"><tbody><tr><td align="center" style="font-size:0px;padding:10px 25px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:12px;line-height:1;text-align:center;color:{{mutedForeground}};">\xA9 {{year}} {{appName}}. All rights reserved.</div></td></tr><tr><td align="center" style="font-size:0px;padding:10px 25px;padding-top:8px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:11px;line-height:1;text-align:center;color:{{mutedForeground}};">You received this email because you have an account with {{appName}}.</div></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></div></body></html>`;
function interpolate(template, vars) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] ?? "");
}

// src/templates/reset-password.ts
function renderResetPasswordEmail(data, theme) {
  const vars = {
    ...data,
    userName: data.userName ?? "there",
    expiresIn: data.expiresIn ?? "1 hour",
    // Theme variables
    ...theme.colors,
    containerWidth: String(theme.containerWidth),
    sectionPadding: String(theme.sectionPadding),
    buttonRadius: theme.buttonStyle === "pill" ? "50px" : theme.buttonStyle === "square" ? "0" : `${theme.borderRadius}px`,
    headerAlign: theme.headerStyle === "centered" ? "center" : "left",
    year: String((/* @__PURE__ */ new Date()).getFullYear())
  };
  return interpolate2(TEMPLATE2, vars);
}
var TEMPLATE2 = `<!doctype html><html lang="und" dir="auto" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office"><head><title>{{title}}</title><!--[if !mso]><!--><meta http-equiv="X-UA-Compatible" content="IE=edge"><!--<![endif]--><meta http-equiv="Content-Type" content="text/html; charset=UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style type="text/css">#outlook a { padding:0; }
      body { margin:0;padding:0;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%; }
      table, td { border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt; }
      img { border:0;height:auto;line-height:100%; outline:none;text-decoration:none;-ms-interpolation-mode:bicubic; }
      p { display:block;margin:13px 0; }</style><!--[if mso]>
    <noscript>
    <xml>
    <o:OfficeDocumentSettings>
      <o:AllowPNG/>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
    </xml>
    </noscript>
    <![endif]--><!--[if lte mso 11]>
    <style type="text/css">
      .mj-outlook-group-fix { width:100% !important; }
    </style>
    <![endif]--><!--[if !mso]><!--><link href="https://fonts.googleapis.com/css?family=Roboto:300,400,500,700" rel="stylesheet" type="text/css"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" type="text/css"><style type="text/css">@import url(https://fonts.googleapis.com/css?family=Roboto:300,400,500,700);
@import url(https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap);</style><!--<![endif]--><style type="text/css">@media only screen and (min-width:480px) {
        .mj-column-per-100 { width:100% !important; max-width: 100%; }
      }</style><style media="screen and (min-width:480px)">.moz-text-html .mj-column-per-100 { width:100% !important; max-width: 100%; }</style></head><body style="word-spacing:normal;background-color:{{background}};"><div style="display:none;font-size:1px;color:#ffffff;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;">{{preview}}</div><div aria-label="{{title}}" aria-roledescription="email" style="background-color:{{background}};" role="article" lang="und" dir="auto"><!-- Header --><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="" role="presentation" style="width:{{containerWidth}}px;" width="NaN" bgcolor="{{background}}" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]--><div style="background:{{background}};background-color:{{background}};margin:0px auto;max-width:{{containerWidth}}px;"><table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background:{{background}};background-color:{{background}};width:100%;"><tbody><tr><td style="direction:ltr;font-size:0px;padding:20px 0;padding-bottom:0;padding-left:{{sectionPadding}}px;padding-right:{{sectionPadding}}px;padding-top:{{sectionPadding}}px;text-align:center;"><!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="vertical-align:top;width:NaNpx;" ><![endif]--><div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%"><tbody><tr><td align="{{headerAlign}}" style="font-size:0px;padding:10px 25px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:20px;font-weight:600;line-height:1;text-align:{{headerAlign}};color:{{foreground}};">{{appName}}</div></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--><!-- Divider --><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="" role="presentation" style="width:{{containerWidth}}px;" width="NaN" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]--><div style="margin:0px auto;max-width:{{containerWidth}}px;"><table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;"><tbody><tr><td style="direction:ltr;font-size:0px;padding:20px 0;padding-bottom:16px;padding-left:{{sectionPadding}}px;padding-right:{{sectionPadding}}px;padding-top:16px;text-align:center;"><!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="vertical-align:top;width:NaNpx;" ><![endif]--><div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%"><tbody><tr><td align="center" style="font-size:0px;padding:10px 25px;word-break:break-word;"><p style="border-top:solid 1px {{border}};font-size:1px;margin:0px auto;width:100%;"></p><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" style="border-top:solid 1px {{border}};font-size:1px;margin:0px auto;width:NaNpx;" role="presentation" width="NaNpx" ><tr><td style="height:0;line-height:0;"> &nbsp;
</td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--><!-- Content Slot --><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="" role="presentation" style="width:{{containerWidth}}px;" width="NaN" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]--><div style="margin:0px auto;max-width:{{containerWidth}}px;"><table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;"><tbody><tr><td style="direction:ltr;font-size:0px;padding:20px 0;padding-bottom:{{sectionPadding}}px;padding-left:{{sectionPadding}}px;padding-right:{{sectionPadding}}px;padding-top:0;text-align:center;"><!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="vertical-align:top;width:NaNpx;" ><![endif]--><div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%"><tbody><tr><td align="left" style="font-size:0px;padding:10px 25px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:16px;line-height:24px;text-align:left;color:{{foreground}};">Hi {{userName}},</div></td></tr><tr><td align="left" style="font-size:0px;padding:10px 25px;padding-top:16px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:16px;line-height:24px;text-align:left;color:{{foreground}};">We received a request to reset your password. Click the button below to choose a new password.</div></td></tr><tr><td align="center" style="font-size:0px;padding:10px 25px;padding-top:32px;padding-bottom:32px;word-break:break-word;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="border-collapse:separate;line-height:100%;"><tbody><tr><td align="center" bgcolor="{{primary}}" role="presentation" style="border:none;border-radius:{{buttonRadius}};cursor:auto;mso-padding-alt:14px 32px;background:{{primary}};" valign="middle"><a href="{{url}}" style="display:inline-block;background:{{primary}};color:{{primaryForeground}};font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:16px;font-weight:600;line-height:120%;margin:0;text-decoration:none;text-transform:none;padding:14px 32px;mso-padding-alt:0px;border-radius:{{buttonRadius}};" target="_blank">Reset Password</a></td></tr></tbody></table></td></tr><tr><td align="left" style="font-size:0px;padding:10px 25px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:14px;line-height:22px;text-align:left;color:{{mutedForeground}};">This link will expire in {{expiresIn}}. If you didn't request a password reset, you can safely ignore this email \u2014 your password will remain unchanged.</div></td></tr><tr><td align="left" style="font-size:0px;padding:10px 25px;padding-top:24px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:12px;line-height:20px;text-align:left;color:{{mutedForeground}};">If the button doesn't work, copy and paste this link into your browser:</div></td></tr><tr><td align="left" style="font-size:0px;padding:10px 25px;padding-top:4px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:12px;line-height:20px;text-align:left;color:{{primary}};">{{url}}</div></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--><!-- Footer --><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="" role="presentation" style="width:{{containerWidth}}px;" width="NaN" bgcolor="{{muted}}" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]--><div style="background:{{muted}};background-color:{{muted}};margin:0px auto;max-width:{{containerWidth}}px;"><table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background:{{muted}};background-color:{{muted}};width:100%;"><tbody><tr><td style="direction:ltr;font-size:0px;padding:20px 0;padding-bottom:{{sectionPadding}}px;padding-left:{{sectionPadding}}px;padding-right:{{sectionPadding}}px;padding-top:{{sectionPadding}}px;text-align:center;"><!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="vertical-align:top;width:NaNpx;" ><![endif]--><div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%"><tbody><tr><td align="center" style="font-size:0px;padding:10px 25px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:12px;line-height:1;text-align:center;color:{{mutedForeground}};">\xA9 {{year}} {{appName}}. All rights reserved.</div></td></tr><tr><td align="center" style="font-size:0px;padding:10px 25px;padding-top:8px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:11px;line-height:1;text-align:center;color:{{mutedForeground}};">You received this email because you have an account with {{appName}}.</div></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></div></body></html>`;
function interpolate2(template, vars) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] ?? "");
}

// src/templates/welcome.ts
function renderWelcomeEmail(data, theme) {
  const vars = {
    ...data,
    userName: data.userName ?? "there",
    ctaText: data.ctaText ?? "Get Started",
    ctaUrl: data.ctaUrl ?? "",
    // Theme variables
    ...theme.colors,
    containerWidth: String(theme.containerWidth),
    sectionPadding: String(theme.sectionPadding),
    buttonRadius: theme.buttonStyle === "pill" ? "50px" : theme.buttonStyle === "square" ? "0" : `${theme.borderRadius}px`,
    headerAlign: theme.headerStyle === "centered" ? "center" : "left",
    year: String((/* @__PURE__ */ new Date()).getFullYear())
  };
  return interpolate3(TEMPLATE3, vars);
}
var TEMPLATE3 = `<!doctype html><html lang="und" dir="auto" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office"><head><title>{{title}}</title><!--[if !mso]><!--><meta http-equiv="X-UA-Compatible" content="IE=edge"><!--<![endif]--><meta http-equiv="Content-Type" content="text/html; charset=UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style type="text/css">#outlook a { padding:0; }
      body { margin:0;padding:0;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%; }
      table, td { border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt; }
      img { border:0;height:auto;line-height:100%; outline:none;text-decoration:none;-ms-interpolation-mode:bicubic; }
      p { display:block;margin:13px 0; }</style><!--[if mso]>
    <noscript>
    <xml>
    <o:OfficeDocumentSettings>
      <o:AllowPNG/>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
    </xml>
    </noscript>
    <![endif]--><!--[if lte mso 11]>
    <style type="text/css">
      .mj-outlook-group-fix { width:100% !important; }
    </style>
    <![endif]--><!--[if !mso]><!--><link href="https://fonts.googleapis.com/css?family=Roboto:300,400,500,700" rel="stylesheet" type="text/css"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" type="text/css"><style type="text/css">@import url(https://fonts.googleapis.com/css?family=Roboto:300,400,500,700);
@import url(https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap);</style><!--<![endif]--><style type="text/css">@media only screen and (min-width:480px) {
        .mj-column-per-100 { width:100% !important; max-width: 100%; }
      }</style><style media="screen and (min-width:480px)">.moz-text-html .mj-column-per-100 { width:100% !important; max-width: 100%; }</style></head><body style="word-spacing:normal;background-color:{{background}};"><div style="display:none;font-size:1px;color:#ffffff;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;">{{preview}}</div><div aria-label="{{title}}" aria-roledescription="email" style="background-color:{{background}};" role="article" lang="und" dir="auto"><!-- Header --><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="" role="presentation" style="width:{{containerWidth}}px;" width="NaN" bgcolor="{{background}}" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]--><div style="background:{{background}};background-color:{{background}};margin:0px auto;max-width:{{containerWidth}}px;"><table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background:{{background}};background-color:{{background}};width:100%;"><tbody><tr><td style="direction:ltr;font-size:0px;padding:20px 0;padding-bottom:0;padding-left:{{sectionPadding}}px;padding-right:{{sectionPadding}}px;padding-top:{{sectionPadding}}px;text-align:center;"><!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="vertical-align:top;width:NaNpx;" ><![endif]--><div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%"><tbody><tr><td align="{{headerAlign}}" style="font-size:0px;padding:10px 25px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:20px;font-weight:600;line-height:1;text-align:{{headerAlign}};color:{{foreground}};">{{appName}}</div></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--><!-- Divider --><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="" role="presentation" style="width:{{containerWidth}}px;" width="NaN" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]--><div style="margin:0px auto;max-width:{{containerWidth}}px;"><table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;"><tbody><tr><td style="direction:ltr;font-size:0px;padding:20px 0;padding-bottom:16px;padding-left:{{sectionPadding}}px;padding-right:{{sectionPadding}}px;padding-top:16px;text-align:center;"><!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="vertical-align:top;width:NaNpx;" ><![endif]--><div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%"><tbody><tr><td align="center" style="font-size:0px;padding:10px 25px;word-break:break-word;"><p style="border-top:solid 1px {{border}};font-size:1px;margin:0px auto;width:100%;"></p><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" style="border-top:solid 1px {{border}};font-size:1px;margin:0px auto;width:NaNpx;" role="presentation" width="NaNpx" ><tr><td style="height:0;line-height:0;"> &nbsp;
</td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--><!-- Content Slot --><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="" role="presentation" style="width:{{containerWidth}}px;" width="NaN" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]--><div style="margin:0px auto;max-width:{{containerWidth}}px;"><table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;"><tbody><tr><td style="direction:ltr;font-size:0px;padding:20px 0;padding-bottom:{{sectionPadding}}px;padding-left:{{sectionPadding}}px;padding-right:{{sectionPadding}}px;padding-top:0;text-align:center;"><!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="vertical-align:top;width:NaNpx;" ><![endif]--><div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%"><tbody><tr><td align="left" style="font-size:0px;padding:10px 25px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:24px;font-weight:600;line-height:32px;text-align:left;color:{{foreground}};">Welcome to {{appName}}! \u{1F389}</div></td></tr><tr><td align="left" style="font-size:0px;padding:10px 25px;padding-top:16px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:16px;line-height:24px;text-align:left;color:{{foreground}};">Hi {{userName}},</div></td></tr><tr><td align="left" style="font-size:0px;padding:10px 25px;padding-top:16px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:16px;line-height:24px;text-align:left;color:{{foreground}};">Thank you for joining {{appName}}. We're thrilled to have you on board!</div></td></tr><tr><td align="left" style="font-size:0px;padding:10px 25px;padding-top:16px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:16px;line-height:24px;text-align:left;color:{{foreground}};">If you have any questions or need help getting started, don't hesitate to reach out to our support team.</div></td></tr><tr><td align="center" style="font-size:0px;padding:10px 25px;padding-top:32px;padding-bottom:16px;word-break:break-word;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="border-collapse:separate;line-height:100%;"><tbody><tr><td align="center" bgcolor="{{primary}}" role="presentation" style="border:none;border-radius:{{buttonRadius}};cursor:auto;mso-padding-alt:14px 32px;background:{{primary}};" valign="middle"><a href="{{ctaUrl}}" style="display:inline-block;background:{{primary}};color:{{primaryForeground}};font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:16px;font-weight:600;line-height:120%;margin:0;text-decoration:none;text-transform:none;padding:14px 32px;mso-padding-alt:0px;border-radius:{{buttonRadius}};" target="_blank">{{ctaText}}</a></td></tr></tbody></table></td></tr><tr><td align="left" style="font-size:0px;padding:10px 25px;padding-top:{{ctaPadding}}px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:16px;line-height:24px;text-align:left;color:{{foreground}};">Best regards,<br>The {{appName}} Team</div></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--><!-- Footer --><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="" role="presentation" style="width:{{containerWidth}}px;" width="NaN" bgcolor="{{muted}}" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]--><div style="background:{{muted}};background-color:{{muted}};margin:0px auto;max-width:{{containerWidth}}px;"><table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background:{{muted}};background-color:{{muted}};width:100%;"><tbody><tr><td style="direction:ltr;font-size:0px;padding:20px 0;padding-bottom:{{sectionPadding}}px;padding-left:{{sectionPadding}}px;padding-right:{{sectionPadding}}px;padding-top:{{sectionPadding}}px;text-align:center;"><!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="vertical-align:top;width:NaNpx;" ><![endif]--><div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%"><tbody><tr><td align="center" style="font-size:0px;padding:10px 25px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:12px;line-height:1;text-align:center;color:{{mutedForeground}};">\xA9 {{year}} {{appName}}. All rights reserved.</div></td></tr><tr><td align="center" style="font-size:0px;padding:10px 25px;padding-top:8px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:11px;line-height:1;text-align:center;color:{{mutedForeground}};">You received this email because you have an account with {{appName}}.</div></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></div></body></html>`;
function interpolate3(template, vars) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] ?? "");
}

// src/templates/magic-link.ts
function renderMagicLinkEmail(data, theme) {
  const vars = {
    ...data,
    userName: data.userName ?? "there",
    expiresIn: data.expiresIn ?? "15 minutes",
    // Theme variables
    ...theme.colors,
    containerWidth: String(theme.containerWidth),
    sectionPadding: String(theme.sectionPadding),
    buttonRadius: theme.buttonStyle === "pill" ? "50px" : theme.buttonStyle === "square" ? "0" : `${theme.borderRadius}px`,
    headerAlign: theme.headerStyle === "centered" ? "center" : "left",
    year: String((/* @__PURE__ */ new Date()).getFullYear())
  };
  return interpolate4(TEMPLATE4, vars);
}
var TEMPLATE4 = `<!doctype html><html lang="und" dir="auto" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office"><head><title>{{title}}</title><!--[if !mso]><!--><meta http-equiv="X-UA-Compatible" content="IE=edge"><!--<![endif]--><meta http-equiv="Content-Type" content="text/html; charset=UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style type="text/css">#outlook a { padding:0; }
      body { margin:0;padding:0;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%; }
      table, td { border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt; }
      img { border:0;height:auto;line-height:100%; outline:none;text-decoration:none;-ms-interpolation-mode:bicubic; }
      p { display:block;margin:13px 0; }</style><!--[if mso]>
    <noscript>
    <xml>
    <o:OfficeDocumentSettings>
      <o:AllowPNG/>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
    </xml>
    </noscript>
    <![endif]--><!--[if lte mso 11]>
    <style type="text/css">
      .mj-outlook-group-fix { width:100% !important; }
    </style>
    <![endif]--><!--[if !mso]><!--><link href="https://fonts.googleapis.com/css?family=Roboto:300,400,500,700" rel="stylesheet" type="text/css"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" type="text/css"><style type="text/css">@import url(https://fonts.googleapis.com/css?family=Roboto:300,400,500,700);
@import url(https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap);</style><!--<![endif]--><style type="text/css">@media only screen and (min-width:480px) {
        .mj-column-per-100 { width:100% !important; max-width: 100%; }
      }</style><style media="screen and (min-width:480px)">.moz-text-html .mj-column-per-100 { width:100% !important; max-width: 100%; }</style></head><body style="word-spacing:normal;background-color:{{background}};"><div style="display:none;font-size:1px;color:#ffffff;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;">{{preview}}</div><div aria-label="{{title}}" aria-roledescription="email" style="background-color:{{background}};" role="article" lang="und" dir="auto"><!-- Header --><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="" role="presentation" style="width:{{containerWidth}}px;" width="NaN" bgcolor="{{background}}" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]--><div style="background:{{background}};background-color:{{background}};margin:0px auto;max-width:{{containerWidth}}px;"><table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background:{{background}};background-color:{{background}};width:100%;"><tbody><tr><td style="direction:ltr;font-size:0px;padding:20px 0;padding-bottom:0;padding-left:{{sectionPadding}}px;padding-right:{{sectionPadding}}px;padding-top:{{sectionPadding}}px;text-align:center;"><!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="vertical-align:top;width:NaNpx;" ><![endif]--><div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%"><tbody><tr><td align="{{headerAlign}}" style="font-size:0px;padding:10px 25px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:20px;font-weight:600;line-height:1;text-align:{{headerAlign}};color:{{foreground}};">{{appName}}</div></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--><!-- Divider --><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="" role="presentation" style="width:{{containerWidth}}px;" width="NaN" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]--><div style="margin:0px auto;max-width:{{containerWidth}}px;"><table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;"><tbody><tr><td style="direction:ltr;font-size:0px;padding:20px 0;padding-bottom:16px;padding-left:{{sectionPadding}}px;padding-right:{{sectionPadding}}px;padding-top:16px;text-align:center;"><!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="vertical-align:top;width:NaNpx;" ><![endif]--><div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%"><tbody><tr><td align="center" style="font-size:0px;padding:10px 25px;word-break:break-word;"><p style="border-top:solid 1px {{border}};font-size:1px;margin:0px auto;width:100%;"></p><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" style="border-top:solid 1px {{border}};font-size:1px;margin:0px auto;width:NaNpx;" role="presentation" width="NaNpx" ><tr><td style="height:0;line-height:0;"> &nbsp;
</td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--><!-- Content Slot --><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="" role="presentation" style="width:{{containerWidth}}px;" width="NaN" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]--><div style="margin:0px auto;max-width:{{containerWidth}}px;"><table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;"><tbody><tr><td style="direction:ltr;font-size:0px;padding:20px 0;padding-bottom:{{sectionPadding}}px;padding-left:{{sectionPadding}}px;padding-right:{{sectionPadding}}px;padding-top:0;text-align:center;"><!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="vertical-align:top;width:NaNpx;" ><![endif]--><div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%"><tbody><tr><td align="left" style="font-size:0px;padding:10px 25px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:16px;line-height:24px;text-align:left;color:{{foreground}};">Hi {{userName}},</div></td></tr><tr><td align="left" style="font-size:0px;padding:10px 25px;padding-top:16px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:16px;line-height:24px;text-align:left;color:{{foreground}};">Click the button below to sign in to your {{appName}} account. No password needed!</div></td></tr><tr><td align="center" style="font-size:0px;padding:10px 25px;padding-top:32px;padding-bottom:32px;word-break:break-word;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="border-collapse:separate;line-height:100%;"><tbody><tr><td align="center" bgcolor="{{primary}}" role="presentation" style="border:none;border-radius:{{buttonRadius}};cursor:auto;mso-padding-alt:14px 32px;background:{{primary}};" valign="middle"><a href="{{url}}" style="display:inline-block;background:{{primary}};color:{{primaryForeground}};font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:16px;font-weight:600;line-height:120%;margin:0;text-decoration:none;text-transform:none;padding:14px 32px;mso-padding-alt:0px;border-radius:{{buttonRadius}};" target="_blank">Sign In to {{appName}}</a></td></tr></tbody></table></td></tr><tr><td align="left" style="font-size:0px;padding:10px 25px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:14px;line-height:22px;text-align:left;color:{{mutedForeground}};">This link will expire in {{expiresIn}}. If you didn't request this sign-in link, you can safely ignore this email.</div></td></tr><tr><td align="left" style="font-size:0px;padding:10px 25px;padding-top:24px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:12px;line-height:20px;text-align:left;color:{{mutedForeground}};">If the button doesn't work, copy and paste this link into your browser:</div></td></tr><tr><td align="left" style="font-size:0px;padding:10px 25px;padding-top:4px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:12px;line-height:20px;text-align:left;color:{{primary}};">{{url}}</div></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--><!-- Footer --><!--[if mso | IE]><table align="center" border="0" cellpadding="0" cellspacing="0" class="" role="presentation" style="width:{{containerWidth}}px;" width="NaN" bgcolor="{{muted}}" ><tr><td style="line-height:0px;font-size:0px;mso-line-height-rule:exactly;"><![endif]--><div style="background:{{muted}};background-color:{{muted}};margin:0px auto;max-width:{{containerWidth}}px;"><table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="background:{{muted}};background-color:{{muted}};width:100%;"><tbody><tr><td style="direction:ltr;font-size:0px;padding:20px 0;padding-bottom:{{sectionPadding}}px;padding-left:{{sectionPadding}}px;padding-right:{{sectionPadding}}px;padding-top:{{sectionPadding}}px;text-align:center;"><!--[if mso | IE]><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td class="" style="vertical-align:top;width:NaNpx;" ><![endif]--><div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;"><table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%"><tbody><tr><td align="center" style="font-size:0px;padding:10px 25px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:12px;line-height:1;text-align:center;color:{{mutedForeground}};">\xA9 {{year}} {{appName}}. All rights reserved.</div></td></tr><tr><td align="center" style="font-size:0px;padding:10px 25px;padding-top:8px;word-break:break-word;"><div style="font-family:'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;font-size:11px;line-height:1;text-align:center;color:{{mutedForeground}};">You received this email because you have an account with {{appName}}.</div></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></td></tr></tbody></table></div><!--[if mso | IE]></td></tr></table><![endif]--></div></body></html>`;
function interpolate4(template, vars) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] ?? "");
}

// src/plugin.ts
function resolveConfig(options) {
  const theme = options.customTheme ?? getTheme(options.theme ?? "minimal", options.colors);
  return {
    provider: options.provider,
    apiKey: options.apiKey,
    from: options.from ?? "noreply@example.com",
    appName: options.appName ?? "Your App",
    theme,
    sendVerificationEmail: options.sendVerificationEmail ?? true,
    sendResetPasswordEmail: options.sendResetPasswordEmail ?? true,
    sendWelcomeEmail: options.sendWelcomeEmail ?? false,
    sendMagicLinkEmail: options.sendMagicLinkEmail ?? true
  };
}
function getSubject(subject, defaultSubject, appName) {
  if (!subject) return defaultSubject.replace("{appName}", appName);
  if (typeof subject === "function") return subject(appName);
  return subject;
}
function emails(options) {
  const config = resolveConfig(options);
  return {
    id: "better-auth-emails",
    // Hooks for email events
    hooks: {
      after: [
        // Welcome email after sign-up (if enabled)
        ...config.sendWelcomeEmail ? [
          {
            matcher: (context) => context.path === "/sign-up/email",
            handler: plugins.createAuthMiddleware(async (_ctx) => {
              return void 0;
            })
          }
        ] : []
      ]
    }
  };
}
function getEmailConfig(options) {
  const config = resolveConfig(options);
  const provider = createProvider(config.provider, {
    apiKey: config.apiKey,
    from: config.from
  });
  return {
    // Email verification config
    emailVerification: config.sendVerificationEmail ? {
      sendVerificationEmail: async ({
        user,
        url
      }) => {
        const html = renderVerificationEmail(
          {
            url,
            userName: user.name,
            appName: config.appName
          },
          config.theme
        );
        const subject = getSubject(
          options.subjects?.verification,
          "Verify your email for {appName}",
          config.appName
        );
        await provider.send({
          to: user.email,
          subject,
          html
        });
      },
      sendOnSignUp: true
    } : void 0,
    // Password reset config
    ...config.sendResetPasswordEmail ? {
      sendResetPassword: async ({
        user,
        url
      }) => {
        const html = renderResetPasswordEmail(
          {
            url,
            userName: user.name,
            appName: config.appName
          },
          config.theme
        );
        const subject = getSubject(
          options.subjects?.resetPassword,
          "Reset your password for {appName}",
          config.appName
        );
        await provider.send({
          to: user.email,
          subject,
          html
        });
      }
    } : {}
  };
}
function createEmailSender(options) {
  const config = resolveConfig(options);
  const provider = createProvider(config.provider, {
    apiKey: config.apiKey,
    from: config.from
  });
  return {
    /**
     * Send a verification email
     */
    sendVerification: async (params) => {
      const html = renderVerificationEmail(
        {
          url: params.url,
          userName: params.userName,
          appName: config.appName
        },
        config.theme
      );
      return provider.send({
        to: params.to,
        subject: `Verify your email for ${config.appName}`,
        html
      });
    },
    /**
     * Send a password reset email
     */
    sendResetPassword: async (params) => {
      const html = renderResetPasswordEmail(
        {
          url: params.url,
          userName: params.userName,
          appName: config.appName
        },
        config.theme
      );
      return provider.send({
        to: params.to,
        subject: `Reset your password for ${config.appName}`,
        html
      });
    },
    /**
     * Send a welcome email
     */
    sendWelcome: async (params) => {
      const html = renderWelcomeEmail(
        {
          userName: params.userName,
          appName: config.appName,
          ctaUrl: params.ctaUrl,
          ctaText: params.ctaText
        },
        config.theme
      );
      return provider.send({
        to: params.to,
        subject: `Welcome to ${config.appName}!`,
        html
      });
    },
    /**
     * Send a magic link email
     */
    sendMagicLink: async (params) => {
      const html = renderMagicLinkEmail(
        {
          url: params.url,
          userName: params.userName,
          appName: config.appName
        },
        config.theme
      );
      return provider.send({
        to: params.to,
        subject: `Sign in to ${config.appName}`,
        html
      });
    },
    /** Access to the underlying provider */
    provider,
    /** Access to the resolved theme */
    theme: config.theme
  };
}

exports.ResendProvider = ResendProvider;
exports.createEmailSender = createEmailSender;
exports.createProvider = createProvider;
exports.createTheme = createTheme;
exports.defaultColors = defaultColors;
exports.emails = emails;
exports.getEmailConfig = getEmailConfig;
exports.getTheme = getTheme;
exports.mergeColors = mergeColors;
exports.minimalTheme = minimalTheme;
exports.modernTheme = modernTheme;
exports.renderMagicLinkEmail = renderMagicLinkEmail;
exports.renderResetPasswordEmail = renderResetPasswordEmail;
exports.renderVerificationEmail = renderVerificationEmail;
exports.renderWelcomeEmail = renderWelcomeEmail;
//# sourceMappingURL=index.cjs.map
//# sourceMappingURL=index.cjs.map