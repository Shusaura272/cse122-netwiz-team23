/* ==========================================================================
   NetWiz — Unified Mock API Client (JSON Server + LocalStorage Fallback)
   ========================================================================== */
(function () {
  const STORAGE_KEY = "netwiz_db_v1";
  const API_BASE = "http://localhost:3000";
  let useRemote = null; // null = unchecked, true = JSON Server online, false = LocalStorage

  function loadLocalDb() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.warn("LocalStorage read error:", e);
    }
    const seed = JSON.parse(JSON.stringify(window.NETWIZ_SEED || {}));
    saveLocalDb(seed);
    return seed;
  }

  function saveLocalDb(db) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (e) {
      console.warn("LocalStorage write error:", e);
    }
  }

  async function detectBackend() {
    if (useRemote !== null) return useRemote;
    if (location.protocol === "file:") {
      useRemote = false;
      return false;
    }
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 500);
      const res = await fetch(`${API_BASE}/users?_limit=1`, { signal: ctrl.signal });
      clearTimeout(timer);
      useRemote = res.ok;
    } catch {
      useRemote = false;
    }
    return useRemote;
  }

  async function getAll(entity) {
    const remote = await detectBackend();
    if (remote) {
      try {
        const res = await fetch(`${API_BASE}/${entity}`);
        if (res.ok) return await res.json();
      } catch {}
    }
    const db = loadLocalDb();
    return JSON.parse(JSON.stringify(db[entity] || []));
  }

  async function getById(entity, id) {
    const list = await getAll(entity);
    return list.find((item) => String(item.id) === String(id)) || null;
  }

  async function create(entity, payload) {
    const now = new Date().toISOString();
    const record = { ...payload, createdAt: payload.createdAt || now, updatedAt: now };
    const remote = await detectBackend();
    if (remote) {
      try {
        const res = await fetch(`${API_BASE}/${entity}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record)
        });
        if (res.ok) return await res.json();
      } catch {}
    }
    const db = loadLocalDb();
    if (!db[entity]) db[entity] = [];
    const maxId = db[entity].reduce((m, x) => Math.max(m, Number(x.id) || 0), 0);
    record.id = maxId + 1;
    db[entity].push(record);
    saveLocalDb(db);
    return record;
  }

  async function update(entity, id, patch) {
    const now = new Date().toISOString();
    const remote = await detectBackend();
    if (remote) {
      try {
        const res = await fetch(`${API_BASE}/${entity}/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...patch, updatedAt: now })
        });
        if (res.ok) return await res.json();
      } catch {}
    }
    const db = loadLocalDb();
    const list = db[entity] || [];
    const idx = list.findIndex((item) => String(item.id) === String(id));
    if (idx === -1) throw new Error(`Không tìm thấy bản ghi #${id} trong ${entity}`);
    list[idx] = { ...list[idx], ...patch, updatedAt: now };
    saveLocalDb(db);
    return list[idx];
  }

  async function remove(entity, id) {
    const remote = await detectBackend();
    if (remote) {
      try {
        const res = await fetch(`${API_BASE}/${entity}/${id}`, { method: "DELETE" });
        if (res.ok) return true;
      } catch {}
    }
    const db = loadLocalDb();
    const list = db[entity] || [];
    db[entity] = list.filter((item) => String(item.id) !== String(id));
    saveLocalDb(db);
    return true;
  }

  function resetDemoData() {
    const seed = JSON.parse(JSON.stringify(window.NETWIZ_SEED || {}));
    saveLocalDb(seed);
    return seed;
  }

  window.NetWizAPI = {
    getAll,
    getById,
    create,
    update,
    remove,
    resetDemoData,
    getMode: () => (useRemote ? "JSON Server (localhost:3000)" : "LocalStorage Mock DB")
  };
})();
