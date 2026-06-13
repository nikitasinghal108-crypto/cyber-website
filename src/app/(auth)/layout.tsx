import { Suspense } from "react";
import { GuestGuard } from "@/components/auth/guest-guard";
import { Skeleton } from "@/components/ui/skeleton";

export default function AuthGroupLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<Skeleton className="h-screen w-full" />}>
      <GuestGuard>{children}</GuestGuard>
    </Suspense>
  );
}
