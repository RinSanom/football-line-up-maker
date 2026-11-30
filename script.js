const MAX_SUBS = 20;

const FORMATIONS = {
  "3-1-2": [
    { x: 11.2, y: 50.0, role: "GK" },
    { x: 28.2, y: 20.5, role: "DEF" },
    { x: 25.4, y: 50.0, role: "DEF" },
    { x: 28.6, y: 79.5, role: "DEF" },
    { x: 45.0, y: 50.0, role: "MID" },
    { x: 63.0, y: 34.0, role: "FWD" },
    { x: 63.0, y: 68.0, role: "FWD" }
  ],
  "2-3-1": [
    { x: 11.2, y: 50.0, role: "GK" },
    { x: 27.0, y: 32.0, role: "DEF" },
    { x: 27.0, y: 68.0, role: "DEF" },
    { x: 48.0, y: 20.0, role: "MID" },
    { x: 44.5, y: 50.0, role: "MID" },
    { x: 48.0, y: 80.0, role: "MID" },
    { x: 67.0, y: 50.0, role: "FWD" }
  ],
  "3-2-1": [
    { x: 11.2, y: 50.0, role: "GK" },
    { x: 27.5, y: 21.0, role: "DEF" },
    { x: 24.5, y: 50.0, role: "DEF" },
    { x: 27.5, y: 79.0, role: "DEF" },
    { x: 47.0, y: 34.0, role: "MID" },
    { x: 47.0, y: 66.0, role: "MID" },
    { x: 67.0, y: 50.0, role: "FWD" }
  ],
  "2-2-2": [
    { x: 11.2, y: 50.0, role: "GK" },
    { x: 27.0, y: 32.0, role: "DEF" },
    { x: 27.0, y: 68.0, role: "DEF" },
    { x: 46.0, y: 30.0, role: "MID" },
    { x: 46.0, y: 70.0, role: "MID" },
    { x: 65.0, y: 34.0, role: "FWD" },
    { x: 65.0, y: 66.0, role: "FWD" }
  ],
  "1-3-2": [
    { x: 11.2, y: 50.0, role: "GK" },
    { x: 26.0, y: 50.0, role: "DEF" },
    { x: 45.0, y: 20.0, role: "MID" },
    { x: 42.5, y: 50.0, role: "MID" },
    { x: 45.0, y: 80.0, role: "MID" },
    { x: 64.5, y: 34.0, role: "FWD" },
    { x: 64.5, y: 66.0, role: "FWD" }
  ]
};

const KIT_COLORS = {
  Crimson: { bg: "#d92626", text: "#ffffff", gkBg: "#eab308", gkText: "#ffffff" },
  "Royal Blue": { bg: "#2563eb", text: "#ffffff", gkBg: "#eab308", gkText: "#ffffff" },
  "Sky Blue": { bg: "#0284c7", text: "#ffffff", gkBg: "#eab308", gkText: "#ffffff" },
  Emerald: { bg: "#059669", text: "#ffffff", gkBg: "#eab308", gkText: "#ffffff" },
  "Amber Gold": { bg: "#eab308", text: "#111827", gkBg: "#0284c7", gkText: "#ffffff" },
  Purple: { bg: "#7c3aed", text: "#ffffff", gkBg: "#eab308", gkText: "#ffffff" },
  Orange: { bg: "#ea580c", text: "#ffffff", gkBg: "#eab308", gkText: "#ffffff" },
  "Classic White": { bg: "#f8fafc", text: "#111827", gkBg: "#eab308", gkText: "#ffffff" },
  "Stealth Black": { bg: "#18181b", text: "#ffffff", gkBg: "#eab308", gkText: "#ffffff" }
};

const MQTT_BROKERS = [
  "wss://broker.emqx.io:8084/mqtt",
  "wss://broker.hivemq.com:8884/mqtt",
  "wss://test.mosquitto.org:8081/mqtt"
];

function createDefaultState() {
  return {
    formation: "3-1-2",
    isCustom: true,
    formationUpdatedAt: 0,
    kitName: "Crimson",
    kitUpdatedAt: 0,
    subsListUpdatedAt: 0,
    starters: [
      { name: "Alisson", number: 1, role: "GK", x: 11.2, y: 52.5, updatedAt: 0 },
      { name: "Visal", number: 4, role: "DEF", x: 28.2, y: 20.5, updatedAt: 0 },
      { name: "Devit", number: 2, role: "DEF", x: 25.4, y: 52.5, updatedAt: 0 },
      { name: "Nom", number: 7, role: "DEF", x: 28.6, y: 80.5, updatedAt: 0 },
      { name: "Chan", number: 17, role: "MID", x: 45.0, y: 52.5, updatedAt: 0 },
      { name: "Makara", number: 11, role: "FWD", x: 63.0, y: 34.0, updatedAt: 0 },
      { name: "Bora", number: 9, role: "FWD", x: 63.0, y: 68.0, updatedAt: 0 }
    ],
    subs: [
      { id: "sub-1", name: "Kelleher", number: 62, role: "GK", updatedAt: 0 },
      { id: "sub-2", name: "Gomez", number: 12, role: "DEF", updatedAt: 0 },
      { id: "sub-3", name: "Jones", number: 17, role: "MID", updatedAt: 0 },
      { id: "sub-4", name: "Jota", number: 20, role: "FWD", updatedAt: 0 },
      { id: "sub-5", name: "Sub 5", number: 13, role: "SUB", updatedAt: 0 },
      { id: "sub-6", name: "Sub 6", number: 14, role: "SUB", updatedAt: 0 }
    ]
  };
}

const CLIENT_ID = "p_" + Math.random().toString(36).slice(2, 10);
let roomId = resolveInitialRoomId();

