import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const supabase = await createClient();

  // Get logged-in user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Not logged in → login
  if (!user) {
    redirect("/login");
  }

  // Not admin → notes
  if (user.email !== "admin@gmail.com") {
    redirect("/notes");
  }

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Welcome, Admin 👑</p>
    </div>
  );
}
