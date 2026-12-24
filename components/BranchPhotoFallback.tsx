import Image from "next/image";

/** Stands in for a branch photo the clinic has not supplied yet. Decorative: the
 *  branch name is always beside it. Fills its positioned parent. */
export function BranchPhotoFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-tint">
      <Image src="/brand/kaiteki-logo-200.png" alt="" width={200} height={200} className="h-auto w-1/4 max-w-[120px]" />
    </div>
  );
}