let state = loadLocalState(roomId);
let selected = { type: "starter", index: 0 };
let activeStarterIndex = 0;
let draggingStarterIndex = null;

// Sync state
let mqttClient = null;
let brokerIdx = 0;
let isMqttConnected = false;
let broadcastChan = null;
const peerHeartbeats = new Map();
const remoteHighlightTimers = new Map();
let snapshotPublishTimer = null;
let lastDragBroadcastAt = 0;

// DOM Elements
const pitchEl = document.getElementById("pitch");
const startersLayer = document.getElementById("starters-layer");
const benchListEl = document.getElementById("bench-list");
const benchCountEl = document.getElementById("bench-count");
const addSubBtn = document.getElementById("add-sub-btn");
const formationSelect = document.getElementById("formation-select");
const selectedPlayerSelect = document.getElementById("selected-player-select");
const playerNameLabel = document.getElementById("player-name-label");
const playerNameInput = document.getElementById("player-name-input");
const jerseyNumberInput = document.getElementById("jersey-number-input");
const numDecBtn = document.getElementById("num-dec-btn");
const numIncBtn = document.getElementById("num-inc-btn");
const kitColorSelect = document.getElementById("kit-color-select");
const resetShapeBtn = document.getElementById("reset-shape-btn");

const syncStatusEl = document.getElementById("sync-status");
const syncStatusTextEl = document.getElementById("sync-status-text");
const roomBtn = document.getElementById("room-btn");
const roomCodeTextEl = document.getElementById("room-code-text");
const shareLinkBtn = document.getElementById("share-link-btn");
const shareLinkTextEl = document.getElementById("share-link-text");

// =========================================
// Room ID & Local Storage Helpers
// =========================================
function sanitizeRoomId(raw) {
  return String(raw || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 28);
}

function hashStringToCode(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36).slice(0, 6);
}

function resolveInitialRoomId() {
  const params = new URLSearchParams(window.location.search);
  const fromQuery = sanitizeRoomId(params.get("room"));
  if (fromQuery) {
    return fromQuery;
  }
  const baseKey = `${window.location.origin}${window.location.pathname}`;
  const derived = `team-${hashStringToCode(baseKey)}`;
  updateUrlRoomParam(derived);
  return derived;
}

function updateUrlRoomParam(code) {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("room", code);
    window.history.replaceState(null, "", url.toString());
  } catch (err) {
    // Ignore on restricted file:// environments
  }
}

function storageKeyForRoom(code) {
  return `lineup7_v3_${code}`;
}

function normalizeState(raw) {
  const fallback = createDefaultState();
  if (!raw || !Array.isArray(raw.starters) || raw.starters.length !== 7) {
    return fallback;
  }
  return {
    formation: FORMATIONS[raw.formation] ? raw.formation : fallback.formation,
    isCustom: Boolean(raw.isCustom),
    formationUpdatedAt: Number(raw.formationUpdatedAt) || 0,
    kitName: KIT_COLORS[raw.kitName] ? raw.kitName : fallback.kitName,
    kitUpdatedAt: Number(raw.kitUpdatedAt) || 0,
    subsListUpdatedAt: Number(raw.subsListUpdatedAt) || 0,
    starters: raw.starters.map((p, i) => ({
      name: String(p.name || fallback.starters[i].name),
      number: clamp(Number(p.number) || fallback.starters[i].number, 1, 99),
      role: String(p.role || fallback.starters[i].role),
      x: clamp(Number(p.x) || fallback.starters[i].x, 5.5, 94.5),
      y: clamp(Number(p.y) || fallback.starters[i].y, 8.5, 91.5),
      updatedAt: Number(p.updatedAt) || 0
    })),
    subs: Array.isArray(raw.subs)
      ? raw.subs.slice(0, MAX_SUBS).map((s, i) => ({
          id: String(s.id || `sub-${i + 1}-${Math.random().toString(36).slice(2, 6)}`),
          name: String(s.name || `Sub ${i + 1}`),
          number: clamp(Number(s.number) || 12 + i, 1, 99),
          role: String(s.role || "SUB"),
          updatedAt: Number(s.updatedAt) || 0
        }))
      : fallback.subs
  };
}

function loadLocalState(code) {
  try {
    const saved = localStorage.getItem(storageKeyForRoom(code));
    if (saved) {
      return normalizeState(JSON.parse(saved));
    }
  } catch (err) {
    console.warn("Could not read local state:", err);
  }
  return createDefaultState();
}

function saveLocalState() {
  try {
    localStorage.setItem(storageKeyForRoom(roomId), JSON.stringify(state));
  } catch (err) {
    // Ignore storage quota errors
  }
}

function getStateMaxTimestamp(s) {
  let maxTs = Math.max(
    s.formationUpdatedAt || 0,
    s.kitUpdatedAt || 0,
    s.subsListUpdatedAt || 0
  );
  s.starters.forEach((p) => {
    if ((p.updatedAt || 0) > maxTs) maxTs = p.updatedAt;
  });
  s.subs.forEach((p) => {
    if ((p.updatedAt || 0) > maxTs) maxTs = p.updatedAt;
  });
  return maxTs;
}

