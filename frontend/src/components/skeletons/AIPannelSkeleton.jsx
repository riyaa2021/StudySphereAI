import Skeleton from "../common/Skeleton";

function AIPanelSkeleton() {
  return (
    <div className="flex h-full flex-col">

      {/* Header */}
      <div className="border-b border-[#2A2A40] p-4">
        <Skeleton className="h-6 w-40 mb-2" />
        <Skeleton className="h-4 w-52" />
      </div>

      {/* Summary Button */}
      <div className="border-b border-[#2A2A40] p-4">
        <Skeleton className="h-10 w-full" />
      </div>

      {/* Chat */}
      <div className="flex-1 p-4 space-y-5">

        <Skeleton className="h-16 w-3/4" />

        <Skeleton className="h-20 w-5/6" />

        <div className="flex justify-end">
          <Skeleton className="h-14 w-2/3" />
        </div>

        <Skeleton className="h-20 w-4/5" />

      </div>

      {/* Input */}
      <div className="border-t border-[#2A2A40] p-4">
        <Skeleton className="h-16 w-full" />
      </div>

    </div>
  );
}

export default AIPanelSkeleton;