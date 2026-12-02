import { useEffect, useState } from 'react';
import { api } from '../../api/client.js';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const [tab, setTab] = useState('enquiries');
  const [enquiries, setEnquiries] = useState([]);
  const [projects, setProjects] = useState([]);
  const [availability, setAvailability] = useState([]);
  const [projectForm, setProjectForm] = useState({
    title: '',
    slug: '',
    category: 'Weddings',
    year: 2026,
    venue: '',
    story: '',
    featured: false,
  });
  const navigate = useNavigate();
  useEffect(() => {
    load();
  }, []);
  async function load() {
    try {
      setEnquiries(await api.get('/admin/enquiries'));
      setProjects(await api.get('/projects'));
      const a = await api.get('/availability');
      setAvailability(a.bookedDates);
    } catch (e) {
      if (e.message.includes('Authentication')) navigate('/admin');
    }
  }
  async function status(id, newStatus) {
    await api.patch(`/admin/enquiries/${id}`, { status: newStatus });
    load();
  }
  async function saveProject(e) {
    e.preventDefault();
    await api.post('/projects', projectForm);
    setProjectForm({
      title: '',
      slug: '',
      category: 'Weddings',
      year: 2026,
      venue: '',
      story: '',
      featured: false,
    });
    load();
  }
  async function deleteProject(id) {
    await api.del(`/admin/projects/${id}`);
    load();
  }
  async function toggleDate(iso) {
    const next = availability.includes(iso)
      ? availability.filter((d) => d !== iso)
      : [...availability, iso];
    await api.put('/availability', { bookedDates: next });
    setAvailability(next);
  }
  return (
    <main className="admin-wrap">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Admin dashboard</h1>
        <button
          className="chip"
          onClick={() => {
            localStorage.removeItem('nuru-admin-token');
            navigate('/admin');
          }}
        >
          Logout
        </button>
      </div>
      <div className="tabs" role="tablist">
        {['enquiries', 'projects', 'availability'].map((t) => (
          <button
            role="tab"
            aria-selected={tab === t}
            className={tab === t ? 'active' : ''}
            key={t}
            onClick={() => setTab(t)}
          >
            {t[0].toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>
      {tab === 'enquiries' && (
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.map((e) => (
                <tr key={e.id}>
                  <td>{e.id}</td>
                  <td>{e.name}</td>
                  <td>{e.preferredDate || '—'}</td>
                  <td>
                    <select value={e.status} onChange={(x) => status(e.id, x.target.value)}>
                      {['new', 'contacted', 'deposit_confirmed', 'booked', 'declined'].map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button className="chip" onClick={() => status(e.id, 'deposit_confirmed')}>
                      Confirm deposit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {tab === 'projects' && (
        <>
          <form className="admin-form" onSubmit={saveProject}>
            <input
              required
              placeholder="Title"
              value={projectForm.title}
              onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
            />
            <select
              value={projectForm.category}
              onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
            >
              <option>Weddings</option>
              <option>Corporate</option>
              <option>Events</option>
            </select>
            <input
              placeholder="Venue"
              value={projectForm.venue}
              onChange={(e) => setProjectForm({ ...projectForm, venue: e.target.value })}
            />
            <input
              placeholder="Year"
              type="number"
              value={projectForm.year}
              onChange={(e) => setProjectForm({ ...projectForm, year: +e.target.value })}
            />
            <input
              className="field full"
              placeholder="Short story"
              value={projectForm.story}
              onChange={(e) => setProjectForm({ ...projectForm, story: e.target.value })}
            />
            <label>
              <input
                type="checkbox"
                checked={projectForm.featured}
                onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
              />{' '}
              Featured
            </label>
            <button className="btn btn-primary">Add project</button>
          </form>
          <div style={{ marginTop: 24 }}>
            {projects.map((p) => (
              <div
                key={p.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid var(--line)',
                  padding: '12px',
                }}
              >
                <strong>{p.title}</strong>
                <button className="chip" onClick={() => deleteProject(p.id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        </>
      )}
      {tab === 'availability' && (
        <div>
          <p>Click booked dates to open them.</p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7,minmax(44px,1fr))',
              gap: 6,
              maxWidth: 500,
            }}
          >
            {availability.sort().map((d) => (
              <button key={d} className="chip active" onClick={() => toggleDate(d)}>
                {d}
              </button>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
