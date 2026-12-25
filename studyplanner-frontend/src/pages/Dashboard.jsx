import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

function Dashboard() {
  const [subjects, setSubjects] = useState([]);
  const [name, setName] = useState('');
  const [tab, setTab] = useState('dashboard');
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [taskForm, setTaskForm] = useState({ title: '', subject: '', deadline: '', priority: 'Medium' });
  const [logs, setLogs] = useState([]);
  const [logForm, setLogForm] = useState({ subject: '', hours: '', notes: '' });
  const [timerSubject, setTimerSubject] = useState('');
  const [search, setSearch] = useState('');
  const [user, setUser] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();

  const fetchSubjects = async () => {
    try {
      const res = await api.get('subjects/');
      setSubjects(res.data);
    } catch { navigate('/login'); }
  };

  const fetchTasks = async () => {
    const res = await api.get('tasks/');
    setTasks(res.data);
  };

  const fetchLogs = async () => {
    const res = await api.get('logs/');
    setLogs(res.data);
  };

  const fetchProfile = async () => {
    const res = await api.get('profile/');
    setUser(res.data);
  };

  useEffect(() => { fetchSubjects(); fetchTasks(); fetchLogs(); fetchProfile(); }, []);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (seconds !== 0 || !running) return;
    setRunning(false);
    if (timerSubject) {
      api.post('logs/', { subject: timerSubject, hours: 0.42, notes: 'Focus session' })
        .then(fetchLogs);
      alert('Focus session complete! Log added 🎉');
    } else {
      alert('Focus session complete! 🎉');
    }
    setSeconds(25 * 60);
  }, [seconds]);

  const time = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  const doneCount = tasks.filter((t) => t.is_completed).length;
  const totalHours = logs.reduce((sum, l) => sum + Number(l.hours), 0);
  const subjectHours = subjects.map((s) => ({
    name: s.name,
    hours: logs.filter((l) => l.subject === s.id)
      .reduce((sum, l) => sum + Number(l.hours), 0),
  }));
  const maxHours = Math.max(...subjectHours.map((s) => s.hours), 1);
  const filteredSubjects = subjects.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()));
  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase()));

  const addSubject = async (e) => {
    e.preventDefault();
    await api.post('subjects/', { name });
    setName(''); fetchSubjects();
  };

  const deleteSubject = async (id) => {
    await api.delete(`subjects/${id}/`); fetchSubjects(); fetchTasks(); fetchLogs();
  };

  const addTask = async (e) => {
    e.preventDefault();
    await api.post('tasks/', taskForm);
    setTaskForm({ title: '', subject: '', deadline: '', priority: 'Medium' });
    fetchTasks();
  };

  const toggleTask = async (task) => {
    await api.patch(`tasks/${task.id}/`, { is_completed: !task.is_completed });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await api.delete(`tasks/${id}/`); fetchTasks();
  };

  const addLog = async (e) => {
    e.preventDefault();
    await api.post('logs/', logForm);
    setLogForm({ subject: '', hours: '', notes: '' });
    fetchLogs();
  };

  const deleteLog = async (id) => {
    await api.delete(`logs/${id}/`); fetchLogs();
  };

  const logout = () => { localStorage.clear(); navigate('/login'); };

  const subjectList = (
    <ul className="subject-list">
      {filteredSubjects.map((s, i) => (
        <li key={s.id}>
          <span className={`dot c${i % 4}`}></span> {s.name}
          <button onClick={() => deleteSubject(s.id)}>✕</button>
        </li>
      ))}
      {filteredSubjects.length === 0 && <p className="muted">No subjects found.</p>}
    </ul>
  );

  const addForm = (
    <form onSubmit={addSubject} className="add-form">
      <input placeholder="Add subject (eg: Maths)" value={name}
        onChange={(e) => setName(e.target.value)} required />
      <button type="submit">Add</button>
    </form>
  );

  const timerCard = (
    <div className="card timer">
      <h3>Focus Timer</h3>
      <select value={timerSubject} style={{ width: '100%', marginBottom: 12 }}
        onChange={(e) => setTimerSubject(e.target.value)}>
        <option value="">Select subject</option>
        {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
      <div className="timer-ring">{time}</div>
      <button className="start" onClick={() => setRunning(!running)}>
        {running ? '⏸ Pause' : '▶ Start Focus'}
      </button>
      <button className="logout" style={{ width: '100%', marginTop: 10 }}
        onClick={() => { setRunning(false); setSeconds(25 * 60); }}>Reset</button>
    </div>
  );

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>📚 StudyFlow</h2>
        <a className={tab === 'dashboard' ? 'active' : ''} onClick={() => setTab('dashboard')}>🏠 Dashboard</a>
        <a className={tab === 'subjects' ? 'active' : ''} onClick={() => setTab('subjects')}>📖 My Subjects</a>
        <a className={tab === 'tasks' ? 'active' : ''} onClick={() => setTab('tasks')}>✅ Tasks</a>
        <a className={tab === 'timer' ? 'active' : ''} onClick={() => setTab('timer')}>⏱️ Focus Timer</a>
        <a className={tab === 'progress' ? 'active' : ''} onClick={() => setTab('progress')}>📊 Progress</a>
        <button className="logout" onClick={logout}>Logout</button>
      </aside>

      <main className="main">
        <div className="topbar">
          <input placeholder="Search subjects / tasks..." value={search}
            onChange={(e) => setSearch(e.target.value)} />
          <span>🔔</span>
          <div style={{ position: 'relative' }}>
            <div className="avatar" style={{ cursor: 'pointer' }}
              onClick={() => setShowProfile(!showProfile)}>
              {user?.username?.[0]?.toUpperCase() || 'S'}
            </div>
            {showProfile && user && (
              <div style={{ position: 'absolute', right: 0, top: 50, background: '#1e293b',
                padding: 16, borderRadius: 12, minWidth: 220, zIndex: 10,
                boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}>
                <h4 style={{ margin: '0 0 6px' }}>{user.username}</h4>
                <p className="muted" style={{ margin: 0 }}>{user.email}</p>
              </div>
            )}
          </div>
        </div>

        {tab === 'dashboard' && (
          <>
            <section className="hero">
              <div>
                <h1>Let's crush today's<br/>goals! 🔥</h1>
                <p>{subjects.length} subjects, {tasks.length - doneCount} tasks pending.</p>
              </div>
              <div className="ring">
                <span>{tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0}%</span>
                <small>Tasks Done</small>
              </div>
            </section>
            <section className="stats">
              <div className="card"><small>⏰ Study Time</small><h3>{totalHours.toFixed(2)}h</h3></div>
              <div className="card"><small>✅ Tasks Done</small><h3>{doneCount}/{tasks.length}</h3></div>
              <div className="card"><small>📝 Study Sessions</small><h3>{logs.length}</h3></div>
            </section>
            <section className="grid">
              <div className="card"><h3>Today's Plan</h3>{addForm}{subjectList}</div>
              {timerCard}
            </section>
            <section className="banner">
              <h3>Consistency beats intensity</h3>
              <p>Small progress every day adds up.</p>
            </section>
          </>
        )}

        {tab === 'subjects' && (
          <div className="card"><h3>My Subjects ({subjects.length})</h3>{addForm}{subjectList}</div>
        )}

        {tab === 'tasks' && (
          <div className="card">
            <h3>Tasks ({doneCount}/{tasks.length} done)</h3>
            <form onSubmit={addTask} className="add-form" style={{ flexWrap: 'wrap' }}>
              <input placeholder="Task title (eg: Chapter 1 revision)" required
                value={taskForm.title}
                onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })} />
              <select required value={taskForm.subject}
                onChange={(e) => setTaskForm({ ...taskForm, subject: e.target.value })}>
                <option value="">Select subject</option>
                {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
              <input type="date" required value={taskForm.deadline}
                onChange={(e) => setTaskForm({ ...taskForm, deadline: e.target.value })} />
              <select value={taskForm.priority}
                onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}>
                <option>Low</option><option>Medium</option><option>High</option>
              </select>
              <button type="submit">Add Task</button>
            </form>
            <ul className="subject-list">
              {filteredTasks.map((t) => (
                <li key={t.id}>
                  <input type="checkbox" checked={t.is_completed} onChange={() => toggleTask(t)} />
                  <span style={{ textDecoration: t.is_completed ? 'line-through' : 'none' }}>
                    {t.title} <small className="muted">({t.subject_name} • {t.deadline} • {t.priority})</small>
                  </span>
                  <button onClick={() => deleteTask(t.id)}>✕</button>
                </li>
              ))}
              {filteredTasks.length === 0 && <p className="muted">No tasks found.</p>}
            </ul>
          </div>
        )}

        {tab === 'timer' && timerCard}

        {tab === 'progress' && (
          <>
            <section className="stats">
              <div className="card"><small>📖 Total Subjects</small><h3>{subjects.length}</h3></div>
              <div className="card"><small>⏰ Total Hours</small><h3>{totalHours.toFixed(2)}h</h3></div>
              <div className="card"><small>📊 Completion</small><h3>{tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0}%</h3></div>
            </section>
            <div className="card" style={{ marginBottom: 16 }}>
              <h3>Hours by Subject</h3>
              {subjectHours.map((s) => (
                <div key={s.name} style={{ margin: '12px 0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>{s.name}</span><span>{s.hours.toFixed(2)}h</span>
                  </div>
                  <div style={{ height: 12, background: '#1e293b', borderRadius: 6 }}>
                    <div style={{ height: '100%', borderRadius: 6, background: '#6366f1',
                      width: `${(s.hours / maxHours) * 100}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="card" style={{ marginBottom: 16 }}>
              <h3>Log Study Time</h3>
              <form onSubmit={addLog} className="add-form" style={{ flexWrap: 'wrap' }}>
                <select required value={logForm.subject}
                  onChange={(e) => setLogForm({ ...logForm, subject: e.target.value })}>
                  <option value="">Select subject</option>
                  {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
                <input type="number" step="0.5" min="0.5" placeholder="Hours (eg: 2)" required
                  value={logForm.hours}
                  onChange={(e) => setLogForm({ ...logForm, hours: e.target.value })} />
                <input placeholder="Notes (optional)" value={logForm.notes}
                  onChange={(e) => setLogForm({ ...logForm, notes: e.target.value })} />
                <button type="submit">Add Log</button>
              </form>
              <ul className="subject-list">
                {logs.map((l) => (
                  <li key={l.id}>
                    {l.subject_name} • {l.hours}h <small className="muted">{l.date} {l.notes}</small>
                    <button onClick={() => deleteLog(l.id)}>✕</button>
                  </li>
                ))}
                {logs.length === 0 && <p className="muted">No study logs yet.</p>}
              </ul>
            </div>
            <div className="card"><h3>Subjects</h3><br/>{subjectList}</div>
          </>
        )}
      </main>
    </div>
  );
}
export default Dashboard;