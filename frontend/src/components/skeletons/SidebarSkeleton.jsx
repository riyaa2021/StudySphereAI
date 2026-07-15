import Skeleton from "../common/Skeleton";

function SidebarSkeleton() {
  return (
    <div className="h-full p-5">

      <Skeleton className="h-8 w-3/4 mb-6" />

      <Skeleton className="h-10 w-full mb-6" />

      <Skeleton className="h-10 w-full mb-8" />

      <div className="space-y-4">

        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="
              rounded-lg
              border
              border-[#2A2A40]
              bg-[#1A1A2E]
              p-4
            "
          >
            <Skeleton className="h-4 w-3/4 mb-2" />

            <Skeleton className="h-3 w-1/2" />
          </div>
        ))}

      </div>

    </div>
  );
}

export default SidebarSkeleton;