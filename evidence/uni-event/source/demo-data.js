// Stands in for Supabase, so the admin page runs without a server.
// Rules and messages follow 05_logic.sql. The other people here are made up.
const people = [["Sharman Rafiq", "admin"], ["Bilal Ahmed", "organizer"], ["Hina Tariq", "organizer"], ["Ali Raza", "student"], ["Fatima Noor", "student"], ["Hamza Khalid", "student"], ["Maryam Iqbal", "student"], ["Usama Javed", "student"], ["Zainab Malik", "student"]];
const users = people.map(([full_name, role], i) => ({ user_id: "u" + i, full_name, role, email: full_name.toLowerCase().replace(" ", ".") + "@example.com", roll_no: role === "student" ? "DEMO-0" + (i + 1) : null }));
export const me = users[0];
const societies = [["UMT Computing Society", "Tech talks, hackathons and coding workshops", 1], ["UMT Sports Society", "Sports galas and inter-department tournaments", 2], ["UMT Dramatics Club", "Theatre and cultural performances", 2], ["UMT Entrepreneurship Hub", "Startup talks and business competitions", 1], ["UMT Music Society", "Concerts and open-mic nights", null]].map(([name, description, o]) => ({ name, description, organizer: o === null ? null : "u" + o }));
const day = (d, h) => { const t = new Date(); t.setDate(t.getDate() + d); t.setHours(h, 0, 0, 0); return t.toISOString(); };
const events = [
  ["Career Seminar: Tech Jobs in Pakistan", 0, 3, 11, 2, [3, 4]], ["AI Bootcamp 2027", 0, 5, 10, 100, [3, 4, 5, 6, 7, 8]], ["Inter-Department Cricket Gala", 1, 7, 14, 60, [3, 5, 7]], ["Next.js and Supabase Crash Course", 0, 8, 14, 40, [4, 6, 8]],
  ["Startup Pitch Day", 3, 10, 11, 80, [5, 6]], ["Winter Futsal League", 1, 12, 16, 50, [], "cancelled"], ["Winter Drama Night", 2, 15, 18, 150, [4, 8]], ["UMT Code Sprint", 0, 20, 9, 120, [3, 5, 6, 7]]
].map(([title, s, d, h, max_seats, who, status = "upcoming"], i) => ({ event_id: i + 1, title, society: societies[s].name, start_time: day(d, h), max_seats, who: who.map((n) => "u" + n), status }));
const log = [];
const ago = (min) => new Date(Date.now() - min * 60000).toISOString();
const note = (action, who, details, at = new Date().toISOString()) => log.unshift({ created_at: at, action, done_by: who, details });
note("event_created", "Hina Tariq", "Winter Drama Night", ago(2900)); note("event_cancelled", "Hina Tariq", "Winter Futsal League", ago(1500)); note("registered", "Zainab Malik", "AI Bootcamp 2027", ago(190)); note("registered", "Hamza Khalid", "UMT Code Sprint", ago(48));
const nameOf = (id) => users.find((u) => u.user_id === id)?.full_name;

const actions = {
  admin_list_users: () => users.map((u) => ({ ...u, registrations: events.filter((e) => e.who.includes(u.user_id)).length })).sort((a, b) => a.role.localeCompare(b.role) || a.full_name.localeCompare(b.full_name)),
  admin_list_societies: () => societies.map((s) => ({ ...s, organizer: nameOf(s.organizer) || "Not assigned", event_count: events.filter((e) => e.society === s.name).length })).sort((a, b) => a.name.localeCompare(b.name)),
  admin_recent_activity: ({ p_limit }) => log.slice(0, p_limit),
  admin_set_user_role({ p_user_id, p_role }) {
    if (p_user_id === me.user_id && p_role !== "admin") return "You cannot remove your own admin role";
    users.find((u) => u.user_id === p_user_id).role = p_role;
    note("role_changed", me.full_name, p_role);
    return "Role updated to " + p_role;
  },
  admin_create_society({ p_name, p_description, p_organizer_id }) {
    const name = p_name.trim();
    if (!name) return "Society name is required";
    if (societies.some((s) => s.name.toLowerCase() === name.toLowerCase())) return "A society with this name already exists";
    societies.push({ name, description: p_description.trim(), organizer: p_organizer_id });
    note("society_created", me.full_name, name);
    return "Society added";
  },
  admin_cancel_event({ p_event_id }) {
    const e = events.find((x) => x.event_id === p_event_id);
    if (e.status !== "upcoming") return "Event not found or already closed";
    e.status = "cancelled"; note("event_cancelled", me.full_name, e.title);
    return "Event cancelled";
  }
};
export const supabase = {
  auth: { signOut: async () => {} },
  rpc: async (name, args = {}) => ({ data: actions[name](args), error: null }),
  from: () => ({ select: () => ({ order: async () => ({ data: events.map((e) => ({ ...e, society_name: e.society, registered_count: e.who.length })), error: null }) }) })
};
