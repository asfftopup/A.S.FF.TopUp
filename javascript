<script>
    // মূল কনফিগ (নিরাপত্তার জন্য প্রোডাকশনে API Key ও Bot Token ব্যাকএন্ড/Worker-এ রাখুন)
    const JSONBIN_BIN_ID = "6b067cb4ac6210605aa290d1";
    const JSONBIN_API_KEY = "$2a$10$hFnsw8RXKpBMnoN9zhWweOIDv7RM.6JridYInXonsAzcZcD2UoPTC";
    const ADMIN_EMAIL = "mdassadikislambd123@gmail";
    const ADMIN_PASSWORD = "/like bd 6817246793";
    const TELEGRAM_BOT_TOKEN = "9120055505:AAEmO_GBnHVHV2a5_FsPirO0h0OsNHo5a_o";
    const TELEGRAM_CHAT_ID = "7283303333";
    const VERIFICATION_BOT_TOKEN = "9071888979:AAHy0WEmp1krAsExPxkicS30LpabASkAR_s";
    const VERIFICATION_CHANNEL_USERNAME = "@asfftopup";
    const LOGO_IMAGE_URL = "https://i.postimg.cc/pTzSZY5j/image-35a7e2c0.jpg";

    const SESSION_KEY = "as_ff_topup_session_v15";
    const LOCAL_FALLBACK_KEY = "as_ff_topup_local_cache_v15";
    const SPIN_STATE_KEY = "as_ff_spin_user_state_v4";
    const PROCESSING_DURATION_MS = 5000;
    const ORDER_TIMEOUT_DURATION_MS = 180000;
    const FLASH_SALE_CYCLE_SECONDS = 900;
    const LIVE_SYNC_INTERVAL_MS = 12000;
    const SPIN_COOLDOWN_MS = 24 * 60 * 60 * 1000;
    const REQUIRED_TG_VISIT_SECONDS = 6;
    const DEFAULT_BKASH_NUM = "01820313593";
    const DEFAULT_ROCKET_NUM = "01820313593";

    const AUTO_CANCEL_NOTICE_TEXT =
      "যান্ত্রিক ত্রুটি বা আমাদের ওয়েবসাইটের বটের সংযোগ সমস্যার কারণে নির্ধারিত সময়ে অর্ডারটি সম্পন্ন করা যায়নি, তাই আপনার অর্ডারটি অটোমেটিক ক্যানসেল করে ওয়ালেটে রিফান্ড দেওয়া হয়েছে।";

    const SERVICE_RULES_MAP = {
      "UID TopUp": [
        "সঠিক Free Fire UID দিন। ভুল UID দিলে নিজ দায়িত্বে অর্ডার করতে হবে।",
        "পেমেন্ট বা ওয়ালেট কনফার্ম হওয়ার পর দ্রুত সময়ের মধ্যে ডায়মন্ড/মেম্বারশিপ ডেলিভারি দেওয়া হয়।"
      ],
      "Free Fire Auto Likes": [
        "সঠিক প্লেয়ার UID প্রদান করুন এবং গেম আইডি এক্টিভ রাখুন।",
        "অর্ডার চলাকালীন একই UID-তে বারবার অর্ডার করবেন না।"
      ],
      "Glory Bot": [
        "অর্ডার করার জন্য গিল্ড লিডার স্ট্যাটাস থাকতে হবে।",
        "গিল্ডে কমপক্ষে 20k গ্লোরি থ্রেশহোল্ড প্রযোজ্য।",
        "ডেলিভারি সময় ৮ ঘণ্টা এবং ৫–৬ ঘণ্টার মধ্যে স্ট্যাটাস আপডেট দেওয়া হয়।"
      ]
    };

    const RANK_TIERS = [
      { level: 1, name: "Bronze I", icon: "🥉", minSpend: 0, maxSpend: 500 },
      { level: 2, name: "Bronze II", icon: "🥉", minSpend: 500, maxSpend: 1200 },
      { level: 3, name: "Silver I", icon: "🥈", minSpend: 1200, maxSpend: 2500 },
      { level: 4, name: "Silver II", icon: "🥈", minSpend: 2500, maxSpend: 4500 },
      { level: 5, name: "Gold I", icon: "🥇", minSpend: 4500, maxSpend: 7500 },
      { level: 6, name: "Gold II", icon: "🥇", minSpend: 7500, maxSpend: 11000 },
      { level: 7, name: "Platinum I", icon: "🛡️", minSpend: 11000, maxSpend: 15500 },
      { level: 8, name: "Platinum II", icon: "🛡️", minSpend: 15500, maxSpend: 21000 },
      { level: 9, name: "Diamond", icon: "💎", minSpend: 21000, maxSpend: 30000 },
      { level: 10, name: "Heroic", icon: "🔥", minSpend: 30000, maxSpend: 45000 },
      { level: 11, name: "Legend", icon: "👑", minSpend: 45000, maxSpend: null }
    ];

    const DEFAULT_STORE_CONFIG = {
      popupWarning: "১৮ বছরের নিচে টপ-আপ নিষেধ। কোনো ভুল তথ্য, প্রতারণা বা বেআইনি লেনদেনের জন্য কর্তৃপক্ষ দায়ী নয়।",
      specialTitle: "মেগা ডায়মন্ড ও মেম্বারশিপ স্পেশাল অফার",
      specialDesc: "নিয়মিত আপডেট ও বিশেষ ছাড়ের প্যাকেজ দেখতে নিচের প্যাকেজ বক্স চেক করুন।",
      liveNotice: "হালাল ও সৎ ব্যবসাই আমাদের অঙ্গীকার। দ্রুততম সময়ে ডায়মন্ড ও লাইক সার্ভিস চালু আছে।",
      tgSupportUrl: "https://t.me/A_S_FPTopUp_bot",
      tgGroupUrl: "https://t.me/A_S_FPTopUp_bot",
      fbPageUrl: "https://facebook.com/",
      waChatUrl: "https://wa.me/8801820313593"
    };

    const DEFAULT_PACKAGES = [
      { id: "p25", type: "uid", label: "💎 25 ডায়মন্ড", price: 22, soldout: false },
      { id: "p50", type: "uid", label: "💎 50 ডায়মন্ড", price: 37, soldout: false },
      { id: "p115", type: "uid", label: "💎 115 ডায়মন্ড", price: 80, soldout: false },
      { id: "p240", type: "uid", label: "💎 240 ডায়মন্ড", price: 156, soldout: false },
      { id: "p610", type: "uid", label: "💎 610 ডায়মন্ড", price: 395, soldout: false },
      { id: "p1240", type: "uid", label: "💎 1240 ডায়মন্ড", price: 785, soldout: false },
      { id: "p2530", type: "uid", label: "💎 2530 ডায়মন্ড", price: 1570, soldout: false },
      { id: "pWeekly", type: "uid", label: "Weekly", price: 160, soldout: false },
      { id: "pMonthly", type: "uid", label: "Monthly", price: 780, soldout: false },
      { id: "pUnipin", type: "uid", label: "❌ ২০০০ Unipin", price: 1690, soldout: true },
      { id: "l200", type: "likes", label: "🔥 200 লাইক", price: 15, soldout: false },
      { id: "l220", type: "likes", label: "🔥 220 লাইক", price: 15, soldout: false },
      { id: "gbClassic", type: "glory", label: "🤖 Classic (১টি বেসিক + ৪টি বট)", price: 135, soldout: false },
      { id: "gbPremium", type: "glory", label: "👑 Premium (২টি বেসিক + ৮টি বট)", price: 260, soldout: false }
    ];

    const DEFAULT_SPIN_ITEMS = [
      { id: "sp5tk", label: "🎁 ৫ টাকা ডিসকাউন্ট", discount: 5, weight: 85, color: "#22c55e" },
      { id: "sp10tk", label: "🔥 ১০ টাকা ডিসকাউন্ট", discount: 10, weight: 6, color: "#3b82f6" },
      { id: "sp25dm", label: "💎 ২৫ ডায়মন্ড বোনাস", discount: 22, weight: 3, color: "#a855f7" },
      { id: "sp100lk", label: "👍 ১০০ ফ্রি লাইক", discount: 10, weight: 3, color: "#06b6d4" },
      { id: "sp15tk", label: "⚡ ১৫ টাকা ডিসকাউন্ট", discount: 15, weight: 2, color: "#f59e0b" },
      { id: "spWeekly", label: "👑 স্পেশাল বোনাস", discount: 25, weight: 1, color: "#ed145b" }
    ];

    let activeTab = "order", activeAdminTab = "orders", isServicePageOpen = false, authMode = "register";
    let showAdminBox = false, popupShownInSession = false, activeOrderFilter = "All", orderSearchQuery = "", memberSearchQuery = "";
    let isSpinningWheel = false, currentWheelRotation = 0, pendingActionAfterAuth = null;
    let countdownInterval = null, processingTimeout = null, orderWatchInterval = null, liveSyncInterval = null;
    let isAutoCancelling = false, isLiveSyncing = false, isSavingState = false;

    let cachedState = {
      orders: [], users: [], tickets: [],
      paymentConfig: { bkashNum: DEFAULT_BKASH_NUM, rocketNum: DEFAULT_ROCKET_NUM },
      storeConfig: { ...DEFAULT_STORE_CONFIG },
      packages: DEFAULT_PACKAGES, spinItems: DEFAULT_SPIN_ITEMS,
      spinLimitMode: "daily_1", pinnedSpinId: "", tgVerifiedUsers: []
    };

    const escapeHtml = (s) => String(s ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
    const normalizeEmail = (v) => String(v || "").trim().toLowerCase();
    const safeUrl = (v, fb) => { const c = String(v || "").trim(); return !c ? fb : (/^https?:\/\//i.test(c) ? c : "https://" + c); };
    const getSession = () => { try { return JSON.parse(localStorage.getItem(SESSION_KEY)) || null; } catch { return null; } };
    const saveSession = (s) => localStorage.setItem(SESSION_KEY, JSON.stringify(s));

    async function fetchCloudState() {
      const res = await fetch(`https://api.jsonbin.io/v3/b/${JSONBIN_BIN_ID}/latest?meta=false&_t=${Date.now()}`, {
        cache: "no-store", headers: { "X-Master-Key": JSONBIN_API_KEY }
      });
      if (!res.ok) throw new Error(`Server Error HTTP ${res.status}`);
      const data = await res.json();
      const rec = data?.record || data || {};
      const state = {
        orders: Array.isArray(rec.orders) ? rec.orders : [],
        users: Array.isArray(rec.users) ? rec.users : [],
        tickets: Array.isArray(rec.tickets) ? rec.tickets : [],
        paymentConfig: rec.paymentConfig || { bkashNum: DEFAULT_BKASH_NUM, rocketNum: DEFAULT_ROCKET_NUM },
        storeConfig: { ...DEFAULT_STORE_CONFIG, ...(rec.storeConfig || {}) },
        packages: Array.isArray(rec.packages) && rec.packages.length ? rec.packages : DEFAULT_PACKAGES,
        spinItems: Array.isArray(rec.spinItems) && rec.spinItems.length ? rec.spinItems : DEFAULT_SPIN_ITEMS,
        spinLimitMode: rec.spinLimitMode || "daily_1",
        pinnedSpinId: rec.pinnedSpinId || "",
        tgVerifiedUsers: Array.isArray(rec.tgVerifiedUsers) ? rec.tgVerifiedUsers : []
      };
      localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(state));
      return state;
    }

    async function saveCloudState(nextState) {
      cachedState = { ...nextState };
      localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(cachedState));
      isSavingState = true;
      try {
        const res = await fetch(`https://api.jsonbin.io/v3/b/${JSONBIN_BIN_ID}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json", "X-Master-Key": JSONBIN_API_KEY },
          body: JSON.stringify(cachedState)
        });
        if (!res.ok) throw new Error(`Cloud Save Error HTTP ${res.status}`);
      } finally { isSavingState = false; }
    }

    function computeUserWallet(orders, email) {
      const target = normalizeEmail(email);
      const items = (orders || []).filter((o) => normalizeEmail(o.customerEmail) === target);
      let wallet = 0, startIdx = 0;
      for (let i = items.length - 1; i >= 0; i--) {
        if (items[i].service === "Admin Wallet Adjust") {
          wallet = Math.max(0, Number(items[i].resultingBalance ?? items[i].price) || 0);
          startIdx = i + 1;
          break;
        }
      }
      for (let i = startIdx; i < items.length; i++) {
        const o = items[i];
        if (o.service === "Add Money" && o.status === "Completed") wallet += Number(o.price) || 0;
        else if (o.service !== "Add Money") {
          if (o.status === "Cancelled" && !o.preventWalletRefund) wallet += Number(o.price) || 0;
          else if (o.status !== "Cancelled" && String(o.senderPhone || "").startsWith("Wallet")) wallet = Math.max(0, wallet - (Number(o.price) || 0));
        }
      }
      return Math.round(wallet);
    }

    function renderPackageCards() {
      const service = document.getElementById("serviceType").value;
      const type = service === "Free Fire Auto Likes" ? "likes" : (service === "Glory Bot" ? "glory" : "uid");
      const grid = document.getElementById("packageGrid");
      const pkgs = (cachedState.packages || DEFAULT_PACKAGES).filter((p) => p.type === type);
      grid.innerHTML = pkgs.map((p, i) => `
        <div class="pkg-card ${p.soldout ? "soldout" : (i === 0 ? "active" : "")}" data-value="${escapeHtml(p.label)} - ${p.price} TK" data-price="${p.price}" data-soldout="${p.soldout}">
          <div class="pkg-title">${escapeHtml(p.label)}</div>
          <div class="pkg-cost">${p.soldout ? "Sold Out" : `${p.price} TK`}</div>
        </div>
      `).join("");
      const first = grid.querySelector(".pkg-card:not([data-soldout='true'])");
      if (first) {
        document.getElementById("packageName").value = first.dataset.value;
        document.getElementById("packageName").dataset.price = first.dataset.price;
      }
      grid.querySelectorAll(".pkg-card").forEach((card) => card.addEventListener("click", () => {
        if (card.dataset.soldout === "true") return;
        grid.querySelectorAll(".pkg-card").forEach((c) => c.classList.remove("active"));
        card.classList.add("active");
        document.getElementById("packageName").value = card.dataset.value;
        document.getElementById("packageName").dataset.price = card.dataset.price;
      }));
    }

    function renderOrders(orders) {
      const s = getSession();
      const el = document.getElementById("ordersList");
      if (!s) return;
      const list = (orders || []).filter((o) => s.role === "admin" || normalizeEmail(o.customerEmail) === normalizeEmail(s.email));
      el.innerHTML = list.length ? list.slice().reverse().map((o) => `
        <div class="order-box">
          <div class="order-head"><strong>${escapeHtml(o.id)}</strong><span class="tag ${o.status === "Completed" ? "tag-done" : (o.status === "Cancelled" ? "tag-cancel" : "tag-pending")}">${escapeHtml(o.status)}</span></div>
          <div>${escapeHtml(o.service)} — <strong>${escapeHtml(o.package)}</strong></div>
          <div>UID: ${escapeHtml(o.uid || "N/A")} | TrxID: ${escapeHtml(o.trxId || "N/A")}</div>
        </div>
      `).join("") : "<p class='panel-sub'>কোনো অর্ডার পাওয়া যায়নি।</p>";
    }

    function applySessionUI() {
      const s = getSession();
      const isAdmin = s?.role === "admin";
      document.getElementById("logoutBtn").classList.toggle("hidden", !s);
      document.getElementById("miniWalletDisplay").classList.toggle("hidden", !s || isAdmin);
      document.getElementById("headerAvatarBtn").classList.toggle("hidden", !s || isAdmin);
      document.getElementById("authSection").classList.toggle("hidden", Boolean(s) || showAdminBox || activeTab === "order");
      document.getElementById("adminAuthSection").classList.toggle("hidden", !showAdminBox || Boolean(s));
      document.getElementById("homeCategoryDashboard").classList.toggle("hidden", isServicePageOpen);
      document.getElementById("dedicatedServicePage").classList.toggle("hidden", !isServicePageOpen);
      document.getElementById("tabOrder").classList.toggle("hidden", activeTab !== "order" || isAdmin);
      document.getElementById("tabOrdersList").classList.toggle("hidden", !(activeTab === "orders" || isAdmin) || !s);
      document.getElementById("profileCard").classList.toggle("hidden", activeTab !== "account" || !s || isAdmin);
      document.getElementById("tabSupport").classList.toggle("hidden", activeTab !== "account" || !s);
      document.getElementById("adminSubTabsBar").classList.toggle("hidden", !isAdmin);
    }

    function renderAll(state) {
      cachedState = state;
      const cfg = state.storeConfig || DEFAULT_STORE_CONFIG;
      document.getElementById("liveNoticeText").textContent = cfg.liveNotice;
      document.getElementById("specialOfferTitle").textContent = cfg.specialTitle;
      document.getElementById("specialOfferDesc").textContent = cfg.specialDesc;
      renderPackageCards();
      const s = getSession();
      if (s && s.role === "customer") {
        const w = computeUserWallet(state.orders, s.email);
        document.getElementById("miniWalletDisplay").textContent = `${w} TK`;
        document.getElementById("walletBalanceDisplay").textContent = `${w} TK`;
      }
      renderOrders(state.orders);
    }

    document.querySelectorAll("#visualCategoryGrid .visual-cat-card").forEach((card) => {
      card.addEventListener("click", () => {
        document.getElementById("serviceType").value = card.dataset.service;
        document.getElementById("activeCategoryTitle").textContent = card.dataset.service;
        isServicePageOpen = true;
        applySessionUI();
        renderPackageCards();
      });
    });

    document.getElementById("backToCategoriesBtn").addEventListener("click", () => {
      isServicePageOpen = false;
      applySessionUI();
    });

    document.querySelectorAll("#bottomNav .dock-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#bottomNav .dock-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (btn.dataset.tab === "addmoney") return alert("Add Money মোড শীঘ্রই যুক্ত হচ্ছে।");
        activeTab = btn.dataset.tab;
        if (activeTab === "order") isServicePageOpen = false;
        showAdminBox = false;
        applySessionUI();
      });
    });

    document.getElementById("openAdminBoxBtn").addEventListener("click", () => { showAdminBox = true; applySessionUI(); });
    document.getElementById("closeAdminBoxBtn").addEventListener("click", () => { showAdminBox = false; applySessionUI(); });
    document.getElementById("logoutBtn").addEventListener("click", () => { localStorage.removeItem(SESSION_KEY); showAdminBox = false; activeTab = "order"; applySessionUI(); });

    document.getElementById("adminAuthForm").addEventListener("submit", (e) => {
      e.preventDefault();
      if (normalizeEmail(document.getElementById("adminEmail").value) === normalizeEmail(ADMIN_EMAIL) &&
          document.getElementById("adminPassword").value === ADMIN_PASSWORD) {
        saveSession({ role: "admin", email: ADMIN_EMAIL });
        showAdminBox = false;
        applySessionUI();
        renderAll(cachedState);
      } else {
        document.getElementById("adminAuthMsg").textContent = "ভুল অ্যাডমিন তথ্য!";
      }
    });

    document.getElementById("customerAuthForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = normalizeEmail(document.getElementById("custGmail").value);
      const password = document.getElementById("custPassword").value;
      saveSession({ role: "customer", email });
      if (!cachedState.users.some((u) => normalizeEmail(u.email) === email)) {
        cachedState.users.push({ email, password, createdAt: new Date().toISOString() });
        try { await saveCloudState(cachedState); } catch {}
      }
      applySessionUI();
      renderAll(cachedState);
    });

    document.getElementById("orderForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const s = getSession();
      if (!s) { activeTab = "account"; applySessionUI(); return; }
      const newOrder = {
        id: "ORD" + Date.now(),
        customerEmail: s.email,
        service: document.getElementById("serviceType").value,
        package: document.getElementById("packageName").value,
        price: Number(document.getElementById("packageName").dataset.price) || 0,
        uid: document.getElementById("playerUid").value.trim(),
        senderPhone: "Pending",
        trxId: "TRX-" + Date.now().toString().slice(-6),
        status: "Pending",
        createdAt: new Date().toISOString()
      };
      cachedState.orders.push(newOrder);
      try { await saveCloudState(cachedState); } catch {}
      document.getElementById("formStatus").textContent = `অর্ডার জমা হয়েছে: ${newOrder.id}`;
      isServicePageOpen = false;
      applySessionUI();
      renderAll(cachedState);
    });

    (async () => {
      applySessionUI();
      renderPackageCards();
      try {
        const state = await fetchCloudState();
        renderAll(state);
      } catch {
        const backup = JSON.parse(localStorage.getItem(LOCAL_FALLBACK_KEY) || "null");
        if (backup) renderAll(backup);
      }
      const splash = document.getElementById("splashScreen");
      const fill = document.getElementById("splashLoaderFill");
      if (fill) fill.style.width = "100%";
      setTimeout(() => splash && splash.remove(), 400);
    })();
  </script>
</body>
</html>
