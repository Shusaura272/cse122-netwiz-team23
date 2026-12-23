(function () {
  const STORAGE_KEY = "netwiz_db_v1";
  const API_BASE = "http://localhost:3000";
  let useRemote = null;

  function loadLocalDb() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    const seed = JSON.parse(JSON.stringify(window.NETWIZ_SEED || {}));
    saveLocalDb(seed);
    return seed;
  }

  function saveLocalDb(db) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch {}
  }

  async function detectBackend() {
    if (useRemote !== null) return useRemote;
    if (location.protocol === "file:") {
      useRemote = false;
      return false;
    }
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 450);
      const res = await fetch(`${API_BASE}/users?_limit=1`, { signal: ctrl.signal });
      clearTimeout(timer);
      useRemote = res.ok;
    } catch {
      useRemote = false;
    }
    return useRemote;
  }

  async function fetchWithRetry(url, options = {}, retries = 2, delayMs = 250) {
    try {
      const res = await fetch(url, options);
      if (res.status >= 500 && retries > 0) {
        await new Promise((r) => setTimeout(r, delayMs));
        return fetchWithRetry(url, options, retries - 1, delayMs * 2);
      }
      return res;
    } catch (err) {
      if (retries > 0) {
        await new Promise((r) => setTimeout(r, delayMs));
        return fetchWithRetry(url, options, retries - 1, delayMs * 2);
      }
      throw err;
    }
  }

  async function getAll(entity, queryParams = null) {
    const entries = queryParams && typeof queryParams === "object"
      ? Object.entries(queryParams).filter(([, v]) => v !== undefined && v !== null && String(v) !== "")
      : [];
    const params = new URLSearchParams();
    entries.forEach(([k, v]) => params.append(k, String(v)));
    const qs = params.toString();

    const remote = await detectBackend();
    if (remote) {
      try {
        const url = qs ? `${API_BASE}/${entity}?${qs}` : `${API_BASE}/${entity}`;
        const res = await fetchWithRetry(url);
        if (res.ok) return await res.json();
      } catch {}
    }
    const db = loadLocalDb();
    let list = JSON.parse(JSON.stringify(db[entity] || []));
    if (entries.length) {
      list = list.filter((item) => entries.every(([k, v]) => String(item[k]) === String(v)));
    }
    return list;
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
        const res = await fetchWithRetry(`${API_BASE}/${entity}`, {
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
        const res = await fetchWithRetry(`${API_BASE}/${entity}/${id}`, {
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
    if (idx === -1) throw new Error(`Không tìm thấy bản ghi #${id}`);
    list[idx] = { ...list[idx], ...patch, updatedAt: now };
    saveLocalDb(db);
    return list[idx];
  }

  async function remove(entity, id) {
    const remote = await detectBackend();
    if (remote) {
      try {
        const res = await fetchWithRetry(`${API_BASE}/${entity}/${id}`, { method: "DELETE" });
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
    fetchWithRetry,
    getAll,
    getById,
    create,
    update,
    remove,
    resetDemoData,
    getMode: () => (useRemote ? "JSON Server (localhost:3000)" : "LocalStorage Mock DB")
  };
})();
