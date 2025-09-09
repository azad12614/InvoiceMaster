import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="grid grid-4 md:grid-cols-2 lg:grid-cols-4 md:gap-8">
      <Skeleton className="h-[125px] w-full rounded-xl" />
      <Skeleton className="h-[125px] w-full rounded-xl" />
      <Skeleton className="h-[125px] w-full rounded-xl" />
      <Skeleton className="h-[125px] w-full rounded-xl" />
      <div className="grid gap-4 lg:grid-cols-3 md:gap-8 w-full">
        <Skeleton className="col-span-2 h-[625px] w-[625px] rounded-xl" />
        <Skeleton className="col-span-1 h-[625px] w-[125px] rounded-xl" />
      </div>
    </div>
  );
}
