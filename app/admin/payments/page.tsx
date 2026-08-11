import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import PaymentActions from "./PaymentActions";

export default async function AdminPaymentsPage() {
  const session = await auth();

  if (!session?.user?.email) redirect("/login");

  const currentUser = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!currentUser || currentUser.role !== "admin") {
    redirect("/");
  }

  const payments = await prisma.payment.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
  });

  const pending = payments.filter((p) => p.status === "pending");
  const others = payments.filter((p) => p.status !== "pending");

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold mb-6">Хvлээгдэж буй төлбөрvvд</h1>

        {pending.length === 0 ? (
          <p className="text-zinc-500 mb-10">Хvлээгдэж буй төлбөр алга байна.</p>
        ) : (
          <div className="space-y-3 mb-10">
            {pending.map((p) => (
              <div
                key={p.id}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 flex items-center justify-between"
              >
                <div>
                  <p className="font-medium">{p.user.name || p.user.email}</p>
                  <p className="text-sm text-zinc-500">{p.user.email}</p>
                  <p className="text-sm text-zinc-400 mt-1">
                    {p.planName} багц — {p.amount}
                  </p>
                  <p className="text-xs text-zinc-600">
                    {new Date(p.createdAt).toLocaleString("mn-MN")}
                  </p>
                </div>
                <PaymentActions paymentId={p.id} />
              </div>
            ))}
          </div>
        )}

        <h2 className="text-lg font-bold mb-4">Түvхэн бvртгэл</h2>
        <div className="space-y-2">
          {others.map((p) => (
            <div
              key={p.id}
              className="bg-zinc-900/50 rounded-lg p-3 flex items-center justify-between text-sm"
            >
              <span>
                {p.user.email} — {p.planName}
              </span>
              <span
                className={
                  p.status === "approved" ? "text-green-500" : "text-red-500"
                }
              >
                {p.status === "approved" ? "Баталгаажсан" : "Татгалзсан"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}