// =========================================
// Per-Player Conflict-Free State Merging
// =========================================
function mergeRemoteSnapshot(remoteRaw) {
  const remote = normalizeState(remoteRaw);
  let changedLocally = false;
  let localHasNewerData = false;
  const changedStarterIndices = [];

  // 1. Formation & custom shape timestamp
  if (remote.formationUpdatedAt > state.formationUpdatedAt) {
    state.formation = remote.formation;
    state.isCustom = remote.isCustom;
    state.formationUpdatedAt = remote.formationUpdatedAt;
    changedLocally = true;
  } else if (state.formationUpdatedAt > remote.formationUpdatedAt) {
    localHasNewerData = true;
  }

  // 2. Kit color timestamp
  if (remote.kitUpdatedAt > state.kitUpdatedAt) {
    state.kitName = remote.kitName;
    state.kitUpdatedAt = remote.kitUpdatedAt;
    changedLocally = true;
  } else if (state.kitUpdatedAt > remote.kitUpdatedAt) {
    localHasNewerData = true;
  }

  // 3. Starters (merge each of the 7 slots independently by updatedAt!)
  for (let i = 0; i < 7; i++) {
    if (draggingStarterIndex === i) continue;
    const locP = state.starters[i];
    const remP = remote.starters[i];
    if (remP.updatedAt > locP.updatedAt) {
      state.starters[i] = structuredClone(remP);
      if (remP.updatedAt > state.formationUpdatedAt) {
        const tmpl = FORMATIONS[state.formation][i];
        if (Math.abs(remP.x - tmpl.x) > 0.2 || Math.abs(remP.y - tmpl.y) > 0.2) {
          state.isCustom = true;
        }
      }
      changedLocally = true;
      changedStarterIndices.push(i);
    } else if (locP.updatedAt > remP.updatedAt) {
      localHasNewerData = true;
    }
  }

  // 4. Substitutes list structure + individual sub edits
  if (remote.subsListUpdatedAt > state.subsListUpdatedAt) {
    const localSubMap = new Map(state.subs.map((s) => [s.id, s]));
    state.subs = remote.subs.map((remS) => {
      const existing = localSubMap.get(remS.id);
      if (existing && existing.updatedAt > remS.updatedAt) {
        localHasNewerData = true;
        return structuredClone(existing);
      }
      return structuredClone(remS);
    });
    state.subsListUpdatedAt = remote.subsListUpdatedAt;
    changedLocally = true;
  } else if (remote.subsListUpdatedAt === state.subsListUpdatedAt) {
    const remMap = new Map(remote.subs.map((s) => [s.id, s]));
    state.subs.forEach((locS, idx) => {
      const remS = remMap.get(locS.id);
      if (remS && remS.updatedAt > locS.updatedAt) {
        state.subs[idx] = structuredClone(remS);
        changedLocally = true;
      } else if (remS && locS.updatedAt > remS.updatedAt) {
        localHasNewerData = true;
      }
    });
  } else {
    localHasNewerData = true;
  }

  if (selected.type === "sub" && selected.index >= state.subs.length) {
    selected = { type: "starter", index: activeStarterIndex };
  }

  if (changedLocally) {
    saveLocalState();
    renderAll(true);
    changedStarterIndices.forEach(flashRemoteStarter);
  }

  if (localHasNewerData && getStateMaxTimestamp(state) > 0) {
    scheduleRetainedSnapshotPublish();
  }
}

function applyRemotePatch(msg) {
  if (!msg || msg.sender === CLIENT_ID) return;

  if (msg.kind === "starter") {
    const idx = msg.index;
    if (typeof idx !== "number" || idx < 0 || idx >= 7) return;
    if (draggingStarterIndex === idx) return;

    const incoming = msg.player;
    if (!incoming || (incoming.updatedAt || 0) < (state.starters[idx].updatedAt || 0)) return;

    state.starters[idx] = {
      name: String(incoming.name || "Player"),
      number: clamp(Number(incoming.number) || 1, 1, 99),
      role: String(incoming.role || state.starters[idx].role),
      x: clamp(Number(incoming.x) || 50, 5.5, 94.5),
      y: clamp(Number(incoming.y) || 50, 8.5, 91.5),
      updatedAt: Number(incoming.updatedAt) || Date.now()
    };

    if (msg.isCustom) {
      state.isCustom = true;
    }

    saveLocalState();
    renderAll(true);
    flashRemoteStarter(idx);
  } else if (msg.kind === "sub_edit" && msg.sub) {
    const targetIdx = state.subs.findIndex((s) => s.id === msg.sub.id);
    if (targetIdx === -1) return;
    if ((msg.sub.updatedAt || 0) < (state.subs[targetIdx].updatedAt || 0)) return;

    state.subs[targetIdx] = {
      id: state.subs[targetIdx].id,
      name: String(msg.sub.name || "Player"),
      number: clamp(Number(msg.sub.number) || 12, 1, 99),
      role: String(msg.sub.role || "SUB"),
      updatedAt: Number(msg.sub.updatedAt) || Date.now()
    };

    saveLocalState();
    renderAll(true);
  } else if (msg.kind === "snapshot" && msg.state) {
    mergeRemoteSnapshot(msg.state);
  }
}

function flashRemoteStarter(idx) {
  const node = startersLayer.querySelector(`.player-node[data-index="${idx}"]`);
  if (!node) return;
  node.classList.add("remote-updated");
  if (remoteHighlightTimers.has(idx)) {
    clearTimeout(remoteHighlightTimers.get(idx));
  }
  remoteHighlightTimers.set(
    idx,
    setTimeout(() => {
      node.classList.remove("remote-updated");
      remoteHighlightTimers.delete(idx);
    }, 750)
  );
}

// =========================================
// Real-Time Transport (Local Tabs + MQTT WSS)
// =========================================
function mqttTopics(code) {
  const base = `fl7_sync_v3/${code}`;
  return {
    snapshot: `${base}/snapshot`,
    patch: `${base}/patch`,
    presence: `${base}/presence`
  };
}

