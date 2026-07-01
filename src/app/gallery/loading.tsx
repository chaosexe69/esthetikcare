export default function GalleryLoading() {
  return (
    <div className="flex flex-col">
      {/* Page Header Skeleton */}
      <section className="relative py-24 sm:py-32 overflow-hidden bg-gradient-to-b from-background via-primary/5 to-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="mx-auto h-12 sm:h-14 lg:h-16 w-48 bg-muted/60 rounded-lg animate-pulse" />
          <div className="mx-auto mt-4 h-5 w-96 max-w-full bg-muted/40 rounded-md animate-pulse" />
        </div>
      </section>

      {/* Filter Tabs Skeleton */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-9 w-20 rounded-lg bg-muted/50 animate-pulse"
                style={{ animationDelay: `${i * 80}ms` }}
              />
            ))}
          </div>

          {/* Grid Skeleton */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className={`relative rounded-xl overflow-hidden bg-muted/30 animate-pulse ${
                  i % 7 === 0 || i % 11 === 0
                    ? "col-span-2 row-span-2 min-h-[320px]"
                    : i % 5 === 0 || i % 13 === 0
                    ? "col-span-2 min-h-[160px]"
                    : "min-h-[200px]"
                }`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="size-8 rounded-full bg-muted/40 animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
