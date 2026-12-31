import "client-only";

const SESSION_LOCK_NAME = "chatlify-auth-session";

export async function withSessionLock<T>(
  operation: () => Promise<T>,
): Promise<T> {
  if (typeof navigator !== "undefined" && navigator.locks) {
    return navigator.locks.request(
      SESSION_LOCK_NAME,
      { mode: "exclusive" },
      operation,
    );
  }

  return operation();
}
