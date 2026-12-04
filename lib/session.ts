export interface Session {
  role: string;
  displayName: string;
  createdAt: string;
}

export const SESSION_STORAGE_KEY = 'hellocare-session';

function isValidSessionPayload(data: unknown): data is Session {
  if (!data || typeof data !== 'object') {
    return false;
  }
  const candidate = data as Record<string, unknown>;
  return (
    typeof candidate.role === 'string' &&
    candidate.role.trim().length > 0 &&
    typeof candidate.displayName === 'string' &&
    candidate.displayName.trim().length > 0 &&
    typeof candidate.createdAt === 'string' &&
    candidate.createdAt.trim().length > 0
  );
}

export function getSession(): Session | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!isValidSessionPayload(parsed)) {
      return null;
    }
    return {
      role: parsed.role,
      displayName: parsed.displayName,
      createdAt: parsed.createdAt,
    };
  } catch {
    return null;
  }
}

export function setSession(
  input: Pick<Session, 'role' | 'displayName'> & { createdAt?: string },
): Session {
  const session: Session = {
    role: input.role.trim(),
    displayName: input.displayName.trim(),
    createdAt: input.createdAt ?? new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    } catch {
      // Ignore storage write errors in private or restricted browser contexts.
    }
  }

  return session;
}

export function clearSession(): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors.
  }
}

export function hasSession(): boolean {
  return getSession() !== null;
}
