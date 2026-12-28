import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { getAdmin, READONLY } from "@/lib/store";
import { LoginForm } from "../ui";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  const ready = !!getAdmin();
  return (
    <main className="gkp-center">
      {READONLY && !ready ? (
        <div className="gkp-card gkp-login">
          <h1>Admin is offline here</h1>
          <p>To switch it on here, add the admin settings to Vercel: run <code>npm run admin:vercel</code> on your computer and follow its steps (see docs/ADMIN-ON-VERCEL.md).</p>
        </div>
      ) : ready ? (
        <LoginForm />
      ) : (
        <div className="gkp-card gkp-login">
          <h1>Admin not set up yet</h1>
          <p>On the server, run <code>npm run admin:setup</code> to create the login and link your authenticator app.</p>
        </div>
      )}
    </main>
  );
}