function broadcastMessage(payload, { retainSnapshot = false } = {}) {
  // 1. Same-browser instant sync via BroadcastChannel
  if (broadcastChan) {
    try {
      broadcastChan.postMessage(payload);
    } catch (err) {
      // Ignore closed channel
    }
  }

  // 2. Cross-device internet sync via MQTT over WSS
  if (mqttClient && isMqttConnected) {
    const topics = mqttTopics(roomId);
    const serialized = JSON.stringify(payload);
    if (retainSnapshot && payload.kind === "snapshot") {
      mqttClient.publish(topics.snapshot, serialized, { qos: 1, retain: true });
    } else {
      mqttClient.publish(topics.patch, serialized, { qos: 0, retain: false });
    }
  }
}

function scheduleRetainedSnapshotPublish() {
  if (snapshotPublishTimer) {
    clearTimeout(snapshotPublishTimer);
  }
  snapshotPublishTimer = setTimeout(() => {
    snapshotPublishTimer = null;
    broadcastMessage(
      { sender: CLIENT_ID, kind: "snapshot", state },
      { retainSnapshot: true }
    );
  }, 240);
}

function broadcastStarterChange(idx, { throttleDrag = false } = {}) {
  saveLocalState();
  const now = Date.now();
  if (!throttleDrag || now - lastDragBroadcastAt >= 45) {
    lastDragBroadcastAt = now;
    broadcastMessage({
      sender: CLIENT_ID,
      kind: "starter",
      index: idx,
      player: state.starters[idx],
      isCustom: state.isCustom
    });
  }
  scheduleRetainedSnapshotPublish();
}

function broadcastSubEdit(subIdx) {
  saveLocalState();
  broadcastMessage({
    sender: CLIENT_ID,
    kind: "sub_edit",
    sub: state.subs[subIdx]
  });
  scheduleRetainedSnapshotPublish();
}

function broadcastFullChange() {
  saveLocalState();
  if (snapshotPublishTimer) {
    clearTimeout(snapshotPublishTimer);
    snapshotPublishTimer = null;
  }
  broadcastMessage(
    { sender: CLIENT_ID, kind: "snapshot", state },
    { retainSnapshot: true }
  );
}

function setupLocalTabSync() {
  if (broadcastChan) {
    broadcastChan.close();
  }
  if ("BroadcastChannel" in window) {
    broadcastChan = new BroadcastChannel(`fl7_room_${roomId}`);
    broadcastChan.onmessage = (ev) => {
      const data = ev.data;
      if (!data || data.sender === CLIENT_ID) return;
      if (data.kind === "presence") {
        recordPeerHeartbeat(data.sender, data.online !== false);
        if (data.requestSync && getStateMaxTimestamp(state) > 0) {
          broadcastChan.postMessage({ sender: CLIENT_ID, kind: "snapshot", state });
        }
        return;
      }
      applyRemotePatch(data);
    };
    broadcastChan.postMessage({
      sender: CLIENT_ID,
      kind: "presence",
      online: true,
      requestSync: true
    });
  }
}

window.addEventListener("storage", (e) => {
  if (e.key === storageKeyForRoom(roomId) && e.newValue) {
    try {
      mergeRemoteSnapshot(JSON.parse(e.newValue));
    } catch (err) {
      // Ignore malformed storage JSON
    }
  }
});

function ensureMqttLibraryLoaded() {
  if (typeof window.mqtt !== "undefined") {
    return Promise.resolve(true);
  }
  return new Promise((resolve) => {
    const fallbackScript = document.createElement("script");
    fallbackScript.src = "https://cdn.jsdelivr.net/npm/mqtt@5.10.3/dist/mqtt.min.js";
    fallbackScript.crossOrigin = "anonymous";
    fallbackScript.onload = () => resolve(typeof window.mqtt !== "undefined");
    fallbackScript.onerror = () => resolve(false);
    document.head.appendChild(fallbackScript);
  });
}

async function connectMqttRoom() {
  if (mqttClient) {
    try {
      mqttClient.end(true);
    } catch (err) {
      // Ignore cleanup error
    }
    mqttClient = null;
  }

  isMqttConnected = false;
  peerHeartbeats.clear();
  updateSyncStatusUI("connecting");

  const loaded = await ensureMqttLibraryLoaded();
  if (!loaded) {
    updateSyncStatusUI("local");
    return;
  }

  const brokerUrl = MQTT_BROKERS[brokerIdx % MQTT_BROKERS.length];
  const topics = mqttTopics(roomId);
  const currentRoom = roomId;

  let failTimer = setTimeout(() => {
    if (!isMqttConnected && roomId === currentRoom) {
      brokerIdx = (brokerIdx + 1) % MQTT_BROKERS.length;
      connectMqttRoom();
    }
  }, 6000);

  mqttClient = window.mqtt.connect(brokerUrl, {
    clientId: `fl7_${CLIENT_ID}_${Math.random().toString(36).slice(2, 6)}`,
    clean: true,
    connectTimeout: 5500,
    reconnectPeriod: 3000,
    will: {
      topic: topics.presence,
      payload: JSON.stringify({ sender: CLIENT_ID, kind: "presence", online: false }),
      qos: 0,
      retain: false
    }
  });

  mqttClient.on("connect", () => {
    if (roomId !== currentRoom) return;
    clearTimeout(failTimer);
    isMqttConnected = true;
    updateSyncStatusUI("live");

    mqttClient.subscribe([topics.snapshot, topics.patch, topics.presence], { qos: 0 }, (err) => {
      if (!err) {
        sendPresenceHeartbeat(true);
      }
    });
  });

  mqttClient.on("message", (topic, rawBuf) => {
    if (roomId !== currentRoom) return;
    let data;
    try {
      data = JSON.parse(rawBuf.toString());
    } catch (err) {
      return;
    }
    if (!data) return;

    if (topic === topics.presence) {
      if (data.sender && data.sender !== CLIENT_ID) {
        recordPeerHeartbeat(data.sender, data.online !== false);
        if (data.requestSync && getStateMaxTimestamp(state) > 0) {
          scheduleRetainedSnapshotPublish();
        }
      }
      return;
    }

    if (data.sender === CLIENT_ID) return;

    if (topic === topics.snapshot && data.state) {
      mergeRemoteSnapshot(data.state);
    } else if (topic === topics.patch) {
      applyRemotePatch(data);
    }
  });

  mqttClient.on("offline", () => {
    isMqttConnected = false;
    updateSyncStatusUI("connecting");
  });

  mqttClient.on("error", () => {
    if (!isMqttConnected) {
      clearTimeout(failTimer);
      brokerIdx = (brokerIdx + 1) % MQTT_BROKERS.length;
      setTimeout(() => {
        if (!isMqttConnected && roomId === currentRoom) {
          connectMqttRoom();
        }
      }, 1200);
    }
  });
}

