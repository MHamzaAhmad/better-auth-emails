import type { ThemeModule } from '../types';
import { name, defaultColors } from './colors';
import { renderVerificationEmail } from './templates/verification';
import { renderResetPasswordEmail } from './templates/reset-password';
import { renderMagicLinkEmail } from './templates/magic-link';
import { renderOtpEmail } from './templates/otp';

/**
 * Brutalist theme module
 */
const theme: ThemeModule = {
    name,
    defaultColors,
    renderVerificationEmail,
    renderResetPasswordEmail,
    renderMagicLinkEmail,
    renderOtpEmail,
};

export default theme;
