import Skeleton from "../common/Skeleton";

function NotebookCardSkeleton() {
  return (
    <div
      className="
        rounded-xl
        border
        border-[#2A2A40]
        bg-[#1A1A2E]
        p-5
      "
    >
      <Skeleton className="h-6 w-2/3 mb-4" />

      <Skeleton className="h-4 w-full mb-2" />

      <Skeleton className="h-4 w-5/6 mb-6" />

      <div className="flex justify-between">
        <Skeleton className="h-4 w-20" />

        <Skeleton className="h-4 w-12" />
      </div>
    </div>
  );
}

export default NotebookCardSkeleton;