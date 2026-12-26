import { useState } from 'react';
import {
  Inbox,
  Clock3,
  Save,
  CheckCircle2,
  History,
  MailOpen,
  MessagesSquare,
  Timer,
  CheckCheck,
} from 'lucide-react';
import { Button } from './Button';
export const brand = 'Deskly',
  Logo = Inbox;
const statuses = ['Open', 'In progress', 'Waiting', 'Resolved', 'Closed'],
  priorities = ['Low', 'Medium', 'High', 'Urgent'];
const initial = ['Can’t sign in', 'Invoice correction', 'Export missing a column'].map(
  (subject, i) => ({ subject, id: 1046 - i, s: i, p: 1, log: [] })
);
export default function App() {
  const [tickets, set] = useState(initial),
    [id, choose] = useState(1046);
  const t = tickets.find((r) => r.id === id),
    active = tickets.filter((r) => r.s < 3).length;
  const icons = [MailOpen, Timer, Clock3, CheckCircle2, CheckCheck];
  function modify(s, p) {
    if (t.s === s && t.p === p) return;
    set(
      tickets.map((r) =>
        r.id === id
          ? {
              ...r,
              s,
              p,
              log: [
                statuses[r.s] +
                  ' → ' +
                  statuses[s] +
                  ' · ' +
                  priorities[r.p] +
                  ' → ' +
                  priorities[p],
                ...r.log,
              ].slice(0, 5),
            }
          : r
      )
    );
  }
  return (
    <>
      <div className="hero-title between">
        <div>
          <h1>Team inbox</h1>
          <p>Update ticket priorities and review recent changes.</p>
        </div>
        <div className="flex">
          <span className="tag">{active} active</span>
          <span className="state s3">{tickets.length - active} resolved or closed</span>
        </div>
      </div>
      <div className="desk">
        <aside>
          <div className="between" style={{ padding: '2px 20px 20px' }}>
            <h3 className="flex">
              <MessagesSquare size={19} />
              All tickets
            </h3>
            <small>{tickets.length}</small>
          </div>
          <div className="queue">
            {tickets.map((r) => {
              const Icon = icons[r.s];
              return (
                <button
                  type="button"
                  key={r.id}
                  className="ticket"
                  aria-pressed={id === r.id}
                  onClick={() => choose(r.id)}
                >
                  <div className="between">
                    <small>#{r.id}</small>
                    <small>{priorities[r.p]} priority</small>
                  </div>
                  <b>{r.subject}</b>
                  <span className={'state s' + r.s}>
                    <Icon size={13} />
                    {statuses[r.s]}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>
        <section key={id} className="stack enter">
          <div className="between">
            <span className="eyebrow">Ticket #{id}</span>
            <span className={'state s' + t.s}>{statuses[t.s]}</span>
          </div>
          <h2>{t.subject}</h2>
          <form
            className="properties"
            onSubmit={(e) => {
              e.preventDefault();
              modify(+e.target.elements.status.value, +e.target.elements.priority.value);
            }}
          >
            <label>
              Status
              <select id="status" name="status" className="field" defaultValue={t.s}>
                {statuses.map((s, i) => (
                  <option value={i} key={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Priority
              <select id="priority" name="priority" className="field" defaultValue={t.p}>
                {priorities.map((s, i) => (
                  <option value={i} key={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <Button id="save">
              <Save size={16} />
              Save changes
            </Button>
          </form>
          <div className="line" />
          <h3 className="flex">
            <History size={18} />
            Activity
          </h3>
          <div id="results" aria-live="polite">
            {t.log.map((s, i) => (
              <p key={i} className="flex">
                <CheckCircle2 size={16} />
                {s}
              </p>
            ))}
            {!t.log.length && (
              <div className="message">
                <Clock3 size={24} />
                No changes yet<small>Saved updates will appear here.</small>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
