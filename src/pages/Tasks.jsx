import { useEffect, useState } from "react";
import API from "../api";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Low");
  const [status, setStatus] = useState("Pending");
  const [editingId, setEditingId] = useState(null);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await API.put(`/tasks/${editingId}`, {
          title,
          description,
          dueDate: dueDate || undefined,
          priority,
          status,
        });
      } else {
        await API.post("/tasks", {
          title,
          description,
          dueDate: dueDate || undefined,
          priority,
          status,
        });
      }
      // refresh and clear form
      await fetchTasks();
      setTitle("");
      setDescription("");
      setDueDate("");
      setPriority("Low");
      setStatus("Pending");
      setEditingId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTask = async (id) => {
    if (!confirm('Delete this task?')) return;
    try {
      await API.delete(`/tasks/${id}`);
      await fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const editTask = (task) => {
    setEditingId(task._id);
    setTitle(task.title || "");
    setDescription(task.description || "");
    setDueDate(task.dueDate ? task.dueDate.split('T')[0] : "");
    setPriority(task.priority || "Low");
    setStatus(task.status || "Pending");
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setDueDate("");
    setPriority("Low");
    setStatus("Pending");
  };

  const logout = async () => {
    try {
      await API.post("/auth/logout");
    } catch (err) {
      console.error(err);
    } finally {
      window.location = "/";
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const styles = {
    container: { padding: 20, maxWidth: 920, margin: "24px auto", fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto" },
    header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 },
    title: { margin: 0, fontSize: 20 },
    card: { background: "linear-gradient(180deg,#071025, #081428)", padding: 18, borderRadius: 12, boxShadow: "0 8px 30px rgba(2,6,23,0.6)", color: "#e6eef8" },
    formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 },
    fullRow: { gridColumn: "1 / -1" },
    label: { display: "flex", flexDirection: "column", fontSize: 13, color: "#759ac0" },
    input: { marginTop: 8, padding: "10px 12px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)", color: "#fff" },
    textarea: { minHeight: 80, marginTop: 8, padding: 10, borderRadius: 8, border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)", color: "#fff" },
    btnPrimary: { padding: "10px 14px", borderRadius: 10, border: "none", background: "linear-gradient(90deg,#06b6d4,#4f46e5)", color: "#f0e2e2", cursor: "pointer" },
    btnOutline: { padding: "8px 12px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.08)", background: "transparent", color: "#9fd7ff", cursor: "pointer" },
    tasksList: { marginTop: 18, display: "grid", gap: 12 },
    taskCard: { padding: 12, borderRadius: 10, background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))", border: "1px solid rgba(255,255,255,0.03)", color: "#e6eef8" },
    meta: { fontSize: 12, color: "#93aac9", marginTop: 6 }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Tasks</h2>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={logout} style={styles.btnOutline}>Logout</button>
        </div>
      </div>

      <div style={styles.card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 14, color: "#9fd7ff" }}>Create a new task</div>
            <div style={{ fontSize: 12, color: "#7eaed6", marginTop: 4 }}>Add details and submit to save</div>
          </div>
          <div style={{ opacity: 0.9, fontSize: 12 }}>You can edit or delete tasks later</div>
        </div>

        <form onSubmit={addTask} style={{ marginTop: 14 }}>
          <div style={styles.formGrid}>
            <label style={styles.label}>
              Title
              <input style={styles.input} value={title} onChange={e => setTitle(e.target.value)} placeholder="Task title" />
            </label>

            <label style={styles.label}>
              Due Date
              <input type="date" style={styles.input} value={dueDate} onChange={e => setDueDate(e.target.value)} />
            </label>

            <label style={styles.label}>
              Priority
              <select style={styles.input} value={priority} onChange={e => setPriority(e.target.value)}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>

            <label style={styles.label}>
              Status
              <select style={styles.input} value={status} onChange={e => setStatus(e.target.value)}>
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </label>

            <label style={{ ...styles.label, ...styles.fullRow }}>
              Description
              <textarea style={styles.textarea} value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe the task" />
            </label>

            <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", ...styles.fullRow }}>
              <button type="button" onClick={() => { setTitle(""); setDescription(""); setDueDate(""); setPriority("Low"); setStatus("Pending"); }} style={styles.btnOutline}>Reset</button>
              {editingId && <button type="button" onClick={cancelEdit} style={styles.btnOutline}>Cancel</button>}
              <button type="submit" style={styles.btnPrimary} disabled={!title.trim()}>{editingId ? 'Update' : 'Submit'}</button>
            </div>
          </div>
        </form>
      </div>

      <div style={styles.tasksList}>
        {tasks.length === 0 && <div style={{ color: "#9fb8d8", marginTop: 10 }}>No tasks yet — create one above.</div>}
        {tasks.map(t => (
          <div key={t._id} style={styles.taskCard}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 16, fontWeight: 600 }}>{t.title}</div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <div style={{ fontSize: 12, color: "#9fb8d8" }}>{t.priority}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <button onClick={() => deleteTask(t._id)} style={styles.btnOutline}>Delete</button>
                  <button onClick={() => editTask(t)} style={styles.btnOutline}>Update</button>
                </div>
              </div>
            </div>
            {t.description && <div style={{ marginTop: 8, color: "#d7e9fb" }}>{t.description}</div>}
            <div style={styles.meta}>{t.status}{t.dueDate ? ` • due ${new Date(t.dueDate).toLocaleDateString()}` : ''}</div>
          </div>
        ))}
      </div>
    </div>
  );
}