"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

export async function submitPaymentRequest(planName: string, amount: string) {
  const session = await auth();
  if (!session?.user?.email) throw new Error("Нэвтрээгvй байна");

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });
  if (!user) throw new Error("Хэрэглэгч олдсонгvй");

  await prisma.payment.create({
    data: { userId: user.id, planName, amount, status: "pending" },
  });

  revalidatePath("/admin/payments");
}