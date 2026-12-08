export default function NotConnected() {
  return (
    <section className="card auth">
      <h1>Not connected to Supabase yet</h1>
      <p className="muted">
        Log in and history need a database. Add your Supabase Project URL and
        publishable key to <code>.env.local</code>, then restart the dev
        server. The calculator works without it.
      </p>
    </section>
  );
}
