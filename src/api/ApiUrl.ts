export const API_BASE_URL = window.__XPENSE_CONFIG__?.apiBaseUrl || process.env.REACT_APP_API_BASE_URL || '';

export const SIGN_IN_URL = `${API_BASE_URL}/v1/auth/signIn`;
export const SIGN_UP_URL = `${API_BASE_URL}/v1/auth/signUp`;
export const EXPENSES_URL = `${API_BASE_URL}/v1/expenses`;
export const FILE_URL = `${API_BASE_URL}/v1/file`;
export const FILE_MAPPER_URL = `${API_BASE_URL}/v1/expenses/statement`;
export const METRICS_URL = `${API_BASE_URL}/v1/metrics`;
export const TAG_URL = `${API_BASE_URL}/v1/tag`;
export const USER_SETTINGS_URL = `${API_BASE_URL}/v1/user/settings`;
export const USER_MAIL_LABELS_URL = `${USER_SETTINGS_URL}/mail/labels`;
export const MUTUAL_FUND_URL = `${API_BASE_URL}/v1/mf`;
export const LOGOUT_URL = `${API_BASE_URL}/v1/logout`;
export const USER_BANK_ACCOUNT_URL = `${API_BASE_URL}/v1/userBankAccount`;
