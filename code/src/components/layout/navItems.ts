import {
  Home,
  Users,
  BookOpen,
  FolderArchive,
  Calendar,
  MessageSquare,
  User as UserIcon,
  ShieldAlert,
  type LucideIcon,
} from "lucide-react";

export interface DashboardNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

/**
 * Returns the canonical dashboard navigation items for the given user context.
 * Shared between the desktop sidebar and mobile navigation drawer.
 */
export function getDashboardNavItems(
  userId?: string,
  role?: string
): DashboardNavItem[] {
  return [
    { label: "Community Feed", href: "/feed", icon: Home },
    { label: "Friends & Peers", href: "/friends", icon: Users },
    { label: "Academic Groups", href: "/groups", icon: BookOpen },
    { label: "Course Materials", href: "/materials", icon: FolderArchive },
    { label: "Schedule Board", href: "/schedule", icon: Calendar },
    { label: "Direct Messages", href: "/messages", icon: MessageSquare },
    ...(userId ? [{ label: "My Profile", href: `/profile/${userId}`, icon: UserIcon }] : []),
    ...(role === "ADMIN" ? [{ label: "Admin Control", href: "/admin", icon: ShieldAlert }] : []),
  ];
}
