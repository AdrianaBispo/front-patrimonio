import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { HOME_ROUTES } from "../permissions";
import { useAuthSession } from "../session/AuthSessionContext";

export default function ForbiddenPage() {
  const { t } = useTranslation();
  const { can } = useAuthSession();
  const destination = HOME_ROUTES.find((route) => can(route.permission));

  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <h3 className="mb-2 text-primary/80">{t("auth.forbidden.title")}</h3>
      <p className="mb-6 text-sm text-text-primary/70">
        {t("auth.forbidden.description")}
      </p>
      {destination && (
        <Link
          to={destination.path}
          className="inline-flex rounded-md bg-primary px-6 py-2 text-sm font-semibold text-white"
        >
          {t("auth.forbidden.back")}
        </Link>
      )}
    </div>
  );
}