function sendPresenceHeartbeat(requestSync = false) {
  const payload = {
    sender: CLIENT_ID,
    kind: "presence",
    online: true,
    requestSync
  };
  if (broadcastChan) {
    try {
      broadcastChan.postMessage(payload);
    } catch (err) {
      // Ignore
    }
  }
  if (mqttClient && isMqttConnected) {
    mqttClient.publish(mqttTopics(roomId).presence, JSON.stringify(payload), {
      qos: 0,
      retain: false
    });
  }
}

function recordPeerHeartbeat(peerId, isOnline) {
  if (!peerId || peerId === CLIENT_ID) return;
  if (isOnline) {
    peerHeartbeats.set(peerId, Date.now());
  } else {
    peerHeartbeats.delete(peerId);
  }
  updateSyncStatusUI(isMqttConnected ? "live" : "local");
}

function pruneStalePeers() {
  const cutoff = Date.now() - 36000;
  let removed = false;
  for (const [peerId, ts] of peerHeartbeats.entries()) {
    if (ts < cutoff) {
      peerHeartbeats.delete(peerId);
      removed = true;
    }
  }
  if (removed) {
    updateSyncStatusUI(isMqttConnected ? "live" : "local");
  }
}

setInterval(() => {
  sendPresenceHeartbeat(false);
  pruneStalePeers();
}, 14000);

window.addEventListener("beforeunload", () => {
  const bye = { sender: CLIENT_ID, kind: "presence", online: false };
  if (broadcastChan) {
    try {
      broadcastChan.postMessage(bye);
    } catch (err) {
      // Ignore
    }
  }
  if (mqttClient && isMqttConnected) {
    mqttClient.publish(mqttTopics(roomId).presence, JSON.stringify(bye));
  }
});

function updateSyncStatusUI(mode) {
  roomCodeTextEl.textContent = roomId;
  const totalOnline = 1 + peerHeartbeats.size;

  syncStatusEl.classList.remove("connecting", "live", "local");
  if (mode === "live") {
    syncStatusEl.classList.add("live");
    syncStatusTextEl.textContent =
      totalOnline > 1 ? `Live · ${totalOnline} teammates online` : "Live sync active";
  } else if (mode === "local") {
    syncStatusEl.classList.add("local");
    syncStatusTextEl.textContent =
      totalOnline > 1 ? `Local tabs · ${totalOnline} open` : "Local mode";
  } else {
    syncStatusEl.classList.add("connecting");
    syncStatusTextEl.textContent = "Connecting live sync...";
  }
}

function switchRoom(newRoomRaw) {
  const cleaned = sanitizeRoomId(newRoomRaw);
  if (!cleaned || cleaned === roomId) return;

  roomId = cleaned;
  updateUrlRoomParam(roomId);
  state = loadLocalState(roomId);
  selected = { type: "starter", index: 0 };
  activeStarterIndex = 0;

  renderAll();
  setupLocalTabSync();
  connectMqttRoom();
}

roomBtn.addEventListener("click", () => {
  const next = window.prompt(
    "Enter a shared Team Room code (all teammates using this code see live updates):",
    roomId
  );
  if (next !== null) {
    switchRoom(next);
  }
});

shareLinkBtn.addEventListener("click", async () => {
  let shareUrl = window.location.href;
  try {
    const u = new URL(window.location.href);
    u.searchParams.set("room", roomId);
    shareUrl = u.toString();
  } catch (err) {
    // Fallback to raw href
  }

  try {
    await navigator.clipboard.writeText(shareUrl);
  } catch (err) {
    const temp = document.createElement("input");
    temp.value = shareUrl;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
  }

  shareLinkBtn.classList.add("copied");
  shareLinkTextEl.textContent = "Link copied!";
  setTimeout(() => {
    shareLinkBtn.classList.remove("copied");
    shareLinkTextEl.textContent = "Copy team link";
  }, 2200);
});

// =========================================
// Rendering (Non-Destructive Pitch Updates)
// =========================================
function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function getSelectedPlayer() {
  if (selected.type === "sub") {
    if (selected.index >= state.subs.length) {
      selected = { type: "starter", index: activeStarterIndex };
      return state.starters[activeStarterIndex];
    }
    return state.subs[selected.index];
  }
  return state.starters[selected.index];
}

function applyKitTheme() {
  const kit = KIT_COLORS[state.kitName] || KIT_COLORS.Crimson;
  const root = document.documentElement;
  root.style.setProperty("--kit-color", kit.bg);
  root.style.setProperty("--kit-text", kit.text);
  root.style.setProperty("--gk-color", kit.gkBg);
  root.style.setProperty("--gk-text", kit.gkText);
  if (kitColorSelect.value !== state.kitName) {
    kitColorSelect.value = state.kitName;
  }
}

