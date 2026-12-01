import { useTranslations } from "next-intl";
import type { PtoBalance } from "@/contracts";
import { MetricCard } from "@/components/ui/metric-card";
import { Numeric } from "@/components/ui/typography";
import { useFormat } from "@/hooks/use-format";

/** Annual balances for vacation and sick leave; each allowance is tracked independently. */
export function PtoBalanceCard({ balance }: { balance: PtoBalance }) {
  const { allowanceDays, remainingDays, vacationUsedDays, sickAllowanceDays, sickRemainingDays, sickUsedDays, year } = balance;
  const t = useTranslations("pto");
  const f = useFormat();
  return (
    <MetricCard id="pto-title" title={t("title")} subtitle={String(year)}>
      <dl className="grid grid-cols-2 gap-4 border-t pt-4">
        <div className="flex flex-col gap-1">
          <dt className="text-xs font-medium text-muted-foreground">{t("vacationBalance")}</dt>
          <dd className="flex flex-col gap-1">
            {remainingDays !== null && allowanceDays !== null ? (
              <Numeric value={remainingDays} size="xl" tone={remainingDays < 0 ? "pto" : "default"} className="block">
                {f.count(remainingDays)}
              </Numeric>
            ) : (
              <span className="text-sm text-muted-foreground">{t("noAllowance")}</span>
            )}
            <span className="text-xs text-muted-foreground">
              {t("used", { count: vacationUsedDays, value: f.count(vacationUsedDays) })}
            </span>
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-xs font-medium text-muted-foreground">{t("sickDays")}</dt>
          <dd className="flex flex-col gap-1">
            {sickRemainingDays !== null && sickAllowanceDays !== null ? (
              <Numeric value={sickRemainingDays} size="xl" tone={sickRemainingDays < 0 ? "pto" : "default"} className="block">
                {f.count(sickRemainingDays)}
              </Numeric>
            ) : (
              <span className="text-sm text-muted-foreground">{t("noSickAllowance")}</span>
            )}
            <span className="text-xs text-muted-foreground">
              {t("used", { count: sickUsedDays, value: f.count(sickUsedDays) })}
            </span>
          </dd>
        </div>
      </dl>
    </MetricCard>
  );
}
