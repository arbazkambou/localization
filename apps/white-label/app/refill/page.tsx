import RefillForm from "@/components/purchase/RefillForm";
import UserCredit from "@/components/purchase/UserCredit";
import OrderHistoryTable from "@/components/tables/OrderHistoryTable";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { Suspense } from "react";

async function Page() {
  return (
    <>
      <section className="container mt-16 flex flex-col justify-between gap-[1rem] xl:flex-row xl:items-start">
        <h1 className="font-montserrat text-h2-md font-600 xl:text-start xl:text-h2-xl">
          Refill your wallet
        </h1>
        <Suspense fallback={<Skeleton className="h-12 w-full rounded-md" />}>
          <RefillForm />
        </Suspense>

        <div className="flex items-center xl:justify-end">
          <UserCredit />
        </div>
      </section>
      <Suspense fallback={<Skeleton className="mt-8 h-64 w-full rounded-md" />}>
        <OrderHistoryTable />
      </Suspense>
    </>
  );
}
export default Page;