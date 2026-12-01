import { BriefcaseBusiness, CircleCheck, CircleX, Mail, MapPin, Shield } from "lucide-react";
import { useTranslations } from "next-intl";
import type { DirectoryUser, OfficeView } from "@/contracts";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DetailHeader, type DetailHeaderItem } from "@/components/ui/detail-header";
import { initials } from "@/components/lib/format";
import { officeHref } from "@/components/admin/admin-tab";

/** People page header: identity and icon-led metadata; back to Team, Directory or their office. */
export function PersonHeader({
  user,
  office,
  from,
}: {
  user: DirectoryUser;
  office: OfficeView | undefined;
  from: "team" | "directory" | "office";
}) {
  const t = useTranslations("people");
  const tRole = useTranslations("roles");
  const tc = useTranslations("common");
  const officeValue = office ? `${office.code} · ${office.name}` : t("noOffice");
  const statusValue = user.isActive ? tc("active") : tc("archived");
  const back =
    from === "office" && office
      ? { href: officeHref(office.id), label: t("backOffice", { name: office.name }) }
      : from === "directory"
        ? { href: "/admin?tab=directory", label: t("backDirectory") }
        : { href: "/team", label: t("backTeam") };

  const items: DetailHeaderItem[] = [
    ...(user.title?.trim()
      ? [{ key: "position", label: t("position"), icon: <BriefcaseBusiness className="size-4" />, value: user.title.trim() }]
      : []),
    {
      key: "email",
      label: t("email"),
      icon: <Mail className="size-4" />,
      value: (
        <a
          href={`mailto:${user.email}`}
          className="inline-flex min-h-11 items-center rounded-sm hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:min-h-0"
        >
          {user.email}
        </a>
      ),
    },
    {
      key: "office",
      label: t("office"),
      icon: <MapPin className="size-4" />,
      value: officeValue,
      ariaLabel: `${t("office")}: ${officeValue}`,
    },
    {
      key: "role",
      label: t("role"),
      icon: <Shield className="size-4" />,
      value: tRole(user.role),
      ariaLabel: `${t("role")}: ${tRole(user.role)}`,
    },
    {
      key: "status",
      label: t("status"),
      icon: user.isActive ? <CircleCheck className="size-4 text-work" /> : <CircleX className="size-4" />,
      value: statusValue,
      ariaLabel: `${t("status")}: ${statusValue}`,
    },
  ];

  return (
    <DetailHeader
      backHref={back.href}
      backLabel={back.label}
      title={user.fullName}
      leading={
        <Avatar className="size-14">
          {user.avatarUrl ? <AvatarImage src={user.avatarUrl} alt="" /> : null}
          <AvatarFallback>{initials(user.fullName)}</AvatarFallback>
        </Avatar>
      }
      items={items}
    />
  );
}
