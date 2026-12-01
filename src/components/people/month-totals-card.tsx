import { useTranslations } from "next-intl";
import type { RollupTotals } from "@/contracts";
import { MetricCard } from "@/components/ui/metric-card";
import { Numeric } from "@/components/ui/typography";
import { useFormat } from "@/hooks/use-format";

/** A15 people page: the person's month totals from the team rollup (Stream A only). */
export function MonthTotalsCard({ totals, month }: { totals: RollupTotals | null; month: string }) {
  const t = useTranslations("people.totals");
  const tc = useTranslations("common");
  const f = useFormat();
  const stats = totals
    ? [
        { label: t("hours"), value: tc("hours", { value: f.hours(totals.hours) }) },
        { label: t("days"), value: f.days(totals.days) },
        { label: t("vacSick"), value: f.count(totals.vacSick) },
        { label: t("holidays"), value: f.count(totals.holidays) },
      ]
    : [];
  return (
    <MetricCard
      id="month-totals-title"
      title={t("title")}
      subtitle={f.month(month)}
      empty={stats.length === 0 ? t("empty") : undefined}
    >
      <dl className="grid grid-cols-2 gap-4">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="text-xs font-medium text-muted-foreground">{s.label}</dt>
            <dd>
              <Numeric as="span" size="lg">
                {s.value}
              </Numeric>
            </dd>
          </div>
        ))}
      </dl>
    </MetricCard>
  );
}
