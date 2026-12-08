"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import { money } from "../money";
import Nav from "../Nav";
import NotConnected from "../NotConnected";
import useUser from "../useUser";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
});

export default function HistoryPage() {
  const user = useUser();
  const [splits, setSplits] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    // Row Level Security only returns this user's rows.
    supabase
      .from("splits")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) setError(error.message);
        else setSplits(data);
      });
  }, [user]);

  const remove = async (id) => {
    const { error } = await supabase.from("splits").delete().eq("id", id);
    if (error) setError(error.message);
    else setSplits((list) => list.filter((s) => s.id !== id));
  };

  let body;
  if (!supabase) {
    body = <NotConnected />;
  } else if (user === undefined) {
    body = <p className="muted">Loading…</p>;
  } else if (user === null) {
    body = (
      <section className="card auth">
        <h1>History</h1>
        <p className="muted">
          <Link href="/login">Log in</Link> to see the splits you saved.
        </p>
      </section>
    );
  } else {
    body = (
      <>
        <header className="header">
          <div>
            <h1>History</h1>
            <p>Every split you saved, newest first.</p>
          </div>
        </header>
        {error && <p className="error">{error}</p>}
        {splits === null && !error && <p className="muted">Loading…</p>}
        {splits?.length === 0 && (
          <section className="card">
            <p className="muted">
              No saved splits yet. <Link href="/">Split a bill</Link> and press
              Save.
            </p>
          </section>
        )}
        <ul className="history">
          {splits?.map((s) => (
            <li key={s.id} className="card">
              <div className="history-top">
                <div>
                  <strong>{money(Number(s.total))}</strong>
                  <span className="muted">
                    {" "}
                    · {s.people.length}{" "}
                    {s.people.length === 1 ? "person" : "people"} ·{" "}
                    {money(Number(s.share))} each
                  </span>
                </div>
                <button
                  type="button"
                  className="link-button danger"
                  onClick={() => remove(s.id)}
                >
                  Delete
                </button>
              </div>
              <p className="muted history-meta">
                {dateFormat.format(new Date(s.created_at))} · Subtotal{" "}
                {money(Number(s.subtotal))} · Tax {money(Number(s.tax))} · Tip{" "}
                {Number(s.tip_percent)}%{s.round_up ? " · Rounded up" : ""}
              </p>
              <p className="history-people">{s.people.join(", ")}</p>
            </li>
          ))}
        </ul>
      </>
    );
  }

  return (
    <main className="page">
      <Nav />
      {body}
    </main>
  );
}
