import React from "react";
import Link from "next/link";
import { MessageSquare, FileText, Calendar, Users } from "lucide-react";
import { cn } from "@/lib/utils";

interface GroupSubNavProps {
  groupId: string;
  activeTab: "feed" | "materials" | "schedule" | "members";
  materialsCount?: number;
  eventsCount?: number;
  membersCount?: number;
}

/**
 * Shared horizontal sub-navigation bar for Group Feed, Materials, Schedule, and Members pages.
 */
export function GroupSubNav({
  groupId,
  activeTab,
  materialsCount,
  eventsCount,
  membersCount,
}: GroupSubNavProps) {
  const tabs = [
    {
      key: "feed" as const,
      label: "Group Feed",
      href: `/groups/${groupId}`,
      icon: MessageSquare,
    },
    {
      key: "materials" as const,
      label:
        typeof materialsCount === "number"
          ? `Course Materials (${materialsCount})`
          : "Course Materials",
      href: `/groups/${groupId}/materials`,
      icon: FileText,
    },
    {
      key: "schedule" as const,
      label:
        typeof eventsCount === "number"
          ? `Schedule (${eventsCount})`
          : "Schedule",
      href: `/groups/${groupId}/schedule`,
      icon: Calendar,
    },
    {
      key: "members" as const,
      label:
        typeof membersCount === "number"
          ? `Members (${membersCount})`
          : "Members",
      href: `/groups/${groupId}/members`,
      icon: Users,
    },
  ];

  return (
    <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 overflow-x-auto pb-1">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.key;
        return (
          <Link
            key={tab.key}
            href={tab.href}
            className={cn(
              "flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm whitespace-nowrap shrink-0 transition-colors",
              isActive
                ? "font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm"
                : "font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
            )}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
