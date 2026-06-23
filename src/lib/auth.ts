export interface AuthUser {
  id: string;
  email: string;
  name: string;
}

/** 데모용 목 계정 (프로덕션에서는 반드시 제거·교체) */
export const MOCK_AUTH_USER = {
  id: "demo",
  email: "demo@pajang.kr",
  password: "pajang2026",
  name: "데모 사용자",
  sessionToken: "mock-demo-user",
} as const;

const SESSION_TOKENS: Record<string, AuthUser> = {
  [MOCK_AUTH_USER.sessionToken]: {
    id: MOCK_AUTH_USER.id,
    email: MOCK_AUTH_USER.email,
    name: MOCK_AUTH_USER.name,
  },
};

export const AUTH_COOKIE_NAME = "pajang-session";

export function validateMockCredentials(
  email: string,
  password: string
): AuthUser | null {
  const normalizedEmail = email.trim().toLowerCase();
  if (
    normalizedEmail === MOCK_AUTH_USER.email &&
    password === MOCK_AUTH_USER.password
  ) {
    return {
      id: MOCK_AUTH_USER.id,
      email: MOCK_AUTH_USER.email,
      name: MOCK_AUTH_USER.name,
    };
  }
  return null;
}

export function getUserBySessionToken(token: string | undefined): AuthUser | null {
  if (!token) return null;
  return SESSION_TOKENS[token] ?? null;
}

export function getSessionTokenForUser(userId: string): string | null {
  if (userId === MOCK_AUTH_USER.id) return MOCK_AUTH_USER.sessionToken;
  return null;
}