function renderKitOptions() {
  kitColorSelect.innerHTML = Object.keys(KIT_COLORS)
    .map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`)
    .join("");
  kitColorSelect.value = state.kitName;
}

function renderFormationOptions() {
  formationSelect.innerHTML = Object.keys(FORMATIONS)
    .map((key) => {
      const isCurrent = key === state.formation;
      const label = isCurrent && state.isCustom ? `${key} (Custom)` : key;
      return `<option value="${key}" ${isCurrent ? "selected" : ""}>${label}</option>`;
    })
    .join("");
}

function renderSelectedPlayerOptions() {
  const starterOpts = state.starters
    .map((p, i) => {
      const val = `starter:${i}`;
      const isSel = selected.type === "starter" && selected.index === i;
      return `<option value="${val}" ${isSel ? "selected" : ""}>#${p.number} ${escapeHtml(p.name)} (${p.role})</option>`;
    })
    .join("");

  const subOpts = state.subs
    .map((p, i) => {
      const val = `sub:${i}`;
      const isSel = selected.type === "sub" && selected.index === i;
      return `<option value="${val}" ${isSel ? "selected" : ""}>#${p.number} ${escapeHtml(p.name)} (${p.role})</option>`;
    })
    .join("");

  selectedPlayerSelect.innerHTML =
    `<optgroup label="On Pitch">${starterOpts}</optgroup>` +
    (state.subs.length ? `<optgroup label="Substitutes">${subOpts}</optgroup>` : "");
}

function syncEditorInputs(skipActiveElement = false) {
  const player = getSelectedPlayer();
  playerNameLabel.textContent = `Player name (${player.role})`;

  if (!skipActiveElement || document.activeElement !== playerNameInput) {
    playerNameInput.value = player.name;
  }
  if (!skipActiveElement || document.activeElement !== jerseyNumberInput) {
    jerseyNumberInput.value = player.number;
  }
}

function ensurePitchNodesCreated() {
  if (startersLayer.children.length === 7) return;
  startersLayer.innerHTML = "";
  for (let idx = 0; idx < 7; idx++) {
    const node = document.createElement("div");
    node.className = "player-node";
    node.dataset.index = String(idx);
    node.innerHTML = `
      <div class="jersey-token"></div>
      <div class="player-name-pill"></div>
    `;
    attachPlayerPointerHandlers(node, idx);
    startersLayer.appendChild(node);
  }
}

function renderPitch() {
  ensurePitchNodesCreated();
  const nodes = startersLayer.children;

  state.starters.forEach((player, idx) => {
    const node = nodes[idx];
    const isSelected = selected.type === "starter" && selected.index === idx;

    node.classList.toggle("is-gk", player.role === "GK");
    node.classList.toggle("selected", isSelected);

    if (draggingStarterIndex !== idx) {
      node.style.left = `${player.x}%`;
      node.style.top = `${player.y}%`;
    }

    const tokenEl = node.querySelector(".jersey-token");
    const pillEl = node.querySelector(".player-name-pill");
    if (tokenEl.textContent !== String(player.number)) {
      tokenEl.textContent = String(player.number);
    }
    if (pillEl.textContent !== player.name) {
      pillEl.textContent = player.name;
    }
  });
}

function renderBench() {
  benchCountEl.textContent = `${state.subs.length} / ${MAX_SUBS}`;
  addSubBtn.disabled = state.subs.length >= MAX_SUBS;

  benchListEl.innerHTML = "";
  if (state.subs.length === 0) {
    benchListEl.innerHTML = `<div class="bench-empty">No substitutes on the bench.</div>`;
    return;
  }

  const targetStarter = state.starters[activeStarterIndex];

  state.subs.forEach((sub, idx) => {
    const card = document.createElement("div");
    const isSelected = selected.type === "sub" && selected.index === idx;
    card.className = [
      "bench-card",
      sub.role === "GK" ? "is-gk" : "",
      isSelected ? "selected" : ""
    ]
      .filter(Boolean)
      .join(" ");

    card.innerHTML = `
      <div class="bench-num">${sub.number}</div>
      <div class="bench-meta">
        <span class="bench-name">${escapeHtml(sub.name)}</span>
        <span class="bench-role">${escapeHtml(sub.role)}</span>
      </div>
      <button type="button" class="btn-sub-in" title="Swap with #${targetStarter.number} ${escapeAttr(targetStarter.name)}">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="17 1 21 5 17 9" />
          <path d="M3 11V9a4 4 0 0 1 4-4h14" />
          <polyline points="7 23 3 19 7 15" />
          <path d="M21 13v2a4 4 0 0 1-4 4H3" />
        </svg>
        Sub in
      </button>
      <button type="button" class="btn-remove-sub" aria-label="Remove ${escapeAttr(sub.name)}" title="Remove substitute">&times;</button>
    `;

    card.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      selectPlayer("sub", idx);
    });

    card.querySelector(".btn-sub-in").addEventListener("click", (e) => {
      e.stopPropagation();
      subInPlayer(idx);
    });

    card.querySelector(".btn-remove-sub").addEventListener("click", (e) => {
      e.stopPropagation();
      removeSub(idx);
    });

    benchListEl.appendChild(card);
  });
}

function renderAll(skipActiveInput = false) {
  applyKitTheme();
  renderFormationOptions();
  renderSelectedPlayerOptions();
  syncEditorInputs(skipActiveInput);
  renderPitch();
  renderBench();
}

function selectPlayer(type, index) {
  selected = { type, index };
  if (type === "starter") {
    activeStarterIndex = index;
  }
  renderAll();
}

