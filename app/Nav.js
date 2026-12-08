"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";
import useUser from "./useUser";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const user = useUser();
  const router = useRouter();

  const logOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <nav className="nav">
      <Link href="/" className="brand">
        Split the Bill
      </Link>
      <div className="nav-links">
        {user && (
          <>
            <Link href="/history">History</Link>
            <span className="muted nav-email">{user.email}</span>
            <button type="button" className="link-button" onClick={logOut}>
              Log out
            </button>
          </>
        )}
        {user === null && <Link href="/login">Log in</Link>}
        <ThemeToggle />
      </div>
    </nav>
  );
}
