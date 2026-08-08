"use client";

import { useState } from "react";
import { updateName, updatePassword } from "./actions";

export default function ProfileForms({
  name,
  email,
}: {
  name: string;
  email: string;
}) {
  const [nameStatus, setNameStatus] = useState("");
  const [passwordStatus, setPasswordStatus] = useState("");
  const [passwordError, setPasswordError] = useState("");

  async function handleNameSubmit(formData: FormData) {
    setNameStatus("");
    try {
      await updateName(formData);
      setNameStatus("Амжилттай хадгалагдлаа");
    } catch (err) {
      setNameStatus(err instanceof Error ? err.message : "Алдаа гарлаа");
    }
  }

  async function handlePasswordSubmit(formData: FormData) {
    setPasswordStatus("");
    setPasswordError("");
    try {
      await updatePassword(formData);
      setPasswordStatus("Нууц vг амжилттай солигдлоо");
    } catch (err) {
      setPasswordError(err instanceof Error ? err.message : "Алдаа гарлаа");
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h2 className="text-sm font-medium text-zinc-400 mb-4">
          👤 Хэрэглэгчийн мэдээлэл
        </h2>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-lg font-bold">
            {name.charAt(0).toUpperCase() || email.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-semibold">{name || "Нэргvй"}</p>
            <p className="text-sm text-zinc-500">{email}</p>
          </div>
        </div>

        <form action={handleNameSubmit} className="space-y-3">
          <div>
            <label className="block text-sm text-zinc-400 mb-1">Нэр</label>
            <input
              name="name"
              defaultValue={name}
              className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
            />
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-1">Имэйл</label>
            <input
              value={email}
              disabled
              className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-2 text-sm text-zinc-500 cursor-not-allowed"
            />
          </div>
          {nameStatus && (
            <p
              className={`text-sm ${
                nameStatus.includes("Амжилттай")
                  ? "text-green-500"
                  : "text-red-500"
              }`}
            >
              {nameStatus}
            </p>
          )}
          <button
            type="submit"
            className="text-sm bg-zinc-800 hover:bg-zinc-700 px-4 py-1.5 rounded"
          >
            Нэр хадгалах
          </button>
        </form>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h2 className="text-sm font-medium text-zinc-400 mb-4">
          🔒 Нууц vг тохируулах
        </h2>

        <form action={handlePasswordSubmit} className="space-y-3">
          <div>
            <label className="block text-sm text-zinc-400 mb-1">Шинэ нууц vг</label>
            <input
              name="newPassword"
              type="password"
              className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
            />
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-1">Нууц vг давтах</label>
            <input
              name="confirmPassword"
              type="password"
              className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
            />
          </div>
          {passwordError && (
            <p className="text-sm text-red-500">{passwordError}</p>
          )}
          {passwordStatus && (
            <p className="text-sm text-green-500">{passwordStatus}</p>
          )}
          <button
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-700 py-2 rounded font-medium text-sm"
          >
            Нууц vг тохируулах
          </button>
        </form>
      </div>
    </div>
  );
}