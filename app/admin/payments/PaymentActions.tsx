"use client";

import { useTransition } from "react";
import { approvePayment, rejectPayment } from "./actions";

export default function PaymentActions({ paymentId }: { paymentId: number }) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex gap-2">
      <button
        onClick={() => startTransition(() => approvePayment(paymentId))}
        disabled={isPending}
        className="bg-green-600 hover:bg-green-700 text-sm px-4 py-1.5 rounded-full disabled:opacity-50"
      >
        Батлах
      </button>
      <button
        onClick={() => startTransition(() => rejectPayment(paymentId))}
        disabled={isPending}
        className="bg-red-600 hover:bg-red-700 text-sm px-4 py-1.5 rounded-full disabled:opacity-50"
      >
        Татгалзах
      </button>
    </div>
  );
}