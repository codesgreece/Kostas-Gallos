import Link from "next/link";
import SeoControlCenter from "@/components/admin/SeoControlCenter";
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/admin-auth";
import { getSeoControlCenterStatus } from "@/lib/seo-status";

export const dynamic = "force-dynamic";

export default async function AdminSeoPage() {
  const configured = isAdminConfigured();
  const authenticated = configured ? await isAdminAuthenticated() : false;

  if (!configured || !authenticated) {
    return (
      <div className="mx-auto flex min-h-screen max-w-lg items-center px-4">
        <div className="w-full rounded-2xl border border-beige-soft bg-white p-8 text-center shadow-[var(--shadow-soft)]">
          <h1 className="font-display text-2xl font-semibold text-green-deep">
            SEO Control Center
          </h1>
          <p className="mt-3 text-muted">
            Απαιτείται σύνδεση στο admin panel.
          </p>
          <Link
            href="/admin"
            className="mt-6 inline-flex rounded-xl bg-green-deep px-5 py-3 text-sm font-semibold text-white"
          >
            Μετάβαση στο /admin
          </Link>
        </div>
      </div>
    );
  }

  const status = getSeoControlCenterStatus();

  return (
    <SeoControlCenter
      siteUrl={status.siteUrl}
      generatedAt={status.generatedAt}
      indexableUrlCount={status.indexableUrlCount}
      checks={status.checks}
    />
  );
}
