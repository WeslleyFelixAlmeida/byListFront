import { Suspense } from "react";
import Refresh_auth from "@/components/refresh_auth";

export default function RefreshPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Refresh_auth />
    </Suspense>
  );
}
