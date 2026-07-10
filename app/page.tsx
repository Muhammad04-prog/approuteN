"use client";

import { useState, useEffect, useCallback, useRef } from "react";

const BASE = "";
const IMAGE_BASE = "https://to-dos-api.softclub.tj";

// ─── Types ───────────────────────────────────────────────────
interface Category { id: number; name: string; }
interface TodoImage { id: number; imageUrl: string; }
interface Todo { id: number; name: string; description: string; isCompleted: boolean; images: TodoImage[]; }
interface Toast { id: number; msg: string; type: "s" | "e" | "i"; out?: boolean; }

// ─── API helpers ─────────────────────────────────────────────
async function get<T>(path: string): Promise<T> {
  const r = await fetch(`${BASE}${path}`);
  if (!r.ok) throw new Error(`${r.status}`);
  const res = await r.json();
  return res.data;
}
async function post(path: string, body: unknown) {
  const r = await fetch(`${BASE}${path}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error(`${r.status}`);
  const res = await r.json();
  return res.data;
}
async function put(path: string, body?: unknown) {
  const r = await fetch(`${BASE}${path}`, { method: "PUT", headers: body ? { "Content-Type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined });
  if (!r.ok) throw new Error(`${r.status}`);
  const res = await r.json();
  return res.data;
}
async function del(path: string) {
  const r = await fetch(`${BASE}${path}`, { method: "DELETE" });
  if (!r.ok) throw new Error(`${r.status}`);
}
async function postForm(path: string, fd: FormData) {
  const r = await fetch(`${BASE}${path}`, { method: "POST", body: fd });
  if (!r.ok) throw new Error(`${r.status}`);
  const res = await r.json();
  return res.data;
}

// ─── Pixel placeholder for required Images field ──────────────
const PIXEL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

// ─── Toast ───────────────────────────────────────────────────
let tid = 0;
function Toasts({ list }: { list: Toast[] }) {
  return (
    <div className="toast-box">
      {list.map(t => (
        <div key={t.id} className={`toast ${t.type} ${t.out ? "out" : ""}`}>
          <span>{t.type === "s" ? "✅" : t.type === "e" ? "❌" : "ℹ️"}</span>
          {t.msg}
        </div>
      ))}
    </div>
  );
}

// ─── Confirm ─────────────────────────────────────────────────
function Confirm({ title, msg, onOk, onNo }: { title: string; msg: string; onOk: () => void; onNo: () => void }) {
  return (
    <div className="modal-bg" onClick={onNo}>
      <div className="modal confirm" onClick={e => e.stopPropagation()}>
        <div className="modal-bd confirm-bd">
          <div className="confirm-ico">🗑️</div>
          <div className="confirm-ttl">{title}</div>
          <div className="confirm-msg">{msg}</div>
        </div>
        <div className="modal-ft">
          <button className="btn btn-g" onClick={onNo}>Бекор</button>
          <button className="btn btn-r" onClick={onOk}>Ҳа, нест кунед</button>
        </div>
      </div>
    </div>
  );
}

// ─── CategoryModal ────────────────────────────────────────────
function CatModal({ cat, onClose, onDone }: { cat?: Category; onClose: () => void; onDone: () => void }) {
  const [name, setName] = useState(cat?.name ?? "");
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true);
    try {
      cat ? await put("/api/categories", { id: cat.id, name }) : await post("/api/categories", { name });
      onDone(); onClose();
    } finally { setBusy(false); }
  };
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" style={{ maxWidth: 380 }} onClick={e => e.stopPropagation()}>
        <div className="modal-hd">
          <h3>{cat ? "✏️ Таҳрири категория" : "📂 Категорияи нав"}</h3>
          <button className="modal-x" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={submit}>
          <div className="modal-bd">
            <div className="fg">
              <label className="fl">Номи категория</label>
              <input id="cat-name" className="finput" placeholder="Масалан: Кор, Шахсӣ..." value={name} onChange={e => setName(e.target.value)} required autoFocus />
            </div>
          </div>
          <div className="modal-ft">
            <button type="button" className="btn btn-g" onClick={onClose}>Бекор</button>
            <button id="cat-submit" type="submit" className="btn btn-p" disabled={busy}>
              {busy ? <span className="spin" style={{ width: 16, height: 16 }} /> : cat ? "Нигоҳ доштан" : "Илова кардан"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── TodoModal ────────────────────────────────────────────────
function TodoModal({ todo, onClose, onDone, onErr }: { todo?: Todo; onClose: () => void; onDone: () => void; onErr: () => void }) {
  const [name, setName] = useState(todo?.name ?? "");
  const [desc, setDesc] = useState(todo?.description ?? "");
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const isEdit = !!todo;

  const addFiles = (fl: FileList | null) => {
    if (!fl) return;
    const arr = Array.from(fl);
    setFiles(p => [...p, ...arr]);
    arr.forEach(f => { const r = new FileReader(); r.onload = e => setPreviews(p => [...p, e.target!.result as string]); r.readAsDataURL(f); });
  };
  const rmFile = (i: number) => { setFiles(p => p.filter((_, x) => x !== i)); setPreviews(p => p.filter((_, x) => x !== i)); };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true);
    try {
      if (isEdit && todo) {
        await put("/api/to-dos", { id: todo.id, name, description: desc });
      } else {
        const fd = new FormData();
        fd.append("Name", name); fd.append("Description", desc);
        if (files.length === 0) {
          const blob = await fetch(PIXEL).then(r => r.blob());
          fd.append("Images", blob, "ph.png");
        } else {
          files.forEach(f => fd.append("Images", f));
        }
        await postForm("/api/to-dos", fd);
      }
      onDone(); onClose();
    } catch { onErr(); } finally { setBusy(false); }
  };

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-hd">
          <h3>{isEdit ? "✏️ Таҳрири вазифа" : "✨ Вазифаи нав"}</h3>
          <button className="modal-x" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={submit}>
          <div className="modal-bd">
            <div className="fg">
              <label className="fl">Номи вазифа</label>
              <input id="todo-name" className="finput" placeholder="Масалан: Харид кардан..." value={name} onChange={e => setName(e.target.value)} maxLength={100} required />
            </div>
            <div className="fg">
              <label className="fl">Тавсиф</label>
              <textarea id="todo-desc" className="ftextarea" placeholder="Тавсифи муфассал..." value={desc} onChange={e => setDesc(e.target.value)} maxLength={1000} required />
            </div>
            {!isEdit && (
              <div className="fg">
                <label className="fl">Тасвирҳо (ихтиёрӣ)</label>
                <div className={`upload-zone ${drag ? "drag" : ""}`}
                  onClick={() => fileRef.current?.click()}
                  onDragOver={e => { e.preventDefault(); setDrag(true); }}
                  onDragLeave={() => setDrag(false)}
                  onDrop={e => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }}>
                  <div className="upload-ico">🖼️</div>
                  <div className="upload-txt"><span>Тасвирро интихоб кунед</span> ё кашонед</div>
                  <div className="upload-hint">PNG, JPG, WEBP</div>
                  <input ref={fileRef} type="file" accept="image/*" multiple style={{ display: "none" }} onChange={e => addFiles(e.target.files)} />
                </div>
                {previews.length > 0 && (
                  <div className="preview-list">
                    {previews.map((p, i) => (
                      <div key={i} className="preview-item">
                        <img src={p} alt="" />
                        <button type="button" className="preview-rm" onClick={() => rmFile(i)}>✕</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="modal-ft">
            <button type="button" className="btn btn-g" onClick={onClose}>Бекор</button>
            <button id="todo-submit" type="submit" className="btn btn-p" disabled={busy}>
              {busy ? <span className="spin" style={{ width: 16, height: 16 }} /> : isEdit ? "Нигоҳ доштан" : "Илова кардан"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── DetailModal ──────────────────────────────────────────────
function DetailModal({ todo, onClose, onRefresh }: { todo: Todo; onClose: () => void; onRefresh: () => void }) {
  const [data, setData] = useState(todo);
  const [busy, setBusy] = useState(false);
  const [adding, setAdding] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const toggle = async () => {
    setBusy(true);
    try { await put(`/api/completed?id=${data.id}`); setData(p => ({ ...p, isCompleted: !p.isCompleted })); onRefresh(); }
    finally { setBusy(false); }
  };

  const addImgs = async (fl: FileList | null) => {
    if (!fl || !fl.length) return;
    setAdding(true);
    const fd = new FormData();
    Array.from(fl).forEach(f => fd.append("Images", f));
    try {
      await postForm(`/api/to-dos/${data.id}/images`, fd);
      const fresh = await get<Todo>(`/api/to-dos/${data.id}`);
      setData(fresh); onRefresh();
    } finally { setAdding(false); }
  };

  const delImg = async (imgId: number) => {
    try { await del(`/api/to-dos/images/${imgId}`); setData(p => ({ ...p, images: p.images.filter(i => i.id !== imgId) })); onRefresh(); }
    catch { /**/ }
  };

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal wide" onClick={e => e.stopPropagation()}>
        <div className="modal-hd">
          <h3>📋 Маълумоти вазифа</h3>
          <button className="modal-x" onClick={onClose}>✕</button>
        </div>
        <div className="modal-bd">
          {/* Header row */}
          <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
            <div className={`cb ${data.isCompleted ? "on" : ""}`} onClick={toggle}
              style={{ cursor: busy ? "wait" : "pointer", marginTop: 3, flexShrink: 0, width: 22, height: 22 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: "var(--text1)", textDecoration: data.isCompleted ? "line-through" : "none", opacity: data.isCompleted ? .6 : 1, marginBottom: 8 }}>
                {data.name}
              </div>
              <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.7 }}>{data.description}</p>
            </div>
          </div>

          <div>
            <span className={`badge ${data.isCompleted ? "done" : "pend"}`}>
              {data.isCompleted ? "✓ Иҷро шуд" : "⏳ Дар ҷараён"}
            </span>
          </div>

          <div className="divider" />

          {/* Images */}
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <span className="fl" style={{ fontSize: 13 }}>🖼️ Тасвирҳо ({data.images?.length ?? 0})</span>
              <button className="btn btn-g btn-sm" onClick={() => fileRef.current?.click()} disabled={adding}>
                {adding ? <span className="spin" style={{ width: 12, height: 12 }} /> : "+ Илова"}
              </button>
              <input ref={fileRef} type="file" accept="image/*" multiple style={{ display: "none" }} onChange={e => addImgs(e.target.files)} />
            </div>
            {data.images?.length > 0 ? (
              <div className="det-imgs">
                {data.images.map(img => (
                  <div key={img.id} className="det-img-wrap">
                    <img src={`${IMAGE_BASE}${img.imageUrl}`} alt="" />
                    <button className="det-img-del" onClick={() => delImg(img.id)}>✕</button>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: "center", padding: "18px 0", fontSize: 13, color: "var(--text3)" }}>Тасвире нест</div>
            )}
          </div>
        </div>
        <div className="modal-ft">
          <button className="btn btn-g" onClick={onClose}>Бастан</button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────
export default function Page() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [cats, setCats] = useState<Category[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 9;
  const [q, setQ] = useState("");
  const [qInput, setQInput] = useState("");
  const [filter, setFilter] = useState<"all" | "pend" | "done">("all");
  const [view, setView] = useState<"card" | "table">("card");
  const [loading, setLoading] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Modals
  const [addTodo, setAddTodo] = useState(false);
  const [editTodo, setEditTodo] = useState<Todo | null>(null);
  const [delTodo, setDelTodo] = useState<number | null>(null);
  const [detailTodo, setDetailTodo] = useState<Todo | null>(null);
  const [addCat, setAddCat] = useState(false);
  const [editCat, setEditCat] = useState<Category | null>(null);
  const [delCat, setDelCat] = useState<number | null>(null);

  const toast = useCallback((msg: string, type: Toast["type"] = "s") => {
    const id = ++tid;
    setToasts(p => [...p, { id, msg, type }]);
    setTimeout(() => {
      setToasts(p => p.map(t => t.id === id ? { ...t, out: true } : t));
      setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 280);
    }, 3000);
  }, []);

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q) params.set("query", q);
      params.set("PageNumber", String(page));
      params.set("PageSize", String(PAGE_SIZE));
      const data = await get<{ items: Todo[]; totalCount: number }>(`/api/to-dos?${params}`);
      let items = data.items ?? [];
      if (filter === "done") items = items.filter(t => t.isCompleted);
      if (filter === "pend") items = items.filter(t => !t.isCompleted);
      setTodos(items);
      setTotal(data.totalCount ?? items.length);
    } catch { toast("Хатогии боркунӣ", "e"); }
    finally { setLoading(false); }
  }, [q, page, filter, toast]);

  const fetchCats = useCallback(async () => {
    try {
      const data = await get<Category[] | { items: Category[] }>("/api/categories");
      setCats(Array.isArray(data) ? data : (data as { items: Category[] }).items ?? []);
    } catch { /**/ }
  }, []);

  useEffect(() => { fetchTodos(); }, [fetchTodos]);
  useEffect(() => { fetchCats(); }, [fetchCats]);

  // search debounce
  useEffect(() => {
    const t = setTimeout(() => { setQ(qInput); setPage(1); }, 380);
    return () => clearTimeout(t);
  }, [qInput]);

  const toggleDone = async (t: Todo) => {
    try {
      await put(`/api/completed?id=${t.id}`);
      toast(t.isCompleted ? "Вазифа ба ҳол баргашт" : "🎉 Иҷро шуд!", "s");
      fetchTodos();
    } catch { toast("Хатогӣ", "e"); }
  };

  const doDelTodo = async () => {
    if (!delTodo) return;
    try { await del(`/api/to-dos?id=${delTodo}`); toast("Вазифа нест карда шуд", "s"); fetchTodos(); }
    catch { toast("Хатогии несткунӣ", "e"); }
    finally { setDelTodo(null); }
  };

  const doDelCat = async () => {
    if (!delCat) return;
    try { await del(`/api/categories?id=${delCat}`); toast("Категория нест карда шуд", "s"); fetchCats(); }
    catch { toast("Хатогии несткунӣ", "e"); }
    finally { setDelCat(null); }
  };

  const totalPages = Math.ceil(total / PAGE_SIZE);
  const doneCount = todos.filter(t => t.isCompleted).length;
  const pendCount = todos.filter(t => !t.isCompleted).length;

  return (
    <div className="tf-root">
      {/* ─── SIDEBAR ─── */}
      <aside className="tf-sidebar">
        <div className="sb-logo">
          <div className="sb-logo-icon">✅</div>
          <div className="sb-logo-text">
            <strong>TaskFlow</strong>
            <span>Идоракунии вазифаҳо</span>
          </div>
        </div>

        <div className="sb-section">
          <div className="sb-section-label">Намоиш</div>
          {(["all", "pend", "done"] as const).map(f => (
            <button key={f} className={`sb-item ${filter === f ? "active" : ""}`}
              onClick={() => { setFilter(f); setPage(1); }}>
              <span className="ico">{f === "all" ? "📋" : f === "pend" ? "⏳" : "✅"}</span>
              <span className="lbl">{f === "all" ? "Ҳамаи вазифаҳо" : f === "pend" ? "Дар ҷараён" : "Иҷро шудаҳо"}</span>
            </button>
          ))}
        </div>

        <div className="sb-section" style={{ flex: 1 }}>
          <div className="sb-section-label">Категорияҳо</div>
          {cats.length === 0 && (
            <div style={{ fontSize: 12, color: "var(--text3)", padding: "6px 10px" }}>Категория нест</div>
          )}
          {cats.map(cat => (
            <div key={cat.id} className="sb-item">
              <span className="ico">📂</span>
              <span className="lbl">{cat.name}</span>
              <div className="cat-actions">
                <button className="cat-btn" onClick={e => { e.stopPropagation(); setEditCat(cat); }} title="Таҳрир">✏️</button>
                <button className="cat-btn del" onClick={e => { e.stopPropagation(); setDelCat(cat.id); }} title="Нест">🗑️</button>
              </div>
            </div>
          ))}
          <button className="sb-add-btn" onClick={() => setAddCat(true)}>＋ Категорияи нав</button>
        </div>
      </aside>

      {/* ─── MAIN ─── */}
      <div className="tf-main">
        {/* TOP BAR */}
        <header className="tf-topbar">
          <div className="topbar-title">
            <h2>{filter === "all" ? "Ҳамаи вазифаҳо" : filter === "pend" ? "Дар ҷараён" : "Иҷро шудаҳо"}</h2>
            <p>{total} вазифа ёфт шуд</p>
          </div>

          <div className="tf-search">
            <span className="search-ico">🔍</span>
            <input id="search" type="text" placeholder="Ҷустуҷӯ..." value={qInput} onChange={e => setQInput(e.target.value)} />
          </div>

          {/* View toggle */}
          <div className="view-toggle">
            <button id="view-card" className={view === "card" ? "active" : ""} onClick={() => setView("card")}>
              ⊞ Карта
            </button>
            <button id="view-table" className={view === "table" ? "active" : ""} onClick={() => setView("table")}>
              ≡ Ҷадвал
            </button>
          </div>

          <button id="add-todo-btn" className="add-btn" onClick={() => setAddTodo(true)}>
            ＋ Вазифаи нав
          </button>
        </header>

        {/* CONTENT */}
        <div className="tf-content">
          {/* Stats */}
          <div className="tf-stats">
            <div className="stat-card">
              <div className="stat-ico p">📋</div>
              <div><div className="stat-val">{total}</div><div className="stat-lbl">Ҳамагӣ</div></div>
            </div>
            <div className="stat-card">
              <div className="stat-ico g">✅</div>
              <div><div className="stat-val">{doneCount}</div><div className="stat-lbl">Иҷро шуд</div></div>
            </div>
            <div className="stat-card">
              <div className="stat-ico y">⏳</div>
              <div><div className="stat-val">{pendCount}</div><div className="stat-lbl">Дар ҷараён</div></div>
            </div>
          </div>

          {/* Filters */}
          <div className="tf-filters">
            {(["all", "pend", "done"] as const).map(f => (
              <button key={f} className={`chip ${filter === f ? "active" : ""}`} onClick={() => { setFilter(f); setPage(1); }}>
                {f === "all" ? "Ҳама" : f === "pend" ? "Дар ҷараён" : "Иҷро шуд"}
              </button>
            ))}
          </div>

          {/* ─── Loading ─── */}
          {loading && (
            <div className="loading">
              <span className="spin" style={{ width: 36, height: 36, borderWidth: 3 }} />
              Боргузорӣ...
            </div>
          )}

          {/* ─── Empty ─── */}
          {!loading && todos.length === 0 && (
            <div className="empty">
              <div className="empty-ico">🎯</div>
              <h3>Вазифае нест</h3>
              <p>Вазифаи аввалини худро ҳозир илова кунед!</p>
              <button className="btn btn-p" onClick={() => setAddTodo(true)}>✨ Вазифаи нав</button>
            </div>
          )}

          {/* ─── CARD VIEW ─── */}
          {!loading && todos.length > 0 && view === "card" && (
            <div className="cards-grid">
              {todos.map(t => (
                <div key={t.id} className={`todo-card ${t.isCompleted ? "done" : ""}`} onClick={() => setDetailTodo(t)}>
                  <div className="card-top">
                    <div className={`cb ${t.isCompleted ? "on" : ""}`}
                      onClick={e => { e.stopPropagation(); toggleDone(t); }} />
                    <div className="card-name">{t.name}</div>
                  </div>
                  <div className="card-desc">{t.description}</div>
                  {t.images?.length > 0 && (
                    <div className="card-imgs">
                      {t.images.slice(0, 3).map(img => (
                        <img key={img.id} src={`${IMAGE_BASE}${img.imageUrl}`} alt="" className="card-img" onClick={e => e.stopPropagation()} />
                      ))}
                      {t.images.length > 3 && (
                        <div style={{ width: 56, height: 56, borderRadius: "var(--r1)", background: "var(--surface-h)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "var(--text2)", fontWeight: 700 }}>
                          +{t.images.length - 3}
                        </div>
                      )}
                    </div>
                  )}
                  <div className="card-foot">
                    <span className={`badge ${t.isCompleted ? "done" : "pend"}`}>
                      {t.isCompleted ? "✓ Иҷро шуд" : "⏳ Дар ҷараён"}
                    </span>
                    <div className="card-acts">
                      <button className="ico-btn pur" title="Таҳрир" onClick={e => { e.stopPropagation(); setEditTodo(t); }}>✏️</button>
                      <button className="ico-btn red" title="Нест" onClick={e => { e.stopPropagation(); setDelTodo(t.id); }}>🗑️</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ─── TABLE VIEW ─── */}
          {!loading && todos.length > 0 && view === "table" && (
            <div className="tf-table-wrap">
              <table className="tf-table">
                <thead>
                  <tr>
                    <th></th>
                    <th>Номи вазифа</th>
                    <th>Тавсиф</th>
                    <th>Тасвирҳо</th>
                    <th>Ҳолат</th>
                    <th>Амалиёт</th>
                  </tr>
                </thead>
                <tbody>
                  {todos.map(t => (
                    <tr key={t.id} className={t.isCompleted ? "done-row" : ""} onClick={() => setDetailTodo(t)}>
                      <td onClick={e => e.stopPropagation()}>
                        <div className={`cb ${t.isCompleted ? "on" : ""}`}
                          style={{ width: 20, height: 20 }}
                          onClick={() => toggleDone(t)} />
                      </td>
                      <td>
                        <div className="td-name">{t.name}</div>
                      </td>
                      <td>
                        <div className="td-desc">{t.description}</div>
                      </td>
                      <td onClick={e => e.stopPropagation()}>
                        {t.images?.length > 0 ? (
                          <div className="td-imgs">
                            {t.images.slice(0, 2).map(img => (
                              <img key={img.id} src={`${IMAGE_BASE}${img.imageUrl}`} alt="" className="td-img" />
                            ))}
                            {t.images.length > 2 && (
                              <div className="td-img-more">+{t.images.length - 2}</div>
                            )}
                          </div>
                        ) : (
                          <span style={{ fontSize: 12, color: "var(--text3)" }}>—</span>
                        )}
                      </td>
                      <td>
                        <span className={`badge ${t.isCompleted ? "done" : "pend"}`}>
                          {t.isCompleted ? "✓ Иҷро шуд" : "⏳ Дар ҷараён"}
                        </span>
                      </td>
                      <td onClick={e => e.stopPropagation()}>
                        <div className="row-acts">
                          <button className="ico-btn pur" title="Таҳрир" onClick={() => setEditTodo(t)}>✏️</button>
                          <button className="ico-btn red" title="Нест" onClick={() => setDelTodo(t.id)}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pg">
              <button className="pg-btn" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>‹</button>
              {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => i + 1).map(n => (
                <button key={n} className={`pg-btn ${page === n ? "cur" : ""}`} onClick={() => setPage(n)}>{n}</button>
              ))}
              <button className="pg-btn" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>›</button>
            </div>
          )}
        </div>
      </div>

      {/* ─── MODALS ─── */}
      {addTodo && <TodoModal onClose={() => setAddTodo(false)} onDone={() => { toast("✨ Вазифа илова карда шуд", "s"); fetchTodos(); }} onErr={() => toast("Хатогии илова", "e")} />}
      {editTodo && <TodoModal todo={editTodo} onClose={() => setEditTodo(null)} onDone={() => { toast("✅ Нав карда шуд", "s"); fetchTodos(); }} onErr={() => toast("Хатогии таҳрир", "e")} />}
      {detailTodo && <DetailModal todo={detailTodo} onClose={() => setDetailTodo(null)} onRefresh={fetchTodos} />}
      {delTodo && <Confirm title="Вазифаро нест кунем?" msg="Ин амалро баргардонидан мумкин нест." onOk={doDelTodo} onNo={() => setDelTodo(null)} />}
      {addCat && <CatModal onClose={() => setAddCat(false)} onDone={() => { toast("📂 Категория илова шуд", "s"); fetchCats(); }} />}
      {editCat && <CatModal cat={editCat} onClose={() => setEditCat(null)} onDone={() => { toast("✅ Категория нав карда шуд", "s"); fetchCats(); }} />}
      {delCat && <Confirm title="Категорияро нест кунем?" msg="Ин категория нест карда мешавад." onOk={doDelCat} onNo={() => setDelCat(null)} />}

      <Toasts list={toasts} />
    </div>
  );
}
