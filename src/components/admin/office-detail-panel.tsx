"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Clock, MapPin, Pencil, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import type { OfficeView } from "@/contracts";
import { Button } from "@/components/ui/button";
import { DetailHeader, type DetailHeaderItem } from "@/components/ui/detail-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Toast } from "@/components/ui/toast";
import { useToast } from "@/hooks/use-toast";
import { adminHref, officeHref, OFFICE_TABS, type OfficeTab } from "./admin-tab";
import { OfficeDialog } from "./office-dialog";

interface Props {
  office: OfficeView;
  tab: OfficeTab;
  year: number;
  panels: Record<OfficeTab, ReactNode>;
}

/** Office page (A37), laid out like the project page: back link, name with metadata, then People / Holidays. */
export function OfficeDetailPanel({ office, tab, year, panels }: Props) {
  const t = useTranslations("admin.offices");
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const { toast, show, dismiss } = useToast();

  function done(saved: OfficeView) {
    setEditing(false);
    show(t("saved", { name: saved.name }));
  }

  const facts: DetailHeaderItem[] = [
    { key: "code", label: t("code"), icon: <MapPin className="size-4" />, value: office.code },
    { key: "members", label: t("columns.members"), icon: <Users className="size-4" />, value: t("memberCount", { count: office.memberCount }) },
    { key: "timezone", label: t("timezone"), icon: <Clock className="size-4" />, value: office.timezone },
  ];

  return (
    <section className="flex flex-col gap-6" aria-labelledby="office-detail-title">
      <DetailHeader
        backHref={adminHref("offices")}
        backLabel={t("backToOffices")}
        title={office.name}
        titleId="office-detail-title"
        items={facts}
        action={
          <Button variant="ghost" size="icon" className="hit-target" onClick={() => setEditing(true)} aria-label={t("edit", { name: office.name })}>
            <Pencil aria-hidden />
          </Button>
        }
      />

      <Tabs
        defaultValue={tab}
        onValueChange={(value) => router.replace(officeHref(office.id, value as OfficeTab, year), { scroll: false })}
        className="flex flex-col gap-4"
      >
        <TabsList aria-label={t("tabsLabel")} className="w-full sm:w-max">
          {OFFICE_TABS.map((value) => (
            <TabsTrigger key={value} value={value} className="px-4">
              {t(`tabs.${value}`)}
            </TabsTrigger>
          ))}
        </TabsList>
        {OFFICE_TABS.map((value) => (
          <TabsContent key={value} value={value}>
            {panels[value]}
          </TabsContent>
        ))}
      </Tabs>
      <OfficeDialog open={editing} office={office} onDone={done} onClose={() => setEditing(false)} />
      <Toast toast={toast} onDismiss={dismiss} />
    </section>
  );
}
