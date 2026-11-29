import { CardGridSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function GroupsLoading() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-36 w-full rounded-3xl" />
      <CardGridSkeleton count={6} />
    </div>
  );
}
