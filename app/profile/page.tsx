import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import ProfileForms from "./ProfileForms";

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="max-w-2xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold mb-6">Профайл</h1>
        <ProfileForms
          name={session.user.name || ""}
          email={session.user.email || ""}
        />
      </div>
    </main>
  );
}