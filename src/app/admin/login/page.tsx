import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { getAdmin, READONLY } from "@/lib/store";
import { LoginForm } from "../ui";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  const ready = !!getAdmin();
  return (
    <main className="ad-center">
      {READONLY ? (
        <div className="ad-card ad-login">
          <h1>Admin is offline here</h1>
          <p>This copy of the site is hosted read-only, so it can&apos;t save changes. The admin switches on when the site runs on your own server (see DEPLOY.md).</p>
        </div>
      ) : ready ? (
        <LoginForm />
      ) : (
        <div className="ad-card ad-login">
          <h1>Admin not set up yet</h1>
          <p>On the server, run <code>npm run admin:setup</code> to create the login and link your authenticator app.</p>
        </div>
      )}
    </main>
  );
}
