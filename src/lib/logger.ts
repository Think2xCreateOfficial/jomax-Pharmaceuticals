type LogContext = Record<string, unknown>;

const isDevelopment = process.env.NODE_ENV === 'development';

export const logger = {
  warn(message: string, context?: LogContext) {
    if (isDevelopment) {
      console.warn(`[JOMAK] ${message}`, context ?? '');
    }
  },
  error(message: string, error?: unknown, context?: LogContext) {
    if (isDevelopment) {
      console.error(`[JOMAK] ${message}`, error, context ?? '');
      return;
    }
    // Production: log concise message without raw stack traces or PII
    console.error(`[JOMAK] ${message}`);
  },
};