function getPitchPercentFromEvent(e) {
  const rect = pitchEl.getBoundingClientRect();
  const rawX = ((e.clientX - rect.left) / rect.width) * 100;
  const rawY = ((e.clientY - rect.top) / rect.height) * 100;
  return {
    x: Math.round(clamp(rawX, 5.5, 94.5) * 10) / 10,
    y: Math.round(clamp(rawY, 8.5, 91.5) * 10) / 10
  };
}

// =========================================
// Pitch Player Movement (Drag, Click & Keys)
// =========================================
function attachPlayerPointerHandlers(node, idx) {
  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let moved = false;

  node.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.stopPropagation();

    pointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    moved = false;

    selected = { type: "starter", index: idx };
    activeStarterIndex = idx;
    renderAll();

    node.setPointerCapture(pointerId);
  });

  node.addEventListener("pointermove", (e) => {
    if (pointerId === null || e.pointerId !== pointerId) return;
    const dist = Math.hypot(e.clientX - startX, e.clientY - startY);
    if (!moved && dist < 3) return;

    if (!moved) {
      moved = true;
      draggingStarterIndex = idx;
      node.classList.add("dragging");
    }

    const pos = getPitchPercentFromEvent(e);
    state.starters[idx].x = pos.x;
    state.starters[idx].y = pos.y;
    state.starters[idx].updatedAt = Date.now();
    node.style.left = `${pos.x}%`;
    node.style.top = `${pos.y}%`;

    if (!state.isCustom) {
      state.isCustom = true;
      renderFormationOptions();
    }

    broadcastStarterChange(idx, { throttleDrag: true });
  });

  const finishDrag = (e) => {
    if (pointerId === null || e.pointerId !== pointerId) return;
    const wasMoved = moved;
    moved = false;
    draggingStarterIndex = null;
    node.classList.remove("dragging");
    if (node.hasPointerCapture(pointerId)) {
      node.releasePointerCapture(pointerId);
    }
    pointerId = null;
    if (wasMoved) {
      state.starters[idx].updatedAt = Date.now();
      broadcastStarterChange(idx, { throttleDrag: false });
    }
  };

  node.addEventListener("pointerup", finishDrag);
  node.addEventListener("pointercancel", finishDrag);
}

// Clicking or dragging on empty pitch space moves the currently selected pitch player
let pitchPointerId = null;

pitchEl.addEventListener("pointerdown", (e) => {
  if (e.button !== 0 && e.pointerType === "mouse") return;
  if (e.target.closest(".player-node")) return;

  pitchPointerId = e.pointerId;
  pitchEl.setPointerCapture(pitchPointerId);

  if (selected.type !== "starter") {
    selected = { type: "starter", index: activeStarterIndex };
  }

  const targetIdx = selected.index;
  draggingStarterIndex = targetIdx;

  const pos = getPitchPercentFromEvent(e);
  state.starters[targetIdx].x = pos.x;
  state.starters[targetIdx].y = pos.y;
  state.starters[targetIdx].updatedAt = Date.now();
  state.isCustom = true;

  const node = startersLayer.querySelector(`.player-node[data-index="${targetIdx}"]`);
  if (node) {
    node.style.left = `${pos.x}%`;
    node.style.top = `${pos.y}%`;
  }

  renderAll();
  broadcastStarterChange(targetIdx, { throttleDrag: false });
});

pitchEl.addEventListener("pointermove", (e) => {
  if (pitchPointerId === null || e.pointerId !== pitchPointerId) return;
  const targetIdx = selected.type === "starter" ? selected.index : activeStarterIndex;
  const pos = getPitchPercentFromEvent(e);
  state.starters[targetIdx].x = pos.x;
  state.starters[targetIdx].y = pos.y;
  state.starters[targetIdx].updatedAt = Date.now();

  const node = startersLayer.querySelector(`.player-node[data-index="${targetIdx}"]`);
  if (node) {
    node.classList.add("dragging");
    node.style.left = `${pos.x}%`;
    node.style.top = `${pos.y}%`;
  }

  broadcastStarterChange(targetIdx, { throttleDrag: true });
});

const finishPitchMove = (e) => {
  if (pitchPointerId === null || e.pointerId !== pitchPointerId) return;
  const targetIdx = selected.type === "starter" ? selected.index : activeStarterIndex;
  draggingStarterIndex = null;
  const node = startersLayer.querySelector(`.player-node[data-index="${targetIdx}"]`);
  if (node) {
    node.classList.remove("dragging");
  }
  if (pitchEl.hasPointerCapture(pitchPointerId)) {
    pitchEl.releasePointerCapture(pitchPointerId);
  }
  pitchPointerId = null;
  state.starters[targetIdx].updatedAt = Date.now();
  broadcastStarterChange(targetIdx, { throttleDrag: false });
};

pitchEl.addEventListener("pointerup", finishPitchMove);
pitchEl.addEventListener("pointercancel", finishPitchMove);

document.addEventListener("keydown", (e) => {
  const tag = document.activeElement ? document.activeElement.tagName : "";
  if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
  if (selected.type !== "starter") return;

  const step = e.shiftKey ? 4 : 1.5;
  let dx = 0;
  let dy = 0;

  if (e.key === "ArrowLeft") dx = -step;
  else if (e.key === "ArrowRight") dx = step;
  else if (e.key === "ArrowUp") dy = -step;
  else if (e.key === "ArrowDown") dy = step;
  else return;

  e.preventDefault();
  const idx = selected.index;
  const p = state.starters[idx];
  p.x = Math.round(clamp(p.x + dx, 5.5, 94.5) * 10) / 10;
  p.y = Math.round(clamp(p.y + dy, 8.5, 91.5) * 10) / 10;
  p.updatedAt = Date.now();
  state.isCustom = true;

  renderAll();
  broadcastStarterChange(idx, { throttleDrag: false });
});

