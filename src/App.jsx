import SideMenu from "./shared/components/SideMenu";
import { Outlet } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { authService } from "./features/auth/services/authService";
import LoadingUI from "./shared/components/LoadingUI";
import BurgerMenu from "./shared/components/BurguerMenu";
import { AuthSessionProvider } from "./features/auth/session/AuthSessionContext";

export default function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [sessionUser, setSessionUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(true);
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = await authService.me();
        setSessionUser(user);
        setAuthenticated(true);
      } catch {
        setSessionUser(null);
        setAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (loading) {    
    return <LoadingUI></LoadingUI>;
  }

  if (!authenticated) {
    return <Navigate to="/auth" replace />;
  }
  return (
    <AuthSessionProvider user={sessionUser}>
    <div className="relative flex h-screen overflow-hidden bg-bg-primary">
      {isOpen && (
        <button
          type="button"
          aria-label="Fechar menu"
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setIsOpen(false)}
        />)}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-primary overflow-y-auto
          transition-transform duration-200
          md:static md:translate-x-0 md:shrink-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <SideMenu />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3  px-4 py-3 md:hidden">
          
          <BurgerMenu isOpen={isOpen} setIsOpen={setIsOpen} />
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-9">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
    </AuthSessionProvider>
  );
}
