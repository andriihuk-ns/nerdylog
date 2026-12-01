import { getTranslations } from "next-intl/server";
import { NotFoundPanel } from "./not-found-panel";

/** Server wrapper that resolves copy for the 404 boundaries (root and dashboard). */
export async function NotFoundPage() {
  const t = await getTranslations("notFoundPage");
  return <NotFoundPanel code={t("code")} title={t("title")} description={t("description")} actionLabel={t("back")} />;
}
