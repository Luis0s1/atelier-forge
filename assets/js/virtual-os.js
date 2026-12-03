(function () {
  const ZipForge = (() => {
    const crcTable = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      crcTable[i] = c >>> 0;
    }
    function crc32(buf) {
      let crc = 0xffffffff;
      for (let i = 0; i < buf.length; i++) crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
      return (crc ^ 0xffffffff) >>> 0;
    }
    function createZipBlob(fileMap) {
      const enc = new TextEncoder();
      const entries = Object.entries(fileMap).map(([name, content]) => {
        const nameBytes = enc.encode(name);
        const dataBytes = content instanceof Uint8Array ? content : enc.encode(String(content));
        return { nameBytes, dataBytes, crc: crc32(dataBytes) };
      });
      const parts = [];
      const central = [];
      let offset = 0;
      for (const e of entries) {
        const lh = new ArrayBuffer(30);
        const lv = new DataView(lh);
        lv.setUint32(0, 0x04034b50, true);
        lv.setUint16(4, 20, true);
        lv.setUint16(6, 0x0800, true);
        lv.setUint16(8, 0, true);
        lv.setUint32(14, e.crc, true);
        lv.setUint32(18, e.dataBytes.length, true);
        lv.setUint32(22, e.dataBytes.length, true);
        lv.setUint16(26, e.nameBytes.length, true);
        parts.push(new Uint8Array(lh), e.nameBytes, e.dataBytes);

        const ch = new ArrayBuffer(46);
        const cv = new DataView(ch);
        cv.setUint32(0, 0x02014b50, true);
        cv.setUint16(4, 20, true);
        cv.setUint16(6, 20, true);
        cv.setUint16(8, 0x0800, true);
        cv.setUint16(10, 0, true);
        cv.setUint32(16, e.crc, true);
        cv.setUint32(20, e.dataBytes.length, true);
        cv.setUint32(24, e.dataBytes.length, true);
        cv.setUint16(28, e.nameBytes.length, true);
        cv.setUint32(42, offset, true);
        central.push(new Uint8Array(ch), e.nameBytes);
        offset += 30 + e.nameBytes.length + e.dataBytes.length;
      }
      const cdOffset = offset;
      let cdSize = 0;
      for (const c of central) { parts.push(c); cdSize += c.length; }
      const eocd = new ArrayBuffer(22);
      const ev = new DataView(eocd);
      ev.setUint32(0, 0x06054b50, true);
      ev.setUint16(8, entries.length, true);
      ev.setUint16(10, entries.length, true);
      ev.setUint32(12, cdSize, true);
      ev.setUint32(16, cdOffset, true);
      parts.push(new Uint8Array(eocd));
      return new Blob(parts, { type: "application/zip" });
    }
    async function extractZipFile(file) {
      const buf = new Uint8Array(await file.arrayBuffer());
      const view = new DataView(buf.buffer);
      const dec = new TextDecoder();
      const out = {};
      let i = 0;
      while (i + 30 <= buf.length) {
        if (view.getUint32(i, true) !== 0x04034b50) break;
        const compMethod = view.getUint16(i + 8, true);
        const compSize = view.getUint32(i + 18, true);
        const nameLen = view.getUint16(i + 26, true);
        const extraLen = view.getUint16(i + 28, true);
        const name = dec.decode(buf.slice(i + 30, i + 30 + nameLen));
        const dataStart = i + 30 + nameLen + extraLen;
        const rawData = buf.slice(dataStart, dataStart + compSize);
        if (!name.endsWith("/")) {
          if (compMethod === 0) {
            out[name] = dec.decode(rawData);
          } else if (compMethod === 8 && typeof DecompressionStream !== "undefined") {
            const ds = new DecompressionStream("deflate-raw");
            const writer = ds.writable.getWriter();
            writer.write(rawData);
            writer.close();
            const decompressed = await new Response(ds.readable).arrayBuffer();
            out[name] = dec.decode(decompressed);
          }
        }
        i = dataStart + compSize;
      }
      return out;
    }
    return { createZipBlob, extractZipFile };
  })();

  function detectHardwareCapability() {
    const cores = navigator.hardwareConcurrency || 4;
    const ram = navigator.deviceMemory || 4;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let gpuTier = "high";
    let gpuName = "GPU Padrão";
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) {
        gpuTier = "low";
      } else {
        const dbg = gl.getExtension("WEBGL_debug_renderer_info");
        if (dbg) {
          gpuName = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || gpuName;
          if (/swiftshader|llvmpipe|software|mali-400|adreno 3/i.test(gpuName)) gpuTier = "low";
        }
      }
    } catch {
      gpuTier = "medium";
    }
    const isWeak = reducedMotion || gpuTier === "low" || (cores <= 2 && ram <= 2);
    return { isWeak, cores, ram, gpuName, reducedMotion };
  }

  const hwInfo = detectHardwareCapability();
  let is3DEnabled = !hwInfo.isWeak;
  let animEnabled = !hwInfo.reducedMotion;
  let screensPowered = true;
  let expandedDevice = null;
  let isFlipped360 = false;

  const DEFAULT_APPS = [
    { id: "browser", name: "Navegador", icon: "🌐", kind: "url", url: "https://www.google.com/webhp?igu=1", system: true },
    { id: "playhub", name: "PlayHub", icon: "🎮", kind: "url", url: "https://luis0s1.github.io/playhub/", system: true },
    { id: "xadra", name: "Xadra", icon: "♟️", kind: "url", url: "https://luis0s1.github.io/xadra-chess-web/", system: true },
    { id: "pulsechat", name: "PulseChat", icon: "💬", kind: "url", url: "https://luis0s1.github.io/pulsechat/", system: true },
    { id: "camera", name: "Câmera", icon: "📷", kind: "builtin", builtin: "camera", system: true },
    { id: "audio", name: "Áudio", icon: "🎙️", kind: "builtin", builtin: "audio", system: true },
    { id: "maps", name: "Mapas", icon: "🗺️", kind: "builtin", builtin: "maps", system: true },
    { id: "gallery", name: "Galeria", icon: "🖼️", kind: "builtin", builtin: "gallery", system: true },
    { id: "files", name: "Arquivos", icon: "📁", kind: "builtin", builtin: "files", system: true },
    { id: "trash", name: "Lixeira", icon: "🗑️", kind: "builtin", builtin: "trash", system: true },
    { id: "studio", name: "Criar App", icon: "🛠️", kind: "builtin", builtin: "studio", system: true },
    { id: "settings", name: "Ajustes", icon: "⚙️", kind: "builtin", builtin: "settings", system: true }
  ];

  let customApps = [];
  let hiddenSystemIds = [];
  let mediaItems = [];
  let trashItems = [];

  function canSaveLocal() {
    try { return localStorage.getItem("af_consent_cache") === "1"; } catch { return false; }
  }
  function persistOSState() {
    if (!canSaveLocal()) return;
    try {
      localStorage.setItem("af_os_custom_apps", JSON.stringify(customApps));
      localStorage.setItem("af_os_hidden_sys", JSON.stringify(hiddenSystemIds));
      localStorage.setItem("af_os_trash", JSON.stringify(trashItems));
    } catch {}
  }
  function loadOSState() {
    if (!canSaveLocal()) return;
    try {
      const ca = localStorage.getItem("af_os_custom_apps");
      const hs = localStorage.getItem("af_os_hidden_sys");
      const tr = localStorage.getItem("af_os_trash");
      if (ca) customApps = JSON.parse(ca);
      if (hs) hiddenSystemIds = JSON.parse(hs);
      if (tr) trashItems = JSON.parse(tr);
    } catch {}
  }
  loadOSState();

  function getActiveApps() {
    const sys = DEFAULT_APPS.filter((a) => !hiddenSystemIds.includes(a.id));
    return [...sys, ...customApps];
  }

  const activeStreams = { pc: null, mob: null };
  const activeRecorders = { pc: null, mob: null };

  function stopHardwareStreams(target) {
    const targets = target ? [target] : ["pc", "mob"];
    for (const t of targets) {
      if (activeRecorders[t] && activeRecorders[t].state !== "inactive") {
        try { activeRecorders[t].stop(); } catch {}
      }
      activeRecorders[t] = null;
      if (activeStreams[t]) {
        activeStreams[t].getTracks().forEach((track) => {
          try { track.stop(); } catch {}
        });
        activeStreams[t] = null;
      }
    }
  }

  window.addEventListener("pagehide", () => stopHardwareStreams());
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopHardwareStreams();
  });

  const hwBar = document.getElementById("hw-optimize-bar");
  const hwMsg = document.getElementById("hw-optimize-msg");
  const btnForce3D = document.getElementById("btn-force-enable-3d");

  function showSystemNotice(text, showEnableBtn = false) {
    if (!hwBar || !hwMsg) return;
    hwMsg.textContent = text;
    if (btnForce3D) btnForce3D.hidden = !showEnableBtn;
    hwBar.hidden = false;
  }

  if (hwInfo.isWeak) {
    showSystemNotice(`⚡ Modo Leve ativado automaticamente neste dispositivo (${hwInfo.gpuName}).`, true);
  }

  document.getElementById("btn-dismiss-hw-bar")?.addEventListener("click", () => { if (hwBar) hwBar.hidden = true; });
  btnForce3D?.addEventListener("click", () => {
    is3DEnabled = true;
    syncPowerButtons();
    if (hwBar) hwBar.hidden = true;
  });

  function syncPowerButtons() {
    const b1 = document.getElementById("btn-3d-mode-toggle");
    const b2 = document.getElementById("btn-stage-3d-inline");
    const bAnim = document.getElementById("btn-anim-toggle");
    const bScreen = document.getElementById("btn-devices-screen-power");
    if (b1) b1.textContent = is3DEnabled ? "3D: Ativo" : "3D: Leve";
    if (b2) b2.textContent = is3DEnabled ? "Modo 3D: Ativo" : "Modo 3D: Leve";
    if (bAnim) bAnim.textContent = animEnabled ? "Ligadas" : "Economia";
    if (bScreen) bScreen.textContent = screensPowered ? "Desligar Tela" : "Ligar Tela";
    document.body.classList.toggle("anim-paused", !animEnabled);
  }

  function toggle3DMode(manual = false) {
    is3DEnabled = !is3DEnabled;
    syncPowerButtons();
    if (!is3DEnabled && manual) {
      showSystemNotice("🔋 Modo Economia 3D ativado manualmente. As animações volumétricas foram pausadas.", true);
    }
  }

  document.getElementById("btn-3d-mode-toggle")?.addEventListener("click", () => toggle3DMode(true));
  document.getElementById("btn-stage-3d-inline")?.addEventListener("click", () => toggle3DMode(true));

  document.getElementById("btn-anim-toggle")?.addEventListener("click", () => {
    animEnabled = !animEnabled;
    syncPowerButtons();
    if (!animEnabled) {
      showSystemNotice("🔋 Modo de Economia de Animação ativado. Transições pesadas pausadas.", false);
    }
  });

  function setDevicesScreenPower(on) {
    screensPowered = on;
    syncPowerButtons();
    if (!on) stopHardwareStreams();
    ["pc", "mob"].forEach((t) => {
      const st = document.getElementById(`${t}-standby-screen`);
      if (st) st.hidden = on;
    });
  }
  document.getElementById("btn-devices-screen-power")?.addEventListener("click", () => setDevicesScreenPower(!screensPowered));
  ["pc", "mob"].forEach((t) => {
    document.getElementById(`${t}-standby-screen`)?.addEventListener("click", () => setDevicesScreenPower(true));
  });

  const stageSection = document.getElementById("stage-3d");
  const btnStagePower = document.getElementById("btn-toggle-stage-power");
  function setStageEnabled(enabled) {
    if (!stageSection) return;
    stageSection.classList.toggle("stage-disabled", !enabled);
    if (!enabled) {
      exitExpandedMode();
      stopHardwareStreams();
    }
    if (btnStagePower) btnStagePower.textContent = enabled ? "Palco 3D: Ativo" : "Palco 3D: Apagado";
  }
  btnStagePower?.addEventListener("click", () => setStageEnabled(stageSection.classList.contains("stage-disabled")));
  document.getElementById("btn-disable-stage-inline")?.addEventListener("click", () => setStageEnabled(false));
  document.getElementById("btn-cfg-disable-stage")?.addEventListener("click", () => setStageEnabled(false));

  const gearBtn = document.getElementById("btn-global-gear");
  const gearPop = document.getElementById("global-config-popover");
  gearBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const next = gearPop.hidden;
    gearPop.hidden = !next;
    gearBtn.setAttribute("aria-expanded", String(next));
  });
  document.addEventListener("click", (e) => {
    if (gearPop && !gearPop.hidden && !gearPop.contains(e.target) && e.target !== gearBtn) {
      gearPop.hidden = true;
      gearBtn?.setAttribute("aria-expanded", "false");
    }
  });

  /* ==========================================================================
     MODO TELA CHEIA (.expanded) — 100% DA TELA NO PC E RETRATO NO CELULAR
     ========================================================================== */
  const laptopWrap = document.getElementById("laptop-3d-wrap");
  const phoneWrap = document.getElementById("phone-3d-wrap");
  const dockBar = document.getElementById("expanded-dock-bar");
  const dockTitle = document.getElementById("expanded-dock-title");
  const outsideBackdrop = document.getElementById("expanded-outside-backdrop");

  function exitExpandedMode() {
    expandedDevice = null;
    laptopWrap?.classList.remove("expanded");
    phoneWrap?.classList.remove("expanded");
    document.body.classList.remove("os-device-expanded");
    if (dockBar) dockBar.hidden = true;
    if (outsideBackdrop) outsideBackdrop.hidden = true;
    applyScrollChoreography();
  }

  function enterExpandedMode(device) {
    if (expandedDevice === device) {
      exitExpandedMode();
      return;
    }
    expandedDevice = device;
    if (laptopWrap) {
      laptopWrap.style.transform = "";
      laptopWrap.classList.toggle("expanded", device === "pc");
    }
    if (phoneWrap) {
      phoneWrap.style.transform = "";
      phoneWrap.classList.toggle("expanded", device === "mob");
    }
    if (laptopRig) laptopRig.style.transform = "";
    if (phoneRig) phoneRig.style.transform = "";
    document.body.classList.add("os-device-expanded");
    if (outsideBackdrop) outsideBackdrop.hidden = false;
    if (dockBar) {
      dockBar.hidden = false;
      if (dockTitle) {
        dockTitle.textContent = device === "pc"
          ? "💻 Notebook 3D em Tela Cheia"
          : "📱 Celular 3D em Tela Cheia";
      }
    }
  }

  document.getElementById("btn-expand-laptop")?.addEventListener("click", () => enterExpandedMode("pc"));
  document.getElementById("btn-expand-phone")?.addEventListener("click", () => enterExpandedMode("mob"));
  document.getElementById("dock-exit-expand")?.addEventListener("click", exitExpandedMode);
  document.getElementById("dock-switch-device")?.addEventListener("click", () => {
    enterExpandedMode(expandedDevice === "pc" ? "mob" : "pc");
  });
  outsideBackdrop?.addEventListener("click", exitExpandedMode);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && expandedDevice) exitExpandedMode();
  });

  function attachSafeVerticalResize(handleId, cssVarName, minH, maxH) {
    const handle = document.getElementById(handleId);
    if (!handle) return;

    handle.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      const startY = e.clientY;
      const currentVal = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(cssVarName)) || minH;
      handle.setPointerCapture(e.pointerId);

      const onMove = (ev) => {
        const delta = ev.clientY - startY;
        const viewportCap = Math.max(minH + 40, window.innerHeight - 165);
        const clamped = Math.max(minH, Math.min(Math.min(maxH, viewportCap), currentVal + delta));
        document.documentElement.style.setProperty(cssVarName, `${Math.round(clamped)}px`);
      };
      const onUp = () => {
        handle.removeEventListener("pointermove", onMove);
        handle.removeEventListener("pointerup", onUp);
      };
      handle.addEventListener("pointermove", onMove);
      handle.addEventListener("pointerup", onUp);
    });
  }

  attachSafeVerticalResize("pc-resize-handle", "--pc-screen-h", 215, 480);
  attachSafeVerticalResize("mob-resize-handle", "--mob-screen-h", 360, 620);

  const laptopRig = document.getElementById("laptop-3d-body");
  const phoneRig = document.getElementById("phone-3d-card");
  const phaseLabel = document.getElementById("stage-phase-label");
  let orbitFinishedPaused = false;

  function applyScrollChoreography() {
    if (expandedDevice) return;
    if (!is3DEnabled || !animEnabled || window.innerWidth <= 640) {
      if (laptopWrap) laptopWrap.style.transform = "";
      if (phoneWrap) phoneWrap.style.transform = "";
      if (laptopRig) laptopRig.style.transform = isFlipped360 ? "rotateY(180deg)" : "";
      if (phoneRig) phoneRig.style.transform = isFlipped360 ? "rotateY(180deg)" : "";
      return;
    }
    if (!stageSection) return;
    const rect = stageSection.getBoundingClientRect();
    const totalScroll = Math.max(1, stageSection.offsetHeight - window.innerHeight);
    const progress = Math.max(0, Math.min(1, -rect.top / totalScroll));

    if (progress >= 0.98 && !orbitFinishedPaused) {
      orbitFinishedPaused = true;
      if (phaseLabel) phaseLabel.textContent = "FASE 4/4 · ANIMAÇÃO CONCLUÍDA (MODO LEVE ESTABILIZADO)";
    } else if (progress < 0.95) {
      orbitFinishedPaused = false;
    }

    const baseFlip = isFlipped360 ? 180 : 0;
    const pcRotY = baseFlip + Math.sin(progress * Math.PI) * 14 - 6 * (1 - progress);
    const pcRotX = (1 - progress) * 8;
    const mobRotY = baseFlip - Math.sin(progress * Math.PI) * 18 + 8 * (1 - progress);
    const mobTransX = Math.sin(progress * Math.PI) * -28;

    if (laptopRig) laptopRig.style.transform = `rotateX(${pcRotX.toFixed(1)}deg) rotateY(${pcRotY.toFixed(1)}deg)`;
    if (phoneRig) phoneRig.style.transform = `translateX(${mobTransX.toFixed(1)}px) rotateY(${mobRotY.toFixed(1)}deg)`;

    if (phaseLabel && !orbitFinishedPaused) {
      if (progress < 0.33) phaseLabel.textContent = "FASE 1/4 · NOTEBOOK & CELULAR 3D EM ÓRBITA";
      else if (progress < 0.66) phaseLabel.textContent = "FASE 2/4 · PROFUNDIDADE VOLUMÉTRICA & FRENTE/VERSO";
      else phaseLabel.textContent = "FASE 3/4 · ALINHAMENTO INTERATIVO DO SISTEMA";
    }
  }

  window.addEventListener("scroll", applyScrollChoreography, { passive: true });
  document.getElementById("btn-flip-devices")?.addEventListener("click", () => {
    isFlipped360 = !isFlipped360;
    applyScrollChoreography();
  });
  document.getElementById("btn-replay-orbit")?.addEventListener("click", () => {
    orbitFinishedPaused = false;
    stageSection?.scrollIntoView({ behavior: "smooth" });
  });

  let contextTargetApp = null;
  const ctxModal = document.getElementById("modal-app-context");

  function openAppContextMenu(app) {
    contextTargetApp = app;
    const title = document.getElementById("ctx-app-title");
    if (title) title.textContent = `${app.name} — Opções`;
    const btnEdit = document.getElementById("ctx-btn-edit");
    const btnExp = document.getElementById("ctx-btn-export");
    if (btnEdit) btnEdit.hidden = !!app.system;
    if (btnExp) btnExp.hidden = app.kind !== "code";
    if (ctxModal) ctxModal.hidden = false;
  }

  document.getElementById("close-app-context")?.addEventListener("click", () => { if (ctxModal) ctxModal.hidden = true; });
  document.getElementById("ctx-btn-open")?.addEventListener("click", () => {
    if (ctxModal) ctxModal.hidden = true;
    if (contextTargetApp) launchApp("pc", contextTargetApp);
  });
  document.getElementById("ctx-btn-edit")?.addEventListener("click", () => {
    if (ctxModal) ctxModal.hidden = true;
    if (contextTargetApp) openStudioModal(contextTargetApp);
  });
  document.getElementById("ctx-btn-export")?.addEventListener("click", () => {
    if (ctxModal) ctxModal.hidden = true;
    if (contextTargetApp && contextTargetApp.kind === "code") exportAppAsZip(contextTargetApp);
  });
  document.getElementById("ctx-btn-delete")?.addEventListener("click", () => {
    if (ctxModal) ctxModal.hidden = true;
    if (!contextTargetApp) return;
    askDoubleConfirm(`Mover "${contextTargetApp.name}" para a Lixeira?`, () => {
      if (contextTargetApp.system) {
        if (!hiddenSystemIds.includes(contextTargetApp.id)) hiddenSystemIds.push(contextTargetApp.id);
      } else {
        customApps = customApps.filter((a) => a.id !== contextTargetApp.id);
      }
      trashItems.unshift({
        id: "tr_" + Date.now(),
        itemType: "app",
        payload: contextTargetApp,
        deletedAt: new Date().toLocaleTimeString()
      });
      persistOSState();
      renderAllHomeGrids();
    });
  });

  function renderAppIconHtml(iconStr) {
    const trimmed = (iconStr || "📦").trim();
    if (trimmed.startsWith("<svg")) return trimmed;
    return trimmed;
  }

  function renderHomeGrid(target) {
    const grid = document.getElementById(target === "pc" ? "pc-app-grid" : "mob-home-grid");
    if (!grid) return;
    const apps = getActiveApps();
    grid.innerHTML = "";

    apps.forEach((app) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "os-app-icon";
      btn.innerHTML = `<span class="ico">${renderAppIconHtml(app.icon)}</span><span>${app.name}</span>`;

      let pressTimer = null;
      let longPressed = false;

      btn.addEventListener("pointerdown", (e) => {
        if (e.button === 2) return;
        longPressed = false;
        pressTimer = setTimeout(() => {
          longPressed = true;
          openAppContextMenu(app);
        }, 520);
      });
      btn.addEventListener("pointerup", () => clearTimeout(pressTimer));
      btn.addEventListener("pointerleave", () => clearTimeout(pressTimer));
      btn.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        openAppContextMenu(app);
      });
      btn.addEventListener("click", () => {
        if (longPressed) return;
        launchApp(target, app);
      });
      grid.appendChild(btn);
    });

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "os-app-icon is-add-btn";
    addBtn.innerHTML = `<span class="ico">➕</span><span>Adicionar</span>`;
    addBtn.addEventListener("click", () => openStudioModal(null));
    grid.appendChild(addBtn);
  }

  function renderAllHomeGrids() {
    renderHomeGrid("pc");
    renderHomeGrid("mob");
  }

  const confirmModal = document.getElementById("modal-double-confirm");
  const confirmMsg = document.getElementById("confirm-modal-msg");
  let pendingConfirmCb = null;

  function askDoubleConfirm(message, onConfirm) {
    if (confirmMsg) confirmMsg.textContent = message;
    pendingConfirmCb = onConfirm;
    if (confirmModal) confirmModal.hidden = false;
  }

  document.getElementById("btn-confirm-cancel")?.addEventListener("click", () => {
    pendingConfirmCb = null;
    if (confirmModal) confirmModal.hidden = true;
  });
  document.getElementById("close-double-confirm")?.addEventListener("click", () => {
    pendingConfirmCb = null;
    if (confirmModal) confirmModal.hidden = true;
  });
  document.getElementById("btn-confirm-proceed")?.addEventListener("click", () => {
    if (confirmModal) confirmModal.hidden = true;
    if (typeof pendingConfirmCb === "function") pendingConfirmCb();
    pendingConfirmCb = null;
  });

  /* ==========================================================================
     ABERTURA E FECHAMENTO DE APPS (100% DA ALTURA DA TELA SEM FAIXA VAZIA)
     ========================================================================== */
  function closeAppView(target) {
    stopHardwareStreams(target);
    const view = document.getElementById(`${target}-app-view`);
    const home = document.getElementById(target === "pc" ? "pc-desktop-home" : "mob-home-grid");
    const screenArea = document.getElementById(`${target}-screen-area`);
    if (screenArea) screenArea.classList.remove("has-active-app");
    if (view) {
      view.innerHTML = "";
      view.hidden = true;
    }
    if (home) home.hidden = false;
  }

  function normalizeSearchOrUrl(raw) {
    const q = (raw || "").trim();
    if (!q) return "https://www.google.com/webhp?igu=1";
    if (/^https?:\/\//i.test(q)) return q;
    if (q.includes(".") && !q.includes(" ")) return "https://" + q;
    return `https://www.google.com/search?igu=1&q=${encodeURIComponent(q)}`;
  }

  function buildCodeAppSrcDoc(app) {
    const filesMap = app.files || {};
    const activeFiles = Object.entries(filesMap).filter(([, f]) => f.active !== false);
    const htmlEntry = activeFiles.find(([name]) => name.endsWith(".html"));
    const cssParts = activeFiles.filter(([name]) => name.endsWith(".css")).map(([, f]) => f.content).join("\n");
    const jsParts = activeFiles.filter(([name]) => name.endsWith(".js")).map(([, f]) => f.content).join("\n");
    const bodyHtml = htmlEntry ? htmlEntry[1].content : `<div style="padding:16px;font-family:sans-serif;color:#fff;"><h2>${app.name}</h2><p>App criado no Atelier Forge Studio.</p></div>`;

    return `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;padding:0;width:100%;height:100%;background:#09090B;color:#FAFAFA;font-family:system-ui,sans-serif;}${cssParts}</style></head><body>${bodyHtml}<script>${jsParts}<\/script></body></html>`;
  }

  function launchApp(target, app) {
    stopHardwareStreams(target);
    const view = document.getElementById(`${target}-app-view`);
    const home = document.getElementById(target === "pc" ? "pc-desktop-home" : "mob-home-grid");
    const screenArea = document.getElementById(`${target}-screen-area`);
    const urlInput = document.getElementById(`${target}-url-input`);
    if (!view || !home) return;

    home.hidden = true;
    view.hidden = false;
    if (screenArea) screenArea.classList.add("has-active-app");

    if (app.kind === "url") {
      const finalUrl = normalizeSearchOrUrl(app.url);
      if (urlInput) urlInput.value = finalUrl;
      view.innerHTML = `
        <div class="app-subbar">
          <span>🌐 ${app.name}</span>
          <div style="display:flex;gap:4px;">
            <a href="${finalUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="padding:2px 6px;font-size:10px;">Abrir Aba ↗</a>
            <button type="button" class="btn btn-danger btn-sm js-close-inner" style="padding:2px 6px;font-size:10px;">✕</button>
          </div>
        </div>
        <div class="os-iframe-stage">
          <iframe class="app-iframe-full" src="${finalUrl}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups"></iframe>
        </div>
      `;
    } else if (app.kind === "code") {
      if (urlInput) urlInput.value = `app://${app.id}`;
      const srcDoc = buildCodeAppSrcDoc(app);
      view.innerHTML = `
        <div class="app-subbar">
          <span>⚡ ${app.name}</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-secondary btn-sm js-edit-running" style="padding:2px 6px;font-size:10px;">✏️ Editar</button>
            <button type="button" class="btn btn-danger btn-sm js-close-inner" style="padding:2px 6px;font-size:10px;">✕</button>
          </div>
        </div>
        <div class="os-iframe-stage">
          <iframe class="app-iframe-full" sandbox="allow-scripts"></iframe>
        </div>
      `;
      const ifr = view.querySelector("iframe");
      if (ifr) ifr.srcdoc = srcDoc;
      view.querySelector(".js-edit-running")?.addEventListener("click", () => openStudioModal(app));
    } else if (app.builtin === "camera") {
      renderCameraApp(target, view);
    } else if (app.builtin === "audio") {
      renderAudioApp(target, view);
    } else if (app.builtin === "maps") {
      renderMapsApp(target, view);
    } else if (app.builtin === "gallery") {
      renderGalleryApp(target, view);
    } else if (app.builtin === "files") {
      renderFilesApp(target, view);
    } else if (app.builtin === "trash") {
      renderTrashApp(target, view);
    } else if (app.builtin === "studio") {
      closeAppView(target);
      openStudioModal(null);
      return;
    } else if (app.builtin === "settings") {
      renderSettingsApp(target, view);
    }

    view.querySelector(".js-close-inner")?.addEventListener("click", () => closeAppView(target));
  }

  function renderCameraApp(target, view) {
    view.innerHTML = `
      <div class="app-subbar">
        <span>📷 Câmera (Desliga ao sair)</span>
        <button type="button" class="btn btn-danger btn-sm js-close-inner" style="padding:2px 6px;font-size:10px;">✕ Fechar</button>
      </div>
      <div class="app-body-scroll" style="display:flex;flex-direction:column;gap:8px;align-items:center;">
        <video id="${target}-cam-video" autoplay playsinline muted style="width:100%;max-height:220px;background:#000;border-radius:10px;object-fit:cover;"></video>
        <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;">
          <button type="button" class="btn btn-primary btn-sm" id="${target}-cam-start">▶ Ligar Câmera</button>
          <button type="button" class="btn btn-secondary btn-sm" id="${target}-cam-snap" disabled>📸 Foto</button>
          <button type="button" class="btn btn-secondary btn-sm" id="${target}-cam-rec" disabled>⏺ Gravar Vídeo</button>
          <button type="button" class="btn btn-danger btn-sm" id="${target}-cam-stop" disabled>⏹ Desligar</button>
        </div>
        <small id="${target}-cam-status" style="color:var(--muted);">Câmera desligada em segundo plano por segurança.</small>
      </div>
    `;
    const vid = document.getElementById(`${target}-cam-video`);
    const st = document.getElementById(`${target}-cam-status`);
    const btnStart = document.getElementById(`${target}-cam-start`);
    const btnSnap = document.getElementById(`${target}-cam-snap`);
    const btnRec = document.getElementById(`${target}-cam-rec`);
    const btnStop = document.getElementById(`${target}-cam-stop`);

    btnStart?.addEventListener("click", async () => {
      try {
        stopHardwareStreams(target);
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        activeStreams[target] = stream;
        if (vid) vid.srcObject = stream;
        if (st) st.textContent = "🟢 Câmera ativa apenas nesta janela.";
        btnSnap.disabled = false;
        btnRec.disabled = false;
        btnStop.disabled = false;
      } catch {
        if (st) st.textContent = "⚠️ Permissão negada ou câmera indisponível.";
      }
    });

    btnSnap?.addEventListener("click", () => {
      if (!vid || !vid.videoWidth) return;
      const c = document.createElement("canvas");
      c.width = vid.videoWidth;
      c.height = vid.videoHeight;
      c.getContext("2d").drawImage(vid, 0, 0);
      mediaItems.unshift({
        id: "m_" + Date.now(),
        type: "photo",
        name: `Foto_${new Date().toLocaleTimeString().replace(/:/g, "-")}.png`,
        dataUrl: c.toDataURL("image/png"),
        createdAt: new Date().toLocaleTimeString()
      });
      if (st) st.textContent = "✅ Foto salva na Galeria e em Arquivos!";
    });

    btnRec?.addEventListener("click", () => {
      const stream = activeStreams[target];
      if (!stream) return;
      if (activeRecorders[target] && activeRecorders[target].state === "recording") {
        activeRecorders[target].stop();
        btnRec.textContent = "⏺ Gravar Vídeo";
        return;
      }
      const chunks = [];
      const mr = new MediaRecorder(stream);
      activeRecorders[target] = mr;
      mr.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
      mr.onstop = () => {
        const blob = new Blob(chunks, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        mediaItems.unshift({
          id: "m_" + Date.now(),
          type: "video",
          name: `Video_${new Date().toLocaleTimeString().replace(/:/g, "-")}.webm`,
          dataUrl: url,
          createdAt: new Date().toLocaleTimeString()
        });
        if (st) st.textContent = "✅ Vídeo salvo na Galeria e em Arquivos!";
      };
      mr.start();
      btnRec.textContent = "⏹ Parar Gravação";
      if (st) st.textContent = "🔴 Gravando vídeo...";
    });

    btnStop?.addEventListener("click", () => {
      stopHardwareStreams(target);
      if (vid) vid.srcObject = null;
      btnSnap.disabled = true;
      btnRec.disabled = true;
      btnStop.disabled = true;
      if (st) st.textContent = "Câmera desligada completamente.";
    });
  }

  function renderAudioApp(target, view) {
    view.innerHTML = `
      <div class="app-subbar">
        <span>🎙️ Gravador de Áudio</span>
        <button type="button" class="btn btn-danger btn-sm js-close-inner" style="padding:2px 6px;font-size:10px;">✕ Fechar</button>
      </div>
      <div class="app-body-scroll" style="display:flex;flex-direction:column;gap:10px;align-items:center;justify-content:center;">
        <div style="font-size:28px;">🎙️</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" id="${target}-aud-rec">⏺ Gravar Áudio</button>
          <button type="button" class="btn btn-danger btn-sm" id="${target}-aud-stop" disabled>⏹ Parar &amp; Salvar</button>
        </div>
        <small id="${target}-aud-status" style="color:var(--muted);">Microfone desativado até você clicar em gravar.</small>
      </div>
    `;
    const btnRec = document.getElementById(`${target}-aud-rec`);
    const btnStop = document.getElementById(`${target}-aud-stop`);
    const st = document.getElementById(`${target}-aud-status`);

    btnRec?.addEventListener("click", async () => {
      try {
        stopHardwareStreams(target);
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        activeStreams[target] = stream;
        const chunks = [];
        const mr = new MediaRecorder(stream);
        activeRecorders[target] = mr;
        mr.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
        mr.onstop = () => {
          const blob = new Blob(chunks, { type: "audio/webm" });
          const url = URL.createObjectURL(blob);
          mediaItems.unshift({
            id: "m_" + Date.now(),
            type: "audio",
            name: `Audio_${new Date().toLocaleTimeString().replace(/:/g, "-")}.webm`,
            dataUrl: url,
            createdAt: new Date().toLocaleTimeString()
          });
          stopHardwareStreams(target);
          if (st) st.textContent = "✅ Áudio salvo em Arquivos e microfone desligado!";
        };
        mr.start();
        btnRec.disabled = true;
        btnStop.disabled = false;
        if (st) st.textContent = "🔴 Gravando áudio...";
      } catch {
        if (st) st.textContent = "⚠️ Permissão de microfone negada ou indisponível.";
      }
    });

    btnStop?.addEventListener("click", () => {
      if (activeRecorders[target] && activeRecorders[target].state === "recording") {
        activeRecorders[target].stop();
      }
      btnRec.disabled = false;
      btnStop.disabled = true;
    });
  }

  function renderMapsApp(target, view) {
    view.innerHTML = `
      <div class="app-subbar">
        <span>🗺️ Mapas (Privacidade por Nível)</span>
        <button type="button" class="btn btn-danger btn-sm js-close-inner" style="padding:2px 6px;font-size:10px;">✕</button>
      </div>
      <div class="app-body-scroll" style="display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn btn-secondary btn-sm" id="${target}-map-approx">📍 Aproximada (~1 km)</button>
          <button type="button" class="btn btn-primary btn-sm" id="${target}-map-exact">🎯 Exata (GPS)</button>
        </div>
        <small id="${target}-map-status" style="color:var(--muted);">Nenhum GPS ativo até você escolher um nível.</small>
        <iframe id="${target}-map-frame" style="flex:1;min-height:170px;border:1px solid var(--border);border-radius:8px;" src="https://www.openstreetmap.org/export/embed.html?bbox=-52.0,-23.5,-51.8,-23.3&layer=mapnik"></iframe>
      </div>
    `;
    const frame = document.getElementById(`${target}-map-frame`);
    const st = document.getElementById(`${target}-map-status`);
    function locate(highAccuracy) {
      if (!navigator.geolocation) {
        if (st) st.textContent = "Geolocalização não suportada.";
        return;
      }
      if (st) st.textContent = "Obtendo coordenadas...";
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          let { latitude: lat, longitude: lon } = pos.coords;
          if (!highAccuracy) {
            lat = Math.round(lat * 100) / 100;
            lon = Math.round(lon * 100) / 100;
          }
          if (frame) frame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${lon - 0.02},${lat - 0.02},${lon + 0.02},${lat + 0.02}&layer=mapnik&marker=${lat},${lon}`;
          if (st) st.textContent = highAccuracy ? `🎯 Exata: ${lat.toFixed(5)}, ${lon.toFixed(5)}` : `📍 Aproximada (~1 km): ${lat.toFixed(2)}, ${lon.toFixed(2)}`;
        },
        () => { if (st) st.textContent = "⚠️ Permissão de localização recusada."; },
        { enableHighAccuracy: highAccuracy, timeout: 8000 }
      );
    }
    document.getElementById(`${target}-map-approx`)?.addEventListener("click", () => locate(false));
    document.getElementById(`${target}-map-exact`)?.addEventListener("click", () => locate(true));
  }

  function moveMediaToTrash(mediaId, rerenderFn) {
    const item = mediaItems.find((m) => m.id === mediaId);
    if (!item) return;
    mediaItems = mediaItems.filter((m) => m.id !== mediaId);
    trashItems.unshift({
      id: "tr_" + Date.now(),
      itemType: "media",
      payload: item,
      deletedAt: new Date().toLocaleTimeString()
    });
    persistOSState();
    rerenderFn();
  }

  function renderGalleryApp(target, view) {
    const photosVideos = mediaItems.filter((m) => m.type === "photo" || m.type === "video");
    view.innerHTML = `
      <div class="app-subbar">
        <span>🖼️ Galeria (${photosVideos.length})</span>
        <button type="button" class="btn btn-danger btn-sm js-close-inner" style="padding:2px 6px;font-size:10px;">✕</button>
      </div>
      <div class="app-body-scroll">
        ${photosVideos.length === 0 ? `<p style="color:var(--muted);">Nenhuma foto ou vídeo gravado ainda. Abra a Câmera para capturar.</p>` : ""}
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(115px,1fr));gap:8px;">
          ${photosVideos.map((m) => `
            <div style="border:1px solid var(--border);border-radius:8px;padding:6px;background:#111115;">
              ${m.type === "photo" ? `<img src="${m.dataUrl}" style="width:100%;height:75px;object-fit:cover;border-radius:6px;" />` : `<video src="${m.dataUrl}" controls style="width:100%;height:75px;border-radius:6px;"></video>`}
              <div style="font-size:10px;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${m.name}</div>
              <button type="button" class="btn btn-danger btn-sm js-del-media" data-id="${m.id}" style="width:100%;margin-top:4px;padding:2px;font-size:10px;">🗑️ Lixeira</button>
            </div>
          `).join("")}
        </div>
      </div>
    `;
    view.querySelectorAll(".js-del-media").forEach((b) => {
      b.addEventListener("click", () => moveMediaToTrash(b.dataset.id, () => renderGalleryApp(target, view)));
    });
  }

  function renderFilesApp(target, view) {
    view.innerHTML = `
      <div class="app-subbar">
        <span>📁 Todos os Arquivos (${mediaItems.length + customApps.length})</span>
        <button type="button" class="btn btn-danger btn-sm js-close-inner" style="padding:2px 6px;font-size:10px;">✕</button>
      </div>
      <div class="app-body-scroll" style="display:grid;gap:6px;">
        <strong style="font-size:11px;color:var(--emerald);">Mídias &amp; Gravações (${mediaItems.length})</strong>
        ${mediaItems.length === 0 ? `<small style="color:var(--muted);">Nenhum arquivo de foto, vídeo ou áudio gravado.</small>` : ""}
        ${mediaItems.map((m) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:6px 8px;border:1px solid var(--border);border-radius:8px;background:#111115;">
            <div style="min-width:0;">
              <div style="font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${m.type === "audio" ? "🎙️" : m.type === "video" ? "🎬" : "🖼️"} ${m.name}</div>
              ${m.type === "audio" ? `<audio src="${m.dataUrl}" controls style="height:26px;margin-top:4px;max-width:100%;"></audio>` : ""}
            </div>
            <div style="display:flex;gap:4px;">
              <a href="${m.dataUrl}" download="${m.name}" class="btn btn-secondary btn-sm" style="padding:2px 6px;font-size:10px;">⬇</a>
              <button type="button" class="btn btn-danger btn-sm js-file-trash" data-id="${m.id}" style="padding:2px 6px;font-size:10px;">🗑️</button>
            </div>
          </div>
        `).join("")}

        <strong style="font-size:11px;color:var(--blue);margin-top:6px;">Apps &amp; Sites Criados (${customApps.length})</strong>
        ${customApps.map((a) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:6px 8px;border:1px solid var(--border);border-radius:8px;background:#111115;">
            <span style="font-size:11px;">${a.name} (${a.kind === "code" ? "App Web" : "Site"})</span>
            <button type="button" class="btn btn-secondary btn-sm js-file-edit-app" data-id="${a.id}" style="padding:2px 6px;font-size:10px;">✏️ Editar</button>
          </div>
        `).join("")}
      </div>
    `;
    view.querySelectorAll(".js-file-trash").forEach((b) => {
      b.addEventListener("click", () => moveMediaToTrash(b.dataset.id, () => renderFilesApp(target, view)));
    });
    view.querySelectorAll(".js-file-edit-app").forEach((b) => {
      b.addEventListener("click", () => {
        const app = customApps.find((x) => x.id === b.dataset.id);
        if (app) openStudioModal(app);
      });
    });
  }

  function renderTrashApp(target, view) {
    view.innerHTML = `
      <div class="app-subbar">
        <span>🗑️ Lixeira (${trashItems.length})</span>
        <button type="button" class="btn btn-danger btn-sm js-close-inner" style="padding:2px 6px;font-size:10px;">✕</button>
      </div>
      <div class="app-body-scroll" style="display:grid;gap:6px;">
        <small style="color:var(--muted);">Apps do sistema podem ser restaurados; mídias e apps criados podem ser excluídos permanentemente.</small>
        ${trashItems.length === 0 ? `<p style="color:var(--muted);">Lixeira vazia.</p>` : ""}
        ${trashItems.map((t) => {
          const isSystemApp = t.itemType === "app" && t.payload && t.payload.system;
          const label = t.payload?.name || "Item";
          return `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:6px 8px;border:1px solid var(--border);border-radius:8px;background:#111115;">
              <span style="font-size:11px;">${t.itemType === "app" ? "📱" : "📄"} ${label} <small style="color:var(--muted);">(${t.deletedAt})</small></span>
              <div style="display:flex;gap:4px;">
                <button type="button" class="btn btn-primary btn-sm js-trash-restore" data-id="${t.id}" style="padding:2px 6px;font-size:10px;">↩ Restaurar</button>
                ${!isSystemApp ? `<button type="button" class="btn btn-danger btn-sm js-trash-perm" data-id="${t.id}" style="padding:2px 6px;font-size:10px;">✕ Apagar</button>` : `<span style="font-size:10px;color:var(--muted);">Sistema</span>`}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    view.querySelectorAll(".js-trash-restore").forEach((b) => {
      b.addEventListener("click", () => {
        const tr = trashItems.find((x) => x.id === b.dataset.id);
        if (!tr) return;
        trashItems = trashItems.filter((x) => x.id !== tr.id);
        if (tr.itemType === "media") {
          mediaItems.unshift(tr.payload);
        } else if (tr.itemType === "app") {
          if (tr.payload.system) {
            hiddenSystemIds = hiddenSystemIds.filter((id) => id !== tr.payload.id);
          } else {
            customApps.push(tr.payload);
          }
          renderAllHomeGrids();
        }
        persistOSState();
        renderTrashApp(target, view);
      });
    });

    view.querySelectorAll(".js-trash-perm").forEach((b) => {
      b.addEventListener("click", () => {
        const tr = trashItems.find((x) => x.id === b.dataset.id);
        if (!tr) return;
        askDoubleConfirm(`Excluir "${tr.payload?.name}" permanentemente? Esta ação não pode ser desfeita.`, () => {
          trashItems = trashItems.filter((x) => x.id !== tr.id);
          persistOSState();
          renderTrashApp(target, view);
        });
      });
    });
  }

  function renderSettingsApp(target, view) {
    view.innerHTML = `
      <div class="app-subbar">
        <span>⚙️ Ajustes do Sistema</span>
        <button type="button" class="btn btn-danger btn-sm js-close-inner" style="padding:2px 6px;font-size:10px;">✕</button>
      </div>
      <div class="app-body-scroll" style="display:grid;gap:8px;">
        <div style="padding:8px;border:1px solid var(--border);border-radius:8px;background:#111115;">
          <strong>Hardware Detectado</strong>
          <div style="font-size:11px;color:var(--muted);margin-top:4px;">GPU: ${hwInfo.gpuName} · Núcleos: ${hwInfo.cores} · RAM est.: ${hwInfo.ram} GB</div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="${target}-cfg-3d">Alternar Modo 3D (${is3DEnabled ? "Ativo" : "Leve"})</button>
        <button type="button" class="btn btn-secondary btn-sm" id="${target}-cfg-wall">Trocar Papel de Parede</button>
      </div>
    `;
    document.getElementById(`${target}-cfg-3d`)?.addEventListener("click", () => { toggle3DMode(true); renderSettingsApp(target, view); });
    document.getElementById(`${target}-cfg-wall`)?.addEventListener("click", () => cycleWallpaper(target));
  }

  const wallpapers = ["", "wall-blue", "wall-carbon"];
  const wallIdx = { pc: 0, mob: 0 };

  function cycleWallpaper(target) {
    const scr = document.getElementById(`${target}-screen-area`);
    if (!scr) return;
    scr.classList.remove("wall-blue", "wall-carbon");
    wallIdx[target] = (wallIdx[target] + 1) % wallpapers.length;
    if (wallpapers[wallIdx[target]]) scr.classList.add(wallpapers[wallIdx[target]]);
  }

  function handleCloseXButton(target) {
    const view = document.getElementById(`${target}-app-view`);
    if (view && !view.hidden) {
      closeAppView(target);
    } else if (expandedDevice === target) {
      exitExpandedMode();
    }
  }

  ["pc", "mob"].forEach((t) => {
    document.getElementById(`${t}-win-close`)?.addEventListener("click", () => handleCloseXButton(t));
    document.getElementById(`${t}-home-btn`)?.addEventListener("click", () => closeAppView(t));
    document.getElementById(`${t}-go-btn`)?.addEventListener("click", () => {
      const val = document.getElementById(`${t}-url-input`)?.value || "";
      launchApp(t, { id: "nav_tmp", name: "Navegador", kind: "url", url: val });
    });
    document.getElementById(`${t}-url-input`)?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        launchApp(t, { id: "nav_tmp", name: "Navegador", kind: "url", url: e.target.value });
      }
    });

    const dotsBtn = document.getElementById(`${t}-dots-btn`);
    const dotsMenu = document.getElementById(`${t}-dots-menu`);
    dotsBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      dotsMenu.hidden = !dotsMenu.hidden;
    });
    document.addEventListener("click", (e) => {
      if (dotsMenu && !dotsMenu.hidden && !dotsMenu.contains(e.target) && e.target !== dotsBtn) {
        dotsMenu.hidden = true;
      }
    });
    document.getElementById(`${t}-menu-add`)?.addEventListener("click", () => { dotsMenu.hidden = true; openStudioModal(null); });
    document.getElementById(`${t}-menu-wall`)?.addEventListener("click", () => { dotsMenu.hidden = true; cycleWallpaper(t); });
    document.getElementById(`${t}-menu-offline`)?.addEventListener("click", () => { dotsMenu.hidden = true; setDevicesScreenPower(!screensPowered); });
  });

  document.getElementById("pc-win-start")?.addEventListener("click", () => closeAppView("pc"));
  document.getElementById("pc-menu-home")?.addEventListener("click", () => closeAppView("pc"));
  document.getElementById("mob-nav-back")?.addEventListener("click", () => closeAppView("mob"));
  document.getElementById("mob-nav-center")?.addEventListener("click", () => closeAppView("mob"));
  document.getElementById("mob-nav-up")?.addEventListener("click", () => {
    const sc = document.querySelector("#mob-screen-area .app-body-scroll") || document.getElementById("mob-home-grid");
    sc?.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.getElementById("mob-scroll-top")?.addEventListener("click", () => {
    document.getElementById("mob-home-grid")?.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.querySelectorAll("[data-pc-zoom]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (laptopRig) laptopRig.style.zoom = btn.dataset.pcZoom;
    });
  });
  document.querySelectorAll("[data-mob-zoom]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (phoneRig) phoneRig.style.zoom = btn.dataset.mobZoom;
    });
  });

  document.querySelectorAll("#pc-mini-keys button[data-open-site]").forEach((btn) => {
    btn.addEventListener("click", () => {
      launchApp("pc", { id: "quick_site", name: btn.textContent.trim(), kind: "url", url: btn.dataset.openSite });
    });
  });

  const studioModal = document.getElementById("modal-app-studio");
  const tabSite = document.getElementById("tab-studio-site");
  const tabCode = document.getElementById("tab-studio-code");
  const paneSite = document.getElementById("studio-pane-site");
  const paneCode = document.getElementById("studio-pane-code");
  const chipsContainer = document.getElementById("studio-files-chips");
  const editorDrawer = document.getElementById("studio-editor-drawer");
  const activeFilenameEl = document.getElementById("studio-active-filename");
  const codeTextarea = document.getElementById("studio-code-textarea");
  const btnToggleFileActive = document.getElementById("btn-toggle-file-active");
  const btnDeleteActiveFile = document.getElementById("btn-delete-active-file");

  let editingAppId = null;
  let studioFiles = {};
  let activeFileKey = "manifest.json";

  function switchStudioTab(mode) {
    const isSite = mode === "site";
    if (paneSite) paneSite.hidden = !isSite;
    if (paneCode) paneCode.hidden = isSite;
    tabSite?.classList.toggle("btn-primary", isSite);
    tabSite?.classList.toggle("btn-secondary", !isSite);
    tabCode?.classList.toggle("btn-primary", !isSite);
    tabCode?.classList.toggle("btn-secondary", isSite);
  }

  tabSite?.addEventListener("click", () => switchStudioTab("site"));
  tabCode?.addEventListener("click", () => switchStudioTab("code"));

  function renderStudioChips() {
    if (!chipsContainer) return;
    chipsContainer.innerHTML = "";
    Object.entries(studioFiles).forEach(([fname, meta]) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `file-chip-btn ${fname === activeFileKey ? "is-active" : ""} ${meta.active === false ? "is-muted" : ""}`;
      chip.textContent = `${fname === "manifest.json" ? "📋" : "📄"} ${fname}`;
      chip.addEventListener("click", () => {
        saveCurrentTextareaToStudio();
        activeFileKey = fname;
        editorDrawer?.classList.remove("is-collapsed");
        syncEditorDrawer();
        renderStudioChips();
      });
      chipsContainer.appendChild(chip);
    });
  }

  function saveCurrentTextareaToStudio() {
    if (activeFileKey && studioFiles[activeFileKey] && codeTextarea) {
      studioFiles[activeFileKey].content = codeTextarea.value;
    }
  }

  function syncEditorDrawer() {
    const meta = studioFiles[activeFileKey];
    if (!meta) return;
    if (activeFilenameEl) activeFilenameEl.textContent = activeFileKey;
    if (codeTextarea) codeTextarea.value = meta.content || "";
    if (btnToggleFileActive) btnToggleFileActive.textContent = meta.active === false ? "Ativo: Não (Oculto)" : "Ativo: Sim";
    if (btnDeleteActiveFile) btnDeleteActiveFile.hidden = activeFileKey === "manifest.json";
  }

  function openStudioModal(appToEdit) {
    editingAppId = appToEdit ? appToEdit.id : null;
    if (appToEdit && appToEdit.kind === "url") {
      switchStudioTab("site");
      document.getElementById("site-app-name").value = appToEdit.name || "";
      document.getElementById("site-app-icon").value = appToEdit.icon || "🌐";
      document.getElementById("site-app-url").value = appToEdit.url || "";
    } else if (appToEdit && appToEdit.kind === "code") {
      switchStudioTab("code");
      document.getElementById("code-app-name").value = appToEdit.name || "";
      document.getElementById("code-app-icon").value = appToEdit.icon || "⚡";
      studioFiles = JSON.parse(JSON.stringify(appToEdit.files || {}));
      if (!studioFiles["manifest.json"]) {
        studioFiles["manifest.json"] = { active: true, content: JSON.stringify({ name: appToEdit.name, short_name: appToEdit.name, start_url: "index.html", display: "standalone" }, null, 2) };
      }
      activeFileKey = "manifest.json";
      renderStudioChips();
      syncEditorDrawer();
    } else {
      switchStudioTab("site");
      document.getElementById("site-app-name").value = "";
      document.getElementById("site-app-icon").value = "🌐";
      document.getElementById("site-app-url").value = "";
      document.getElementById("code-app-name").value = "Meu Web App";
      document.getElementById("code-app-icon").value = "⚡";
      studioFiles = {
        "manifest.json": {
          active: true,
          content: JSON.stringify({ name: "Meu Web App", short_name: "WebApp", start_url: "index.html", display: "standalone", theme_color: "#09090B" }, null, 2)
        }
      };
      activeFileKey = "manifest.json";
      renderStudioChips();
      syncEditorDrawer();
    }
    if (studioModal) studioModal.hidden = false;
  }

  document.getElementById("close-app-studio")?.addEventListener("click", () => { if (studioModal) studioModal.hidden = true; });
  document.getElementById("btn-collapse-editor")?.addEventListener("click", () => {
    editorDrawer?.classList.toggle("is-collapsed");
  });
  btnToggleFileActive?.addEventListener("click", () => {
    if (!studioFiles[activeFileKey]) return;
    studioFiles[activeFileKey].active = studioFiles[activeFileKey].active === false;
    syncEditorDrawer();
    renderStudioChips();
  });

  btnDeleteActiveFile?.addEventListener("click", () => {
    if (activeFileKey === "manifest.json") return;
    const targetKey = activeFileKey;
    askDoubleConfirm(`Excluir o arquivo "${targetKey}" deste projeto?`, () => {
      delete studioFiles[targetKey];
      activeFileKey = "manifest.json";
      renderStudioChips();
      syncEditorDrawer();
    });
  });

  function addStudioFile(filename, defaultContent) {
    saveCurrentTextareaToStudio();
    if (!studioFiles[filename]) {
      studioFiles[filename] = { active: true, content: defaultContent };
    }
    activeFileKey = filename;
    editorDrawer?.classList.remove("is-collapsed");
    renderStudioChips();
    syncEditorDrawer();
  }

  document.getElementById("btn-add-file-html")?.addEventListener("click", () => {
    addStudioFile("index.html", `<main class="app-box">\n  <h1>Olá, Atelier Forge!</h1>\n  <p id="msg">Toque no botão abaixo.</p>\n  <button id="btn">Testar Ação</button>\n</main>`);
  });
  document.getElementById("btn-add-file-css")?.addEventListener("click", () => {
    addStudioFile("style.css", `.app-box { padding: 20px; text-align: center; }\nbutton { background: #10B981; color: #052E16; border: 0; padding: 10px 16px; border-radius: 8px; font-weight: 700; cursor: pointer; }`);
  });
  document.getElementById("btn-add-file-js")?.addEventListener("click", () => {
    addStudioFile("app.js", `document.getElementById("btn")?.addEventListener("click", () => {\n  document.getElementById("msg").textContent = "Executando com sucesso às " + new Date().toLocaleTimeString();\n});`);
  });
  document.getElementById("btn-add-file-custom")?.addEventListener("click", () => {
    const customName = prompt("Nome do novo arquivo (ex: dados.json, utils.js, extra.css):", "extra.js");
    if (customName && customName.trim()) addStudioFile(customName.trim(), "// Novo arquivo modular\n");
  });

  document.getElementById("btn-studio-ai-generate")?.addEventListener("click", () => {
    const promptTxt = (document.getElementById("studio-ai-prompt")?.value || "").trim().toLowerCase();
    const appTitle = document.getElementById("code-app-name")?.value || "App Gerado";
    if (promptTxt.includes("velha") || promptTxt.includes("jogo")) {
      studioFiles["index.html"] = { active: true, content: `<div style="padding:16px;text-align:center;"><h3>${appTitle}</h3><div id="grid" style="display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;margin:12px auto;"></div><p id="st">Vez de: X</p></div>` };
      studioFiles["app.js"] = { active: true, content: `let turn="X";const g=document.getElementById("grid");for(let i=0;i<9;i++){const b=document.createElement("button");b.style="height:64px;font-size:24px;background:#18181B;color:#fff;border:1px solid #3F3F46;border-radius:8px;";b.onclick=()=>{if(!b.textContent){b.textContent=turn;turn=turn==="X"?"O":"X";document.getElementById("st").textContent="Vez de: "+turn;}};g.appendChild(b);}` };
    } else if (promptTxt.includes("cronômetro") || promptTxt.includes("timer")) {
      studioFiles["index.html"] = { active: true, content: `<div style="padding:24px;text-align:center;"><h2>${appTitle}</h2><div id="t" style="font-size:36px;font-family:monospace;margin:12px 0;">0.0s</div><button id="go" style="padding:8px 16px;background:#10B981;border:0;border-radius:8px;font-weight:700;">Iniciar / Pausar</button></div>` };
      studioFiles["app.js"] = { active: true, content: `let s=0,iv=null;document.getElementById("go").onclick=()=>{if(iv){clearInterval(iv);iv=null;}else{iv=setInterval(()=>{s+=0.1;document.getElementById("t").textContent=s.toFixed(1)+"s";},100);}};` };
    } else {
      studioFiles["index.html"] = { active: true, content: `<div style="padding:20px;"><h2>${appTitle}</h2><p>Prompt: ${promptTxt || "Aplicativo modular"}</p><textarea id="note" rows="5" style="width:100%;background:#141418;color:#fff;border:1px solid #27272A;border-radius:8px;padding:8px;" placeholder="Digite aqui..."></textarea></div>` };
    }
    activeFileKey = "index.html";
    editorDrawer?.classList.remove("is-collapsed");
    renderStudioChips();
    syncEditorDrawer();
  });

  document.getElementById("btn-export-svg-icon")?.addEventListener("click", () => {
    const rawIcon = (document.getElementById("code-app-icon")?.value || "⚡").trim();
    const svgContent = rawIcon.startsWith("<svg")
      ? rawIcon
      : `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#111115"/><text x="64" y="80" font-size="64" text-anchor="middle">${rawIcon}</text></svg>`;
    const blob = new Blob([svgContent], { type: "image/svg+xml" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "app-icon.svg";
    a.click();
  });

  function exportAppAsZip(appObj) {
    const zipEntries = {};
    if (appObj.files) {
      Object.entries(appObj.files).forEach(([k, v]) => {
        zipEntries[k] = v.content || "";
      });
    } else {
      zipEntries["manifest.json"] = JSON.stringify(appObj, null, 2);
    }
    const blob = ZipForge.createZipBlob(zipEntries);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${(appObj.name || "atelier-app").toLowerCase().replace(/\s+/g, "-")}.zip`;
    a.click();
  }

  document.getElementById("studio-btn-export-zip")?.addEventListener("click", () => {
    saveCurrentTextareaToStudio();
    const name = document.getElementById("code-app-name")?.value || "AtelierApp";
    exportAppAsZip({ name, files: studioFiles });
  });

  const importerInput = document.getElementById("hidden-studio-importer");
  document.getElementById("studio-btn-import")?.addEventListener("click", () => importerInput?.click());
  importerInput?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    switchStudioTab("code");
    if (file.name.endsWith(".zip")) {
      const extracted = await ZipForge.extractZipFile(file);
      studioFiles = {};
      Object.entries(extracted).forEach(([k, content]) => {
        const cleanName = k.split("/").pop();
        if (cleanName) studioFiles[cleanName] = { active: true, content };
      });
      if (studioFiles["manifest.json"]) {
        try {
          const mf = JSON.parse(studioFiles["manifest.json"].content);
          if (mf.name) document.getElementById("code-app-name").value = mf.name;
        } catch {}
      }
    } else {
      const txt = await file.text();
      studioFiles[file.name] = { active: true, content: txt };
      if (file.name === "manifest.json") {
        try {
          const mf = JSON.parse(txt);
          if (mf.name) document.getElementById("code-app-name").value = mf.name;
        } catch {}
      }
    }
    activeFileKey = Object.keys(studioFiles)[0] || "manifest.json";
    renderStudioChips();
    syncEditorDrawer();
    importerInput.value = "";
  });

  document.getElementById("btn-save-site-app")?.addEventListener("click", () => {
    const name = (document.getElementById("site-app-name")?.value || "Site").trim();
    const icon = (document.getElementById("site-app-icon")?.value || "🌐").trim();
    const url = normalizeSearchOrUrl(document.getElementById("site-app-url")?.value || "");
    if (editingAppId) {
      const idx = customApps.findIndex((a) => a.id === editingAppId);
      if (idx >= 0) customApps[idx] = { ...customApps[idx], name, icon, url, kind: "url" };
    } else {
      customApps.push({ id: "app_" + Date.now(), name, icon, url, kind: "url" });
    }
    persistOSState();
    renderAllHomeGrids();
    if (studioModal) studioModal.hidden = true;
  });

  function buildAppObjectFromStudio() {
    saveCurrentTextareaToStudio();
    const name = (document.getElementById("code-app-name")?.value || "Web App").trim();
    const icon = (document.getElementById("code-app-icon")?.value || "⚡").trim();
    return {
      id: editingAppId || "app_" + Date.now(),
      name,
      icon,
      kind: "code",
      files: JSON.parse(JSON.stringify(studioFiles))
    };
  }

  document.getElementById("btn-preview-code-app")?.addEventListener("click", () => {
    const appObj = buildAppObjectFromStudio();
    if (studioModal) studioModal.hidden = true;
    launchApp("pc", appObj);
  });

  document.getElementById("btn-save-code-app")?.addEventListener("click", () => {
    const appObj = buildAppObjectFromStudio();
    if (editingAppId) {
      const idx = customApps.findIndex((a) => a.id === editingAppId);
      if (idx >= 0) customApps[idx] = appObj;
    } else {
      customApps.push(appObj);
    }
    persistOSState();
    renderAllHomeGrids();
    if (studioModal) studioModal.hidden = true;
  });

  renderAllHomeGrids();
  syncPowerButtons();
  applyScrollChoreography();
})();

