"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

type Member = {
  id: string;
  profile_id: string;
  membership_stage: string;
  joined_on: string | null;
  profile?: { display_name: string | null; phone: string | null; email: string | null } | null;
};
type Session = {
  id: string;
  title: string;
  ministry_name: string;
  session_type: string;
  session_date: string;
  children_count: number;
  visitor_count: number;
};

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export default function ChurchAdminPage() {
  const [client, setClient] = useState<SupabaseClient | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [members, setMembers] = useState<Member[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [section, setSection] = useState<"overview" | "members" | "attendance">("overview");
  const [title, setTitle] = useState("Sunday Worship Service");
  const [ministry, setMinistry] = useState("Sunday Service");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [children, setChildren] = useState("0");
  const [visitors, setVisitors] = useState("0");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const configured = Boolean(supabaseUrl && supabaseKey);
  const totalMembers = useMemo(() => members.length, [members]);

  useEffect(() => {
    if (!configured) return;
    const supabase = createClient(supabaseUrl!, supabaseKey!);
    setClient(supabase);
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        setUserEmail(data.user.email ?? "");
        void loadDashboard(supabase, data.user.id);
      }
    });
  }, [configured]);

  async function loadDashboard(supabase: SupabaseClient, userId: string) {
    setBusy(true);
    setMessage("");
    const { data: roles, error: roleError } = await supabase
      .from("user_roles").select("role").eq("user_id", userId);
    if (roleError) {
      setMessage("We could not verify your church staff role. Ask the project administrator to check user_roles access.");
      setBusy(false);
      return;
    }
    const allowed = (roles ?? []).some((item: { role: string }) =>
      ["pastor", "admin", "administrator"].includes(item.role.toLowerCase())
    );
    if (!allowed) {
      setMessage("Your account is signed in, but it does not have Pastor or Administrator access.");
      setBusy(false);
      return;
    }

    const [memberResult, sessionResult] = await Promise.all([
      supabase.from("member_records")
        .select("id, profile_id, membership_stage, joined_on, profile:profiles(display_name, phone, email)")
        .order("created_at", { ascending: false }),
      supabase.from("attendance_sessions")
        .select("id, title, ministry_name, session_type, session_date, children_count, visitor_count")
        .order("session_date", { ascending: false }).limit(20),
    ]);
    if (memberResult.error) setMessage("Membership records could not be loaded: " + memberResult.error.message);
    else setMembers((memberResult.data ?? []) as unknown as Member[]);
    if (sessionResult.error) setMessage((old) => old ? old + " | Attendance: " + sessionResult.error!.message : "Attendance records could not be loaded: " + sessionResult.error!.message);
    else setSessions((sessionResult.data ?? []) as Session[]);
    setBusy(false);
  }

  async function signIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!client) return;
    setBusy(true); setMessage("");
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) setMessage(error.message);
    else if (data.user) {
      setUserEmail(data.user.email ?? "");
      await loadDashboard(client, data.user.id);
    }
    setBusy(false);
  }

  async function signOut() {
    if (!client) return;
    await client.auth.signOut();
    setUserEmail(""); setMembers([]); setSessions([]);
    setMessage("You have signed out.");
  }

  async function addSession(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!client) return;
    setBusy(true); setMessage("");
    const { data: authData } = await client.auth.getUser();
    const { error } = await client.from("attendance_sessions").insert({
      title, ministry_name: ministry, session_type: "service", session_date: date,
      children_count: Number(children), visitor_count: Number(visitors),
      created_by: authData.user?.id ?? null,
    });
    if (error) setMessage("Could not save attendance session: " + error.message);
    else {
      setMessage("Attendance session created.");
      const userId = authData.user?.id;
      if (userId) await loadDashboard(client, userId);
    }
    setBusy(false);
  }

  return (
    <main className="admin-shell">
      <div className="admin-topbar">
        <a href="/" className="admin-brand"><span>✝</span><span>CENTRAL BAPTIST<small>CHURCH · OYARIFA, ACCRA</small></span></a>
        <a href="/">Back to church website ↗</a>
      </div>
      <section className="admin-heading">
        <p className="admin-eyebrow">CHURCH MANAGEMENT · STAGE 3</p>
        <h1>Church <em>Administration</em></h1>
        <p>Membership and attendance management for Central Baptist Church, Oyarifa.</p>
      </section>

      {!configured ? (
        <section className="admin-panel setup-panel">
          <h2>One-time connection needed</h2>
          <p>The portal interface is ready. To connect it to the church database, add these two public project settings to the GitHub Pages build environment:</p>
          <code>NEXT_PUBLIC_SUPABASE_URL</code>
          <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code>
          <p>Use the Supabase Project URL and Publishable key from the project’s Connect dialog. Never use a service-role or secret key in a website.</p>
        </section>
      ) : !userEmail ? (
        <form className="admin-panel login-panel" onSubmit={signIn}>
          <h2>Staff sign in</h2>
          <p>Sign in with your existing Central Baptist staff account.</p>
          <label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
          <button className="admin-button" disabled={busy}>{busy ? "Please wait…" : "Sign in securely"}</button>
        </form>
      ) : (
        <>
          <div className="admin-welcome"><span>Signed in as {userEmail}</span><button onClick={signOut} className="admin-logout">Sign out</button></div>
          <nav className="admin-tabs">
            <button className={section === "overview" ? "active" : ""} onClick={() => setSection("overview")}>Overview</button>
            <button className={section === "members" ? "active" : ""} onClick={() => setSection("members")}>Membership</button>
            <button className={section === "attendance" ? "active" : ""} onClick={() => setSection("attendance")}>Attendance</button>
          </nav>
          {section === "overview" && <div className="admin-stats">
            <article><span>MEMBERSHIP RECORDS</span><strong>{totalMembers}</strong><small>Records in the membership register</small></article>
            <article><span>RECENT ATTENDANCE SESSIONS</span><strong>{sessions.length}</strong><small>Latest 20 sessions</small></article>
            <article><span>CHILDREN RECORDED</span><strong>{sessions.reduce((sum, item) => sum + item.children_count, 0)}</strong><small>Across the sessions shown</small></article>
          </div>}
          {section === "members" && <section className="admin-panel">
            <h2>Membership register</h2><p>Member contact details are shown only to authorized church staff.</p>
            <div className="admin-table-wrap"><table><thead><tr><th>Name</th><th>Phone</th><th>Email</th><th>Membership status</th></tr></thead>
              <tbody>{members.map((member) => <tr key={member.id}><td>{member.profile?.display_name || "Name not provided"}</td><td>{member.profile?.phone || "—"}</td><td>{member.profile?.email || "—"}</td><td><span className="status-pill">{member.membership_stage.replaceAll("_", " ")}</span></td></tr>)}
              {members.length === 0 && <tr><td colSpan={4}>No membership records have been added yet.</td></tr>}</tbody></table></div>
          </section>}
          {section === "attendance" && <div className="admin-columns">
            <form className="admin-panel" onSubmit={addSession}>
              <h2>Create attendance session</h2>
              <label>Session title<input value={title} onChange={(e) => setTitle(e.target.value)} required /></label>
              <label>Ministry / department<input value={ministry} onChange={(e) => setMinistry(e.target.value)} required /></label>
              <label>Date<input type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></label>
              <label>Children attending<input type="number" min="0" value={children} onChange={(e) => setChildren(e.target.value)} /></label>
              <label>Visitors attending<input type="number" min="0" value={visitors} onChange={(e) => setVisitors(e.target.value)} /></label>
              <button className="admin-button" disabled={busy}>{busy ? "Saving…" : "Save attendance session"}</button>
            </form>
            <section className="admin-panel"><h2>Recent sessions</h2><div className="session-list">
              {sessions.map((item) => <article key={item.id}><div><b>{item.title}</b><small>{item.ministry_name} · {item.session_date}</small></div><span>{item.children_count} children<br />{item.visitor_count} visitors</span></article>)}
              {sessions.length === 0 && <p>No attendance sessions have been recorded yet.</p>}
            </div></section>
          </div>}
        </>
      )}
      {message && <p className="admin-message" role="status">{message}</p>}
      {busy && <p className="admin-loading">Loading secure church records…</p>}
      <footer className="admin-footer">Central Baptist Church, Oyarifa · Internal administration portal</footer>
    </main>
  );
}
