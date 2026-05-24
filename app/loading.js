import Skeleton from "react-loading-skeleton";
export default function Loading() {
  return (
    <div className="p-4">
      <Skeleton count={10} height={40} className="mb-2" />
    </div>
  );
}   