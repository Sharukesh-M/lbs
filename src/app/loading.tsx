import { LoadingIndicator } from "@/components/animations/LoadingIndicator";

export default function Loading() {
  return (
    <div className="flex min-h-[50vh] w-full items-center justify-center bg-white px-4 py-16">
      <LoadingIndicator variant="orbital" size="md" label="Loading view" />
    </div>
  );
}
