import { useEffect, useMemo, useState } from 'react';
import { api } from './api';
import { BookOpen, Check, CheckCircle2, Circle, ClipboardList, FileText, LayoutDashboard, LogOut, Plus, Search, Sparkles, Trash2, X, CalendarDays, Flag, Menu } from 'lucide-react';

const dateLabel = (value) => value ? new Date(value).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : 'No due date';
const blankTask = { title: '', description: '', priority: 'Medium', dueDate: '' };
const blankNote = { title: '', content: '', color: 'lavender' };

function App() {
  const [token, setToken] = useState(localStorage.getItem('sn_token') || '');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('sn_user') || 'null'));
  const [page, setPage] = useState('overview');
  const [tasks, setTasks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [modal, setModal] = useState(null);
  const [taskForm, setTaskForm] = useState(blankTask);
  const [noteForm, setNoteForm] = useState(blankNote);
  const [editing, setEditing] = useState(null);
  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const notify = (message) => { setToast(message); setTimeout(() => setToast(''), 2600); };
  const load = async () => {
    if (!token) return;
    try {
      const [t, n] = await Promise.all([api('/tasks', { token }), api('/notes', { token })]);
      setTasks(t.tasks); setNotes(n.notes);
    } catch (e) { setError(e.message); }
  };
  useEffect(() => { load(); }, [token]);
  useEffect(() => {
    if (toast) { const id = setTimeout(() => setToast(''), 2600); return () => clearTimeout(id); }
  }, [toast]);

  const logout = () => {
    localStorage.removeItem('sn_token'); localStorage.removeItem('sn_user');
    setToken(''); setUser(null); setTasks([]); setNotes([]);
  };
  const authenticate = async (event) => {
    event.preventDefault(); setBusy(true); setError('');
    try {
      const data = await api(`/auth/${authMode === 'login' ? 'login' : 'register'}`, { method: 'POST', body: JSON.stringify(authForm) });
      localStorage.setItem('sn_token', data.token); localStorage.setItem('sn_user', JSON.stringify(data.user));
      setToken(data.token); setUser(data.user);
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  };
  const saveTask = async (event) => {
    event.preventDefault(); setBusy(true); setError('');
    try {
      const payload = { ...taskForm, dueDate: taskForm.dueDate || null };
      if (editing) await api(`/tasks/${editing}`, { token, method: 'PUT', body: JSON.stringify(payload) });
      else await api('/tasks', { token, method: 'POST', body: JSON.stringify(payload) });
      setModal(null); setEditing(null); setTaskForm(blankTask); await load(); notify(editing ? 'Task updated' : 'Task added');
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  };
  const saveNote = async (event) => {
    event.preventDefault(); setBusy(true); setError('');
    try {
      if (editing) await api(`/notes/${editing}`, { token, method: 'PUT', body: JSON.stringify(noteForm) });
      else await api('/notes', { token, method: 'POST', body: JSON.stringify(noteForm) });
      setModal(null); setEditing(null); setNoteForm(blankNote); await load(); notify(editing ? 'Note updated' : 'Note saved');
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  };
  const toggleTask = async (id) => { await api(`/tasks/${id}/toggle`, { token, method: 'PATCH' }); await load(); };
  const deleteItem = async (kind, id) => {
    if (!window.confirm(`Delete this ${kind}?`)) return;
    await api(`/${kind}s/${id}`, { token, method: 'DELETE' }); await load(); notify(`${kind === 'task' ? 'Task' : 'Note'} deleted`);
  };
  const openTask = (task = null) => {
    setEditing(task?._id || null);
    setTaskForm(task ? { title: task.title, description: task.description || '', priority: task.priority, dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '' } : blankTask);
    setError(''); setModal('task');
  };
  const openNote = (note = null) => {
    setEditing(note?._id || null);
    setNoteForm(note ? { title: note.title, content: note.content || '', color: note.color } : blankNote);
    setError(''); setModal('note');
  };

  const completed = tasks.filter(t => t.completed).length;
  const active = tasks.filter(t => !t.completed).length;
  const filteredTasks = useMemo(() => tasks.filter(t => {
    const matches = `${t.title} ${t.description}`.toLowerCase().includes(query.toLowerCase());
    return matches && (filter === 'all' || (filter === 'active' && !t.completed) || (filter === 'completed' && t.completed));
  }), [tasks, query, filter]);
  const filteredNotes = notes.filter(n => `${n.title} ${n.content}`.toLowerCase().includes(query.toLowerCase()));

  if (!token) return <div className="auth-page"><div className="auth-art"><div className="brand"><span className="brand-icon"><BookOpen size={22}/></span> StudyNest</div><div className="art-copy"><span className="eyebrow">YOUR SPACE TO GROW</span><h1>Make room for<br/><em>great things.</em></h1><p>A calmer way to keep up with classes, deadlines and all the little ideas in between.</p><div className="art-card"><Sparkles size={18}/><span>One small step today adds up to something big.</span></div></div><div className="art-foot">STAY CURIOUS. STAY CONSISTENT.</div></div><form className="auth-panel" onSubmit={authenticate}><div className="auth-mobile brand"><span className="brand-icon"><BookOpen size={22}/></span> StudyNest</div><span className="eyebrow">{authMode === 'login' ? 'WELCOME BACK' : 'A FRESH START'}</span><h2>{authMode === 'login' ? 'Good to see you.' : 'Create your space.'}</h2><p className="muted">{authMode === 'login' ? 'Sign in to pick up where you left off.' : 'Your organised semester starts here.'}</p>{authMode === 'register' && <label>Your name<input required minLength="2" value={authForm.name} onChange={e=>setAuthForm({...authForm,name:e.target.value})} placeholder="Alex Morgan"/></label>}<label>Email address<input type="email" required value={authForm.email} onChange={e=>setAuthForm({...authForm,email:e.target.value})} placeholder="you@example.com"/></label><label>Password<input type="password" minLength="8" required value={authForm.password} onChange={e=>setAuthForm({...authForm,password:e.target.value})} placeholder="At least 8 characters"/></label>{error && <div className="error">{error}</div>}<button className="primary full" disabled={busy}>{busy ? 'Please wait…' : authMode === 'login' ? 'Sign in' : 'Create account'} <span>→</span></button><p className="switch-auth">{authMode === 'login' ? 'New to StudyNest?' : 'Already have an account?'} <button type="button" onClick={()=>{setAuthMode(authMode==='login'?'register':'login');setError('')}}>{authMode==='login'?'Create an account':'Sign in'}</button></p><div className="secure-note">Your study space is private and just for you.</div></form></div>;

  return <div className="app-shell"><aside className="sidebar"><div className="brand"><span className="brand-icon"><BookOpen size={22}/></span> StudyNest</div><div className="side-label">WORKSPACE</div><nav><button className={page==='overview'?'active':''} onClick={()=>setPage('overview')}><LayoutDashboard size={18}/> Overview</button><button className={page==='tasks'?'active':''} onClick={()=>setPage('tasks')}><ClipboardList size={18}/> My tasks <span className="nav-count">{active}</span></button><button className={page==='notes'?'active':''} onClick={()=>setPage('notes')}><FileText size={18}/> Study notes <span className="nav-count">{notes.length}</span></button></nav><div className="sidebar-bottom"><div className="tip-card"><Sparkles size={17}/><b>A little reminder</b><p>Progress, not perfection. You're doing better than you think.</p></div><div className="profile"><div className="avatar">{user?.name?.[0]?.toUpperCase() || 'S'}</div><div className="profile-info"><b>{user?.name || 'Student'}</b><small>{user?.email}</small></div><button className="icon-btn" title="Sign out" onClick={logout}><LogOut size={17}/></button></div></div></aside><main className="main"><header className="topbar"><div><span className="eyebrow">STUDENT WORKSPACE</span><div className="date-line">{new Date().toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long'})}</div></div><div className="top-actions"><div className="searchbox"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search your workspace…"/></div><button className="primary" onClick={()=>page==='notes'?openNote():openTask()}><Plus size={17}/> Add {page==='notes'?'note':'task'}</button></div></header>
  <section className="welcome"><div><span className="eyebrow">YOUR PERSONAL SPACE</span><h1>{page==='overview'?'A fresh page, ':page==='tasks'?'Your tasks, ':'Your ideas, '}<em>{page==='overview'?'a clear mind.':page==='tasks'?'under control.':'all in one place.'}</em></h1><p>{page==='overview'?`Hey ${user?.name?.split(' ')[0] || 'there'}, let's make today count. Here's your progress at a glance.`:page==='tasks'?'Break big goals into small, doable steps.':'Keep your class notes and bright ideas close.'}</p></div><div className="welcome-mark"><BookOpen size={42}/><span>LEARN · PLAN · GROW</span></div></section>
  {page==='overview' && <><section className="stats"><div className="stat-card"><div className="stat-icon purple"><ClipboardList size={19}/></div><span>ALL TASKS</span><strong>{tasks.length}</strong><small>Things on your plate</small></div><div className="stat-card"><div className="stat-icon green"><CheckCircle2 size={19}/></div><span>COMPLETED</span><strong>{completed}</strong><small>Look at you go!</small></div><div className="stat-card"><div className="stat-icon orange"><Circle size={19}/></div><span>IN PROGRESS</span><strong>{active}</strong><small>One step at a time</small></div><div className="stat-card"><div className="stat-icon blue"><FileText size={19}/></div><span>STUDY NOTES</span><strong>{notes.length}</strong><small>Ideas worth keeping</small></div></section><section className="content-grid"><div className="panel"><div className="panel-head"><div><span className="eyebrow">STAY ON TRACK</span><h3>Upcoming tasks</h3></div><button className="text-btn" onClick={()=>setPage('tasks')}>View all →</button></div>{tasks.filter(t=>!t.completed).slice(0,5).map(t=><TaskRow key={t._id} task={t} toggle={toggleTask} edit={openTask} remove={deleteItem}/>)}{active===0&&<Empty title="All caught up!" text="Add a task when something new comes up."/>}</div><div className="panel notes-panel"><div className="panel-head"><div><span className="eyebrow">YOUR THOUGHTS</span><h3>Recent notes</h3></div><button className="text-btn" onClick={()=>setPage('notes')}>View all →</button></div>{notes.slice(0,3).map(n=><button className="note-mini" key={n._id} onClick={()=>openNote(n)}><span className={`note-dot ${n.color}`}></span><span><b>{n.title}</b><small>{dateLabel(n.updatedAt)}</small></span></button>)}{notes.length===0&&<Empty title="A blank page" text="Save a useful idea or class note."/>}</div></section></>}
  {page==='tasks' && <section className="panel full-panel"><div className="panel-head"><div><span className="eyebrow">YOUR TO-DO LIST</span><h3>Tasks & deadlines</h3></div><button className="primary" onClick={()=>openTask()}><Plus size={16}/> New task</button></div><div className="filters">{['all','active','completed'].map(f=><button className={filter===f?'selected':''} onClick={()=>setFilter(f)} key={f}>{f[0].toUpperCase()+f.slice(1)}</button>)}</div>{filteredTasks.map(t=><TaskRow key={t._id} task={t} toggle={toggleTask} edit={openTask} remove={deleteItem}/>)}{filteredTasks.length===0&&<Empty title="Nothing here just yet" text="Try another filter or add a new task."/>}</section>}
  {page==='notes' && <section className="notes-section"><div className="notes-heading"><div><span className="eyebrow">THE IDEA CORNER</span><h3>Your study notes</h3></div><span className="muted">{filteredNotes.length} saved</span></div><div className="notes-grid">{filteredNotes.map(n=><article className={`note-card ${n.color}`} key={n._id}><div className="note-card-top"><span>{dateLabel(n.updatedAt)}</span><div><button className="icon-btn" onClick={()=>openNote(n)} title="Edit"><FileText size={16}/></button><button className="icon-btn" onClick={()=>deleteItem('note',n._id)} title="Delete"><Trash2 size={16}/></button></div></div><h4>{n.title}</h4><p>{n.content || 'No extra details yet.'}</p><button className="note-edit" onClick={()=>openNote(n)}>Open note →</button></article>)}<button className="add-note" onClick={()=>openNote()}><span><Plus size={23}/></span><b>Create a new note</b><small>Capture a thought before it slips away.</small></button></div>{filteredNotes.length===0&&<Empty title="Your notebook is waiting" text="Create your first note to keep important ideas together."/>}</section>}
  <footer className="footer">Made for your next little breakthrough <span>✳</span></footer></main>
  {modal && <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&setModal(null)}><form className="modal" onSubmit={modal==='task'?saveTask:saveNote}><div className="modal-head"><div><span className="eyebrow">{editing?'MAKE IT BETTER':'ADD TO YOUR SPACE'}</span><h3>{modal==='task'?(editing?'Edit task':'Create a task'):(editing?'Edit note':'New study note')}</h3></div><button type="button" className="icon-btn" onClick={()=>setModal(null)}><X size={20}/></button></div><label>Title<input autoFocus required maxLength="120" value={modal==='task'?taskForm.title:noteForm.title} onChange={e=>modal==='task'?setTaskForm({...taskForm,title:e.target.value}):setNoteForm({...noteForm,title:e.target.value})} placeholder={modal==='task'?'e.g. Prepare for data structures viva':'e.g. Database normalisation'}/></label>{modal==='task'?<><label>Description<textarea rows="3" maxLength="1000" value={taskForm.description} onChange={e=>setTaskForm({...taskForm,description:e.target.value})} placeholder="Add a few details…"/></label><div className="form-row"><label>Priority<select value={taskForm.priority} onChange={e=>setTaskForm({...taskForm,priority:e.target.value})}><option>Low</option><option>Medium</option><option>High</option></select></label><label>Due date<input type="date" value={taskForm.dueDate} onChange={e=>setTaskForm({...taskForm,dueDate:e.target.value})}/></label></div></>:<><label>Your note<textarea rows="7" maxLength="10000" value={noteForm.content} onChange={e=>setNoteForm({...noteForm,content:e.target.value})} placeholder="Write down what you want to remember…"/></label><label>Card colour<select value={noteForm.color} onChange={e=>setNoteForm({...noteForm,color:e.target.value})}><option value="lavender">Lavender</option><option value="mint">Mint</option><option value="peach">Peach</option><option value="blue">Blue</option></select></label></>}{error&&<div className="error">{error}</div>}<div className="modal-actions"><button type="button" className="secondary" onClick={()=>setModal(null)}>Cancel</button><button className="primary" disabled={busy}>{busy?'Saving…':editing?'Save changes':modal==='task'?'Add task':'Save note'}</button></div></form></div>}{toast&&<div className="toast"><Check size={16}/>{toast}</div>}</div>;
}

function TaskRow({task,toggle,edit,remove}) {
  return <div className={`task-row ${task.completed?'is-done':''}`}><button className="check-btn" onClick={()=>toggle(task._id)}>{task.completed?<CheckCircle2 size={21}/>:<Circle size={21}/>}</button><div className="task-copy"><b>{task.title}</b>{task.description&&<small>{task.description}</small>}</div><span className={`priority ${task.priority.toLowerCase()}`}><Flag size={12}/>{task.priority}</span><span className="task-date"><CalendarDays size={14}/>{dateLabel(task.dueDate)}</span><div className="task-actions"><button className="icon-btn" onClick={()=>edit(task)} title="Edit"><FileText size={16}/></button><button className="icon-btn" onClick={()=>remove('task',task._id)} title="Delete"><Trash2 size={16}/></button></div></div>;
}
function Empty({title,text}) { return <div className="empty"><span><Sparkles size={21}/></span><b>{title}</b><p>{text}</p></div>; }
export default App;
