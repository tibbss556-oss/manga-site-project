"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";

export async function updateName(formData: FormData) {
  const session = await auth();
  if (!session?.user?.email) throw new Error("Нэвтрээгvй байна");

  const name = formData.get("name") as string;
  if (!name) throw new Error("Нэр хоосон байж болохгvй");

  await prisma.user.update({
    where: { email: session.user.email },
    data: { name },
  });

  revalidatePath("/profile");
}

export async function updatePassword(formData: FormData) {
  const session = await auth();
  if (!session?.user?.email) throw new Error("Нэвтрээгvй байна");

  const newPassword = formData.get("newPassword") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  if (!newPassword || newPassword.length < 6) {
    throw new Error("Нууц vг 6-с дээш тэмдэгттэй байх ёстой");
  }

  if (newPassword !== confirmPassword) {
    throw new Error("Нууц vг таарахгvй байна");
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  await prisma.user.update({
    where: { email: session.user.email },
    data: { password: hashedPassword },
  });

  revalidatePath("/profile");
}