// =========================================
// Bench & Bottom Controls
// =========================================
function subInPlayer(subIdx) {
  const now = Date.now();
  const starterIdx = activeStarterIndex;
  const outgoing = state.starters[starterIdx];
  const incoming = state.subs[subIdx];

  state.starters[starterIdx] = {
    name: incoming.name,
    number: incoming.number,
    role: incoming.role === "SUB" ? outgoing.role : incoming.role,
    x: outgoing.x,
    y: outgoing.y,
    updatedAt: now
  };

  state.subs[subIdx] = {
    id: incoming.id,
    name: outgoing.name,
    number: outgoing.number,
    role: outgoing.role,
    updatedAt: now
  };

  state.subsListUpdatedAt = now;
  selected = { type: "starter", index: starterIdx };

  renderAll();
  broadcastFullChange();
}

function removeSub(subIdx) {
  state.subs.splice(subIdx, 1);
  state.subsListUpdatedAt = Date.now();

  if (selected.type === "sub") {
    if (state.subs.length === 0) {
      selected = { type: "starter", index: activeStarterIndex };
    } else if (selected.index >= state.subs.length) {
      selected.index = state.subs.length - 1;
    }
  }

  renderAll();
  broadcastFullChange();
}

addSubBtn.addEventListener("click", () => {
  if (state.subs.length >= MAX_SUBS) return;
  const now = Date.now();
  const usedNums = new Set([
    ...state.starters.map((p) => p.number),
    ...state.subs.map((p) => p.number)
  ]);
  let nextNum = 12;
  while (usedNums.has(nextNum) && nextNum < 99) {
    nextNum++;
  }

  const subNumberLabel = state.subs.length + 1;
  state.subs.push({
    id: `sub-${now.toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
    name: `Sub ${subNumberLabel}`,
    number: nextNum,
    role: "SUB",
    updatedAt: now
  });
  state.subsListUpdatedAt = now;

  selected = { type: "sub", index: state.subs.length - 1 };
  renderAll();
  broadcastFullChange();

  playerNameInput.focus();
  playerNameInput.select();
});

function applyFormationCoordinates(formationKey) {
  const now = Date.now();
  const template = FORMATIONS[formationKey];
  state.starters.forEach((player, idx) => {
    player.x = template[idx].x;
    player.y = template[idx].y;
    player.role = template[idx].role;
    player.updatedAt = now;
  });
  state.isCustom = false;
  state.formationUpdatedAt = now;
}

formationSelect.addEventListener("change", (e) => {
  const newFormation = e.target.value;
  if (!FORMATIONS[newFormation]) return;
  state.formation = newFormation;
  applyFormationCoordinates(newFormation);
  renderAll();
  broadcastFullChange();
});

resetShapeBtn.addEventListener("click", () => {
  applyFormationCoordinates(state.formation);
  renderAll();
  broadcastFullChange();
});

selectedPlayerSelect.addEventListener("change", (e) => {
  const [type, rawIdx] = e.target.value.split(":");
  const index = parseInt(rawIdx, 10);
  if ((type === "starter" || type === "sub") && !Number.isNaN(index)) {
    selectPlayer(type, index);
  }
});

playerNameInput.addEventListener("input", (e) => {
  const player = getSelectedPlayer();
  player.name = e.target.value.trim() ? e.target.value : "Player";
  player.updatedAt = Date.now();
  renderAll(true);

  if (selected.type === "starter") {
    broadcastStarterChange(selected.index);
  } else {
    broadcastSubEdit(selected.index);
  }
});

playerNameInput.addEventListener("blur", () => {
  const player = getSelectedPlayer();
  const trimmed = player.name.trim() || "Player";
  if (trimmed !== player.name || playerNameInput.value !== trimmed) {
    player.name = trimmed;
    player.updatedAt = Date.now();
    playerNameInput.value = trimmed;
    renderAll();
    if (selected.type === "starter") {
      broadcastStarterChange(selected.index);
    } else {
      broadcastSubEdit(selected.index);
    }
  }
});

function setJerseyNumber(newVal, skipActiveInput = false) {
  const clamped = clamp(newVal, 1, 99);
  const player = getSelectedPlayer();
  player.number = clamped;
  player.updatedAt = Date.now();
  renderAll(skipActiveInput);

  if (selected.type === "starter") {
    broadcastStarterChange(selected.index);
  } else {
    broadcastSubEdit(selected.index);
  }
}

jerseyNumberInput.addEventListener("input", (e) => {
  const parsed = parseInt(e.target.value, 10);
  if (!Number.isNaN(parsed)) {
    setJerseyNumber(parsed, true);
  }
});

jerseyNumberInput.addEventListener("blur", () => {
  const parsed = parseInt(jerseyNumberInput.value, 10);
  setJerseyNumber(Number.isNaN(parsed) ? 1 : parsed, false);
});

numDecBtn.addEventListener("click", () => {
  const player = getSelectedPlayer();
  setJerseyNumber(player.number - 1, false);
});

numIncBtn.addEventListener("click", () => {
  const player = getSelectedPlayer();
  setJerseyNumber(player.number + 1, false);
});

kitColorSelect.addEventListener("change", (e) => {
  if (KIT_COLORS[e.target.value]) {
    state.kitName = e.target.value;
    state.kitUpdatedAt = Date.now();
    renderAll();
    broadcastFullChange();
  }
});

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));
}

function escapeAttr(str) {
  return escapeHtml(str);
}

// =========================================
// Initialize App & Real-Time Room Sync
// =========================================
renderKitOptions();
renderAll();
setupLocalTabSync();
connectMqttRoom();
