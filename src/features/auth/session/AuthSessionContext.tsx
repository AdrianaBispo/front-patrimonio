import { createContext, use, useCallback, useMemo, type ReactNode } from "react";
import { collectPermissionNames } from "../permissions";

type AuthSessionValue = {
  user: unknown;
  can: (permission: string) => boolean;
};

const AuthSessionContext = createContext<AuthSessionValue | null>(null);

export function AuthSessionProvider({
  user,
  children,
}: {
  user: unknown;
  children: ReactNode;
}) {
  const permissions = useMemo(() => collectPermissionNames(user), [user]);
  const can = useCallback(
    (permission: string) => permissions.has(permission),
    [permissions],
  );
  const value = useMemo(() => ({ user, can }), [user, can]);

  return (
    <AuthSessionContext value={value}>
      {children}
    </AuthSessionContext>
  );
}

export function useAuthSession() {
  const session = use(AuthSessionContext);
  if (!session) {
    throw new Error("useAuthSession must be used inside AuthSessionProvider");
  }
  return session;
}
