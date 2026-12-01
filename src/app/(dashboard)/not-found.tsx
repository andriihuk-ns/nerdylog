import { NotFoundPage } from "@/components/shell/not-found-page";

/** Dashboard 404: keeps the app header, so a stale link still has navigation. */
export default function DashboardNotFound() {
  return <NotFoundPage />;
}
