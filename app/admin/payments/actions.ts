"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

const PLAN_DAYS: Record<string, number> = {
  Сарын: 30,
  Улирлын: 90,
  "Хагас жилийн": 180,
};

async function requireAdmin() {
  const session = await auth();
  if (!session?.user?.email) throw new Error("Нэвтрээгvй байна");

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });
  if (!user || user.role !== "admin") throw new Error("Эрхгvй байна");

  return user;
}

export async function approvePayment(paymentId: number) {
  await requireAdmin();

  const payment = await prisma.payment.findUnique({
    where: { id: paymentId },
  });
  if (!payment) throw new Error("Төлбөр олдсонгvй");

  const days = PLAN_DAYS[payment.planName] || 30;

  const user = await prisma.user.findUnique({ where: { id: payment.userId } });
  const baseDate =
    user?.subscriptionUntil && user.subscriptionUntil > new Date()
      ? user.subscriptionUntil
      : new Date();

  const newUntil = new Date(baseDate.getTime() + days * 24 * 60 * 60 * 1000);

  await prisma.$transaction([
    prisma.payment.update({
      where: { id: paymentId },
      data: { status: "approved" },
    }),
    prisma.user.update({
      where: { id: payment.userId },
      data: { subscriptionUntil: newUntil },
    }),
  ]);

  revalidatePath("/admin/payments");
}

export async function rejectPayment(paymentId: number) {
  await requireAdmin();

  await prisma.payment.update({
    where: { id: paymentId },
    data: { status: "rejected" },
  });

  revalidatePath("/admin/payments");
}