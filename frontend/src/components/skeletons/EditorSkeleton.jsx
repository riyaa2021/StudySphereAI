import Skeleton from "../common/Skeleton";

function EditorSkeleton() {
  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-5xl mx-auto p-10">

        {/* Toolbar */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex gap-3">
            <Skeleton className="h-10 w-28" />
            <Skeleton className="h-10 w-24" />
          </div>

          <Skeleton className="h-4 w-24" />
        </div>

        {/* Title */}
        <Skeleton className="h-10 w-2/3 mb-8" />

        {/* Tags */}
        <Skeleton className="h-12 w-full mb-8" />

        {/* Content */}
        <div className="space-y-4">
          {Array.from({ length: 14 }).map((_, index) => (
            <Skeleton
              key={index}
              className={`h-4 ${
                index % 4 === 0
                  ? "w-3/4"
                  : "w-full"
              }`}
            />
          ))}
        </div>

      </div>
    </div>
  );
}

export default EditorSkeleton;