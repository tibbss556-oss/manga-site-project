"use client";

import { useState, useTransition } from "react";
import { submitPaymentRequest } from "@/app/pricing/actions";

export default function PaymentModal({
  planName,
  price,
}: {
  planName: string;
  price: string;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isPending, startTransition] = useTransition();

  const bankInfo = {
    bank: "Хаан Банк",
    accountNumber: "5123456789",
    accountName: "ТАНЫ НЭР",
  };

  function copyAccount() {
    navigator.clipboard.writeText(bankInfo.accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleSubmit() {
    startTransition(async () => {
      await submitPaymentRequest(planName, price);
      setSubmitted(true);
    });
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="w-full bg-zinc-800 hover:bg-zinc-700 py-2.5 rounded-lg font-medium transition"
      >
        Авах
      </button>

      {open && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 max-w-sm w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Төлбөр төлөх</h3>
              <button
                onClick={() => setOpen(false)}
                className="text-zinc-500 hover:text-white"
              >
                ✕
              </button>
            </div>

            {submitted ? (
              <div className="text-center py-6">
                <p className="text-3xl mb-3">✅</p>
                <p className="text-sm text-zinc-300 mb-1">Хvсэлт амжилттай илгээгдлээ!</p>
                <p className="text-xs text-zinc-500">
                  Админ шилжvvлгийг баталгаажуулсны дараа таны эрх идэвхжинэ.
                </p>
              </div>
            ) : (
              <>
                <p className="text-sm text-zinc-400 mb-1">{planName} багц</p>
                <p className="text-2xl font-bold mb-4">{price}</p>

                <div className="bg-zinc-800 rounded-lg p-4 space-y-2 mb-4">
                  <div>
                    <p className="text-xs text-zinc-500">Банк</p>
                    <p className="text-sm">{bankInfo.bank}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500">Дансны дугаар</p>
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-mono">{bankInfo.accountNumber}</p>
                      <button
                        onClick={copyAccount}
                        className="text-xs bg-zinc-700 hover:bg-zinc-600 px-2 py-1 rounded"
                      >
                        {copied ? "Хуулсан ✓" : "Хуулах"}
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500">Хvлээн авагч</p>
                    <p className="text-sm">{bankInfo.accountName}</p>
                  </div>
                </div>

                <p className="text-xs text-zinc-500 mb-4">
                  Дээрх дансанд {price} шилжvvлээд, доорх товчийг дарж бидэнд мэдэгдэнэ vv. Шилжvvлэг баталгаажсаны дараа таны эрх 24 цагийн дотор идэвхжинэ.
                </p>

                <button
                  onClick={handleSubmit}
                  disabled={isPending}
                  className="w-full bg-orange-600 hover:bg-orange-700 py-2 rounded-lg text-sm font-medium disabled:opacity-50"
                >
                  {isPending ? "Илгээж байна..." : "Төлбөр хийсэн"}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}