import Link from "next/link";
import type { SeoCheck } from "@/lib/seo-status";

const STATUS_STYLES: Record<SeoCheck["status"], string> = {
  pass: "bg-green-mist text-green-deep",
  warn: "bg-amber-50 text-amber-800",
  fail: "bg-red-50 text-red-700",
  external: "bg-beige/40 text-ink",
};

type SeoControlCenterProps = {
  siteUrl: string;
  generatedAt: string;
  indexableUrlCount: number;
  checks: SeoCheck[];
};

export default function SeoControlCenter({
  siteUrl,
  generatedAt,
  indexableUrlCount,
  checks,
}: SeoControlCenterProps) {
  const pass = checks.filter((c) => c.status === "pass").length;
  const external = checks.filter((c) => c.status === "external").length;
  const fail = checks.filter((c) => c.status === "fail" || c.status === "warn").length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-green-natural uppercase">
            SEO Control Center
          </p>
          <h1 className="font-display mt-2 text-3xl font-semibold text-green-deep">
            Τεχνική κατάσταση SEO
          </h1>
          <p className="mt-2 text-sm text-muted">
            Εσωτερικό εργαλείο — όχι δημόσιο. Τελευταία ενημέρωση:{" "}
            {new Date(generatedAt).toLocaleString("el-GR")}
          </p>
        </div>
        <Link
          href="/admin"
          className="rounded-xl border border-beige-soft bg-white px-4 py-2.5 text-sm font-semibold text-green-deep"
        >
          ← Admin φωτογραφιών
        </Link>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-beige-soft bg-white p-5">
          <p className="text-sm text-muted">Site URL</p>
          <p className="mt-1 break-all font-semibold text-green-deep">{siteUrl}</p>
        </div>
        <div className="rounded-2xl border border-beige-soft bg-white p-5">
          <p className="text-sm text-muted">Indexable URLs (code)</p>
          <p className="mt-1 text-3xl font-semibold text-green-deep">
            {indexableUrlCount}
          </p>
        </div>
        <div className="rounded-2xl border border-beige-soft bg-white p-5">
          <p className="text-sm text-muted">Checks</p>
          <p className="mt-1 text-sm text-ink">
            {pass} pass · {external} external · {fail} warn/fail
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-beige-soft bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-beige-soft bg-off-white/80 text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Check</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Detail</th>
            </tr>
          </thead>
          <tbody>
            {checks.map((check) => (
              <tr key={check.id} className="border-b border-beige-soft/70 last:border-0">
                <td className="px-4 py-3 font-medium text-ink">{check.label}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold uppercase ${STATUS_STYLES[check.status]}`}
                  >
                    {check.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted">{check.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 rounded-2xl border border-beige-soft bg-white p-6">
        <h2 className="font-display text-xl font-semibold text-green-deep">
          CLI audits
        </h2>
        <p className="mt-2 text-sm text-muted">
          Τρέξτε τοπικά ή στο CI:
        </p>
        <pre className="mt-3 overflow-x-auto rounded-xl bg-green-deep px-4 py-3 text-sm text-white">
npm run seo:audit
        </pre>
        <p className="mt-4 text-sm text-muted">
          Έγγραφα στρατηγικής: φάκελος <code>seo/</code> στο repository.
        </p>
      </div>
    </div>
  );
}
