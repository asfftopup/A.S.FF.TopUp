const JSONBIN_BIN_ID = "6b067cb4ac6210605aa290d1";
    const JSONBIN_API_KEY = "$2a$10$hFnsw8RXKpBMnoN9zhWweOIDv7RM.6JridYInXonsAzcZcD2UoPTC";
    const ADMIN_EMAIL = "mdassadikislambd123@gmail";
    const ADMIN_PASSWORD = "/like bd 6817246793";
    const TELEGRAM_BOT_TOKEN = "9120055505:AAEmO_GBnHVHV2a5_FsPirO0h0OsNHo5a_o";
    const TELEGRAM_CHAT_ID = "7283303333";
    const VERIFICATION_BOT_TOKEN = "9071888979:AAHy0WEmp1krAsExPxkicS30LpabASkAR_s";
    const VERIFICATION_CHANNEL_USERNAME = "@asfftopup";
    const LOGO_IMAGE_URL = "https://i.postimg.cc/pTzSZY5j/image-35a7e2c0.jpg";

    async function verifyTelegramChannelMember(telegramUserId) {
      const cleanId = String(telegramUserId || "").trim();
      if (!cleanId || !VERIFICATION_BOT_TOKEN) {
        return { isMember: false, error: "Missing Telegram User ID or Bot Token" };
      }

      const url = `https://api.telegram.org/bot${VERIFICATION_BOT_TOKEN}/getChatMember?chat_id=${encodeURIComponent(
        VERIFICATION_CHANNEL_USERNAME
      )}&user_id=${encodeURIComponent(cleanId)}`;

      try {
        const res = await fetch(url);
        const data = await res.json();
        if (!data.ok) {
          return { isMember: false, error: data.description || "Telegram API error" };
        }
        const status = data.result?.status || "left";
        const allowedStatuses = ["creator", "administrator", "member", "restricted"];
        return {
          isMember: allowedStatuses.includes(status),
          status
        };
      } catch (err) {
        return { isMember: false, error: err.message || "Network error" };
      }
    }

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
        "অর্ডার করার জন্য গিল্ড লিডার স্ট্যাটাস (Guild leader status) থাকতে হবে।",
        "গিল্ডে কমপক্ষে 20k গ্লোরি থ্রেশহোল্ড (20k glory threshold) প্রযোজ্য।",
        "ডেলিভারি সময় ৮ ঘণ্টা (8-hour delivery) এবং ৫–৬ ঘণ্টার মধ্যে স্ট্যাটাস আপডেট (status alerts at 5-6 hours) দেওয়া হয়।"
      ]
    };

    const SESSION_KEY = "as_ff_topup_session_v15";
    const LOCAL_FALLBACK_KEY = "as_ff_topup_local_cache_v15";
    const SPIN_STATE_KEY = "as_ff_spin_user_state_v4";

    const PROCESSING_DURATION_MS = 5000;
    const ORDER_TIMEOUT_DURATION_MS = 180000;
    const FLASH_SALE_CYCLE_SECONDS = 900;
    const LIVE_SYNC_INTERVAL_MS = 12000;
    const SPIN_COOLDOWN_MS = 24 * 60 * 60 * 1000;
    const REQUIRED_TG_VISIT_SECONDS = 6;

    const AUTO_CANCEL_NOTICE_TEXT =
      "যান্ত্রিক ত্রুটি বা আমাদের ওয়েবসাইটের বটের সংযোগ সমস্যার কারণে নির্ধারিত সময়ে অর্ডারটি সম্পন্ন করা যায়নি, তাই আপনার অর্ডারটি অটোমেটিক ক্যানসেল করে ওয়ালেটে রিফান্ড দেওয়া হয়েছে। অনুগ্রহ করে এটি ম্যানুয়ালি অ্যাডমিনকে জানান, অ্যাডমিন নিজে আপনাকে অর্ডার কমপ্লিট করে দেবেন।";

    const DEFAULT_BKASH_NUM = "01820313593";
    const DEFAULT_ROCKET_NUM = "01820313593";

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
      popupWarning: "১৮ বছরের নিচে টপ-আপ নিষেধ। নাবালক বা অপ্রাপ্তবয়স্কদের নিজ দায়িত্বে লেনদেন করা অনুচিত; কোনো ভুল তথ্য, প্রতারণা বা বেআইনি লেনদেনের জন্য কর্তৃপক্ষ দায়ী নয়। হালাল ও সৎ ব্যবসাই আমাদের মূল অঙ্গীকার।",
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

    let activeTab = "order";
    let activeAdminTab = "orders";
    let isServicePageOpen = false;
    let authMode = "register";
    let showAdminBox = false;
    let popupShownInSession = false;
    let activeOrderFilter = "All";
    let orderSearchQuery = "";
    let memberSearchQuery = "";
    let isSpinningWheel = false;
    let currentWheelRotation = 0;
    let pendingActionAfterAuth = null;

    let cachedState = {
      orders: [],
      users: [],
      tickets: [],
      paymentConfig: { bkashNum: DEFAULT_BKASH_NUM, rocketNum: DEFAULT_ROCKET_NUM },
      storeConfig: { ...DEFAULT_STORE_CONFIG },
      packages: DEFAULT_PACKAGES,
      spinItems: DEFAULT_SPIN_ITEMS,
      spinLimitMode: "daily_1",
      pinnedSpinId: "",
      tgVerifiedUsers: []
    };
    let countdownInterval = null;
    let processingTimeout = null;
    let orderWatchInterval = null;
    let liveSyncInterval = null;
    let isAutoCancelling = false;
    let isLiveSyncing = false;
    let isSavingState = false;

    const runtimeAlertBox = document.getElementById("runtimeAlertBox");
    const modalContainer = document.getElementById("modalContainer");
    const logoutBtn = document.getElementById("logoutBtn");
    const miniWalletDisplay = document.getElementById("miniWalletDisplay");
    const headerAvatarBtn = document.getElementById("headerAvatarBtn");
    const headerBrandHome = document.getElementById("headerBrandHome");

    const homeCategoryDashboard = document.getElementById("homeCategoryDashboard");
    const dedicatedServicePage = document.getElementById("dedicatedServicePage");
    const backToCategoriesBtn = document.getElementById("backToCategoriesBtn");
    const serviceRulesList = document.getElementById("serviceRulesList");

    const authSection = document.getElementById("authSection");
    const adminAuthSection = document.getElementById("adminAuthSection");
    const openAdminBoxBtn = document.getElementById("openAdminBoxBtn");
    const closeAdminBoxBtn = document.getElementById("closeAdminBoxBtn");

    const adminSubTabsBar = document.getElementById("adminSubTabsBar");
    const adminOrdersSection = document.getElementById("adminOrdersSection");
    const adminPriceManager = document.getElementById("adminPriceManager");
    const addPackageForm = document.getElementById("addPackageForm");
    const priceManagerForm = document.getElementById("priceManagerForm");
    const priceEditorGrid = document.getElementById("priceEditorGrid");
    const priceSaveMsg = document.getElementById("priceSaveMsg");

    const adminSpinManager = document.getElementById("adminSpinManager");
    const spinTapSelectorGrid = document.getElementById("spinTapSelectorGrid");
    const pinnedSpinStatusBanner = document.getElementById("pinnedSpinStatusBanner");
    const adminSpinLimitMode = document.getElementById("adminSpinLimitMode");
    const saveSpinLimitBtn = document.getElementById("saveSpinLimitBtn");
    const addSpinPrizeForm = document.getElementById("addSpinPrizeForm");
    const spinManagerForm = document.getElementById("spinManagerForm");
    const spinEditorGrid = document.getElementById("spinEditorGrid");
    const spinSaveMsg = document.getElementById("spinSaveMsg");

    const adminStoreCustomizer = document.getElementById("adminStoreCustomizer");
    const storeCustomizeForm = document.getElementById("storeCustomizeForm");
    const storeCustomizeMsg = document.getElementById("storeCustomizeMsg");

    const adminPaymentSettings = document.getElementById("adminPaymentSettings");
    const paymentNumbersForm = document.getElementById("paymentNumbersForm");
    const paymentSaveMsg = document.getElementById("paymentSaveMsg");

    const adminMemberMonitor = document.getElementById("adminMemberMonitor");
    const memberSearchInput = document.getElementById("memberSearchInput");
    const memberMonitorMsg = document.getElementById("memberMonitorMsg");
    const memberMonitorList = document.getElementById("memberMonitorList");

    const modeRegisterBtn = document.getElementById("modeRegisterBtn");
    const modeLoginBtn = document.getElementById("modeLoginBtn");
    const authHeading = document.getElementById("authHeading");
    const authSubmitBtn = document.getElementById("authSubmitBtn");

    const profileCard = document.getElementById("profileCard");
    const profileTitle = document.getElementById("profileTitle");
    const rolePill = document.getElementById("rolePill");
    const customerPinRow = document.getElementById("customerPinRow");
    const supportPinVal = document.getElementById("supportPinVal");
    const walletPanel = document.getElementById("walletPanel");
    const walletBalanceDisplay = document.getElementById("walletBalanceDisplay");
    const rankDashboardCard = document.getElementById("rankDashboardCard");
    const rankBadgeIcon = document.getElementById("rankBadgeIcon");
    const rankLevelLabel = document.getElementById("rankLevelLabel");
    const rankTierName = document.getElementById("rankTierName");
    const rankSubTagline = document.getElementById("rankSubTagline");
    const rankProgressFill = document.getElementById("rankProgressFill");
    const rankProgressHint = document.getElementById("rankProgressHint");
    const customerStats = document.getElementById("customerStats");
    const statOrdersCount = document.getElementById("statOrdersCount");
    const statTotalSpend = document.getElementById("statTotalSpend");
    const statWeeklySpend = document.getElementById("statWeeklySpend");
    const statRankValue = document.getElementById("statRankValue");

    const tabOrder = document.getElementById("tabOrder");
    const tabOrdersList = document.getElementById("tabOrdersList");
    const tabSupport = document.getElementById("tabSupport");
    const supportFormBox = document.getElementById("supportFormBox");
    const ordersHeading = document.getElementById("ordersHeading");
    const ticketsHeading = document.getElementById("ticketsHeading");

    const customerAuthForm = document.getElementById("customerAuthForm");
    const adminAuthForm = document.getElementById("adminAuthForm");
    const custAuthMsg = document.getElementById("custAuthMsg");
    const adminAuthMsg = document.getElementById("adminAuthMsg");

    const orderForm = document.getElementById("orderForm");
    const serviceTypeInput = document.getElementById("serviceType");
    const packageNameInput = document.getElementById("packageName");
    const packageGrid = document.getElementById("packageGrid");
    const uidFieldLabel = document.getElementById("uidFieldLabel");
    const playerUidInput = document.getElementById("playerUid");
    const formStatus = document.getElementById("formStatus");
    const supportForm = document.getElementById("supportForm");
    const supportStatus = document.getElementById("supportStatus");

    const ordersList = document.getElementById("ordersList");
    const ticketsList = document.getElementById("ticketsList");
    const refreshBtn = document.getElementById("refreshBtn");
    const orderSearchInput = document.getElementById("orderSearchInput");
    const navButtons = document.querySelectorAll(".dock-btn");

    function navigateHomeDashboard() {
      isServicePageOpen = false;
      activeTab = "order";
      showAdminBox = false;
      syncNavActive();
      applySessionUI();
      if (getSession()) renderAll(cachedState);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function openServiceSubPage(serviceName) {
      serviceTypeInput.value = serviceName;
      isServicePageOpen = true;
      activeTab = "order";
      syncNavActive();
      applySessionUI();
      renderPackageCards();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    headerBrandHome.addEventListener("click", navigateHomeDashboard);
    backToCategoriesBtn.addEventListener("click", navigateHomeDashboard);

    function showRuntimeAlert(msg) {
      if (!runtimeAlertBox) return;
      if (!msg) {
        runtimeAlertBox.classList.add("hidden");
        runtimeAlertBox.textContent = "";
        return;
      }
      runtimeAlertBox.classList.remove("hidden");
      runtimeAlertBox.textContent = msg;
    }

    function ensureDefaultPackagesPresent(list) {
      const base = Array.isArray(list) && list.length ? [...list] : [...DEFAULT_PACKAGES];
      const existingIds = new Set(base.map((p) => p.id));
      for (const defPkg of DEFAULT_PACKAGES) {
        if (defPkg.type === "glory" && !existingIds.has(defPkg.id)) {
          base.push({ ...defPkg });
        }
      }
      return base;
    }

    function saveLocalBackup(stateObj) {
      try {
        localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(stateObj));
      } catch {}
    }

    function readLocalBackup() {
      try {
        const raw = JSON.parse(localStorage.getItem(LOCAL_FALLBACK_KEY));
        if (raw && typeof raw === "object") {
          return {
            orders: Array.isArray(raw.orders) ? raw.orders : [],
            users: Array.isArray(raw.users) ? raw.users : [],
            tickets: Array.isArray(raw.tickets) ? raw.tickets : [],
            paymentConfig: raw.paymentConfig || { bkashNum: DEFAULT_BKASH_NUM, rocketNum: DEFAULT_ROCKET_NUM },
            storeConfig: { ...DEFAULT_STORE_CONFIG, ...(raw.storeConfig || {}) },
            packages: ensureDefaultPackagesPresent(raw.packages),
            spinItems: Array.isArray(raw.spinItems) && raw.spinItems.length ? raw.spinItems : DEFAULT_SPIN_ITEMS,
            spinLimitMode: raw.spinLimitMode || "daily_1",
            pinnedSpinId: raw.pinnedSpinId || "",
            tgVerifiedUsers: Array.isArray(raw.tgVerifiedUsers) ? raw.tgVerifiedUsers : []
          };
        }
      } catch {}
      return null;
    }

    function escapeHtml(str) {
      return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function normalizeEmail(val) {
      return String(val || "").trim().toLowerCase();
    }

    function safeUrl(val, fallback) {
      const cleaned = String(val || "").trim();
      if (!cleaned) return fallback;
      if (/^https?:\/\//i.test(cleaned)) return cleaned;
      return "https://" + cleaned;
    }

    function getSession() {
      try {
        return JSON.parse(localStorage.getItem(SESSION_KEY)) || null;
      } catch {
        return null;
      }
    }

    function saveSession(sessionObj) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(sessionObj));
    }

    function clearSession() {
      localStorage.removeItem(SESSION_KEY);
      pendingActionAfterAuth = null;
      showAdminBox = false;
      isServicePageOpen = false;
      activeTab = "order";
      activeAdminTab = "orders";
      syncNavActive();
      applySessionUI();
    }

    function openAuthModalForAction(callbackFn) {
      pendingActionAfterAuth = typeof callbackFn === "function" ? callbackFn : null;
      modalContainer.classList.remove("hidden");
      modalContainer.innerHTML = `
        <div class="modal-sheet">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <h2 style="margin:0; font-size:19px;">অর্ডার করতে রেজিস্ট্রেশন করুন</h2>
            <button type="button" class="btn-ghost btn-mini" onclick="pendingActionAfterAuth=null; closeModal();">✕</button>
          </div>
          <p class="panel-sub">একবার রেজিস্ট্রেশন করলে পরবর্তীতে আর করতে হবে না।</p>

          <div class="seg-tabs" style="margin-top:12px;">
            <button type="button" id="modalModeRegBtn" class="seg-btn active">নতুন অ্যাকাউন্ট</button>
            <button type="button" id="modalModeLoginBtn" class="seg-btn">সাইন ইন</button>
          </div>

          <form id="modalAuthForm">
            <label class="field-label">আপনার Gmail ঠিকানা</label>
            <input type="email" id="modalAuthEmail" placeholder="example@gmail.com" required />

            <label class="field-label">পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)</label>
            <input type="password" id="modalAuthPass" minlength="6" placeholder="পাসওয়ার্ড লিখুন" required />

            <button type="submit" id="modalAuthSubmitBtn" class="btn-ok">রেজিস্ট্রেশন করে এগিয়ে যান</button>
          </form>
          <div id="modalAuthMsg" class="msg-line"></div>
        </div>
      `;

      let modalMode = "register";
      const regBtn = document.getElementById("modalModeRegBtn");
      const logBtn = document.getElementById("modalModeLoginBtn");
      const subBtn = document.getElementById("modalAuthSubmitBtn");
      const msgEl = document.getElementById("modalAuthMsg");

      regBtn.addEventListener("click", () => {
        modalMode = "register";
        regBtn.classList.add("active");
        logBtn.classList.remove("active");
        subBtn.textContent = "রেজিস্ট্রেশন করে এগিয়ে যান";
        msgEl.textContent = "";
      });

      logBtn.addEventListener("click", () => {
        modalMode = "login";
        logBtn.classList.add("active");
        regBtn.classList.remove("active");
        subBtn.textContent = "সাইন ইন করে এগিয়ে যান";
        msgEl.textContent = "";
      });

      document.getElementById("modalAuthForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = normalizeEmail(document.getElementById("modalAuthEmail").value);
        const password = document.getElementById("modalAuthPass").value;
        if (!email.includes("@") || password.length < 6) {
          msgEl.textContent = "সঠিক Gmail ও কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন।";
          return;
        }

        subBtn.disabled = true;
        msgEl.textContent = "অ্যাকাউন্ট প্রসেস হচ্ছে...";

        try {
          let state = cachedState;
          let cloudSynced = true;
          try {
            state = await fetchCloudState();
          } catch {
            cloudSynced = false;
            state = readLocalBackup() || { ...cachedState };
          }

          const existingUser = (state.users || []).find((u) => normalizeEmail(u.email) === email);

          if (modalMode === "register") {
            if (existingUser) {
              msgEl.textContent = "এই Gmail দিয়ে আগেই অ্যাকাউন্ট আছে। 'সাইন ইন' ট্যাবে গিয়ে ঢুকুন।";
              subBtn.disabled = false;
              return;
            }
            state.users = [...(state.users || []), { email, password, createdAt: new Date().toISOString() }];
            if (cloudSynced) {
              try { await saveCloudState(state); } catch { saveLocalBackup(state); }
            } else {
              saveLocalBackup(state);
            }
            await sendTelegramMessage(
              `👤 <b>নতুন সদস্য / গ্রাহক যোগ হয়েছে!</b>\n` +
              `📧 <b>Gmail:</b> ${escapeHtml(email)}\n` +
              `🕒 <b>সময়:</b> ${new Date().toLocaleString("bn-BD")}`,
              false
            );
          } else {
            if (!existingUser) {
              msgEl.textContent = "এই Gmail দিয়ে অ্যাকাউন্ট পাওয়া যায়নি। নতুন অ্যাকাউন্ট তৈরি করুন।";
              subBtn.disabled = false;
              return;
            }
            if (existingUser.password && existingUser.password !== password) {
              msgEl.textContent = "পাসওয়ার্ড মেলেনি!";
              subBtn.disabled = false;
              return;
            }
          }

          saveSession({ role: "customer", email });
          applySessionUI();
          renderAll(state);

          const nextCb = pendingActionAfterAuth;
          pendingActionAfterAuth = null;
          closeModal();
          if (nextCb) nextCb();
        } catch (err) {
          msgEl.textContent = err.message;
          subBtn.disabled = false;
        }
      });
    }

    function getAllSpinUserStates() {
      try {
        return JSON.parse(localStorage.getItem(SPIN_STATE_KEY)) || {};
      } catch {
        return {};
      }
    }

    function getUserSpinData(email) {
      const norm = normalizeEmail(email);
      const isCloudVerified = Array.isArray(cachedState.tgVerifiedUsers) && cachedState.tgVerifiedUsers.includes(norm);
      if (!norm) {
        return { joinedTelegram: false, tgClickedAt: 0, activeDiscount: 0, lastPrizeLabel: "", spinCount: 0, lastSpinAt: 0 };
      }
      const all = getAllSpinUserStates();
      const localData = all[norm] || { joinedTelegram: false, tgClickedAt: 0, activeDiscount: 0, lastPrizeLabel: "", spinCount: 0, lastSpinAt: 0 };
      return {
        ...localData,
        joinedTelegram: Boolean(localData.joinedTelegram || isCloudVerified)
      };
    }

    function saveUserSpinData(email, dataObj) {
      const norm = normalizeEmail(email);
      if (!norm) return;
      const all = getAllSpinUserStates();
      all[norm] = { ...getUserSpinData(norm), ...dataObj };
      try {
        localStorage.setItem(SPIN_STATE_KEY, JSON.stringify(all));
      } catch {}
      updateSpinBannerUI();
    }

    window.recordTelegramJoinClick = function() {
      const session = getSession();
      if (!session || session.role !== "customer") return;
      const now = Date.now();
      saveUserSpinData(session.email, { tgClickedAt: now });

      const btn = document.getElementById("confirmTgJoinBtn");
      const hint = document.getElementById("tgJoinCheckHint");
      if (btn) {
        btn.disabled = true;
        btn.textContent = `⏳ ${REQUIRED_TG_VISIT_SECONDS} সেকেন্ড অপেক্ষা করুন...`;
      }
      if (hint) {
        hint.textContent = "টেলিগ্রাম ওপেন হয়েছে! চ্যানেল/গ্রুপে জয়েন করে কয়েক সেকেন্ড পর কনফার্ম চাপুন।";
        hint.style.color = "#fbbf24";
      }

      let left = REQUIRED_TG_VISIT_SECONDS;
      const iv = setInterval(() => {
        left -= 1;
        if (left > 0) {
          if (btn) btn.textContent = `⏳ ${left} সেকেন্ড পর কনফার্ম হবে...`;
        } else {
          clearInterval(iv);
          if (btn) {
            btn.disabled = false;
            btn.textContent = "✓ হ্যাঁ, আমি টেলিগ্রামে জয়েন করেছি";
          }
          if (hint) {
            hint.textContent = "এখন কনফার্ম বাটনে ক্লিক করে স্পিন আনলক করতে পারেন।";
            hint.style.color = "#4ade80";
          }
        }
      }, 1000);
    };

    window.markTelegramJoinedForSpin = async function() {
      const session = getSession();
      if (!session || session.role !== "customer") return;
      const spData = getUserSpinData(session.email);
      const elapsedSec = spData.tgClickedAt ? Math.floor((Date.now() - Number(spData.tgClickedAt)) / 1000) : 0;

      if (!spData.tgClickedAt) {
        alert("আগে 'টেলিগ্রাম চ্যানেল/গ্রুপে জয়েন হন' বাটনে ক্লিক করে টেলিগ্রামে যান!");
        return;
      }

      if (elapsedSec < REQUIRED_TG_VISIT_SECONDS) {
        alert(`অনুগ্রহ করে টেলিগ্রামে জয়েন করার জন্য আরও ${REQUIRED_TG_VISIT_SECONDS - elapsedSec} সেকেন্ড সময় দিন।`);
        return;
      }

      const tgUserIdInput = prompt("আপনার Telegram Numeric User ID দিন (না থাকলে @userinfobot থেকে দেখে নিন):");
      if (!tgUserIdInput || !String(tgUserIdInput).trim()) {
        alert("ভেরিফিকেশনের জন্য আপনার Telegram User ID দেওয়া আবশ্যক।");
        return;
      }

      const hint = document.getElementById("tgJoinCheckHint");
      const confirmBtn = document.getElementById("confirmTgJoinBtn");
      if (confirmBtn) confirmBtn.disabled = true;
      if (hint) {
        hint.textContent = "চ্যানেলে আপনার সদস্যপদ যাচাই করা হচ্ছে...";
        hint.style.color = "#fbbf24";
      }

      const checkResult = await verifyTelegramChannelMember(tgUserIdInput);

      if (!checkResult.isMember && !checkResult.error) {
        if (confirmBtn) confirmBtn.disabled = false;
        if (hint) {
          hint.textContent = `আপনি এখনো ${VERIFICATION_CHANNEL_USERNAME} চ্যানেলে জয়েন করেননি! আগে জয়েন করে আবার চেষ্টা করুন।`;
          hint.style.color = "#f87171";
        }
        alert(`আপনি এখনো ${VERIFICATION_CHANNEL_USERNAME} চ্যানেলে জয়েন করেননি!`);
        return;
      }

      saveUserSpinData(session.email, {
        joinedTelegram: true,
        telegramUserId: String(tgUserIdInput).trim()
      });
      const gateBox = document.getElementById("spinTelegramGate");
      const wheelControls = document.getElementById("spinWheelControls");
      if (gateBox) gateBox.classList.add("hidden");
      if (wheelControls) wheelControls.classList.remove("hidden");

      try {
        const state = await fetchCloudState();
        const list = Array.isArray(state.tgVerifiedUsers) ? state.tgVerifiedUsers : [];
        if (!list.includes(normalizeEmail(session.email))) {
          state.tgVerifiedUsers = [...list, normalizeEmail(session.email)];
          await saveCloudState(state);
        }
      } catch {}
    };

    function getSpinAvailability(email) {
      const mode = cachedState.spinLimitMode || "daily_1";
      const sp = getUserSpinData(email);

      if (mode === "unlimited") {
        return { allowed: true, reasonText: "স্পিন সক্রিয় আছে!", remainingMs: 0 };
      }

      if (mode === "once_ever") {
        if ((sp.spinCount || 0) >= 1) {
          return {
            allowed: false,
            reasonText: "আপনি এই অ্যাকাউন্টের ফ্রি স্পিনটি একবার ব্যবহার করে ফেলেছেন।",
            remainingMs: 0
          };
        }
        return { allowed: true, reasonText: "অ্যাকাউন্টে ১ বার ফ্রি স্পিন বাকি আছে!", remainingMs: 0 };
      }

      const lastSpinAt = Number(sp.lastSpinAt) || 0;
      const elapsed = Date.now() - lastSpinAt;
      if (lastSpinAt > 0 && elapsed < SPIN_COOLDOWN_MS) {
        return {
          allowed: false,
          reasonText: "আজকের স্পিন শেষ! ২৪ ঘণ্টা পর আবার স্পিন করতে পারবেন।",
          remainingMs: SPIN_COOLDOWN_MS - elapsed
        };
      }
      return { allowed: true, reasonText: "আজকের স্পিন বাকি আছে!", remainingMs: 0 };
    }

    function formatRemainingCooldown(ms) {
      const totalSec = Math.max(0, Math.floor(ms / 1000));
      const hrs = Math.floor(totalSec / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      return `${String(hrs).padStart(2, "0")}ঘণ্টা ${String(mins).padStart(2, "0")}মিঃ ${String(secs).padStart(2, "0")}সেঃ`;
    }

    function updateSpinBannerUI() {
      const session = getSession();
      const badge = document.getElementById("activeSpinDiscountBadge");
      const statusText = document.getElementById("spinBannerStatusText");
      const bannerBtn = document.getElementById("openSpinBannerBtn");
      if (!statusText) return;

      if (badge) badge.classList.add("hidden");

      if (!session || session.role !== "customer") {
        statusText.textContent = "চ্যানেল/গ্রুপে জয়েন করে স্পিন করুন এবং আকর্ষণীয় রিওয়ার্ড জিতে নিন!";
        if (bannerBtn) {
          bannerBtn.disabled = false;
          bannerBtn.textContent = "🎡 এখনই স্পিন করুন";
        }
        return;
      }

      const spData = getUserSpinData(session.email);
      const avail = getSpinAvailability(session.email);

      statusText.textContent = avail.allowed
        ? avail.reasonText
        : `${avail.reasonText} (${avail.remainingMs > 0 ? formatRemainingCooldown(avail.remainingMs) + " বাকি" : "লিমিট পূর্ণ"})`;

      if (bannerBtn) {
        if (!avail.allowed && Number(spData.activeDiscount) <= 0) {
          bannerBtn.disabled = true;
          bannerBtn.textContent = "⏳ লিমিট শেষ";
        } else {
          bannerBtn.disabled = false;
          bannerBtn.textContent = "🎡 এখনই স্পিন করুন";
        }
      }
    }

    function getActiveSpinItems() {
      return Array.isArray(cachedState.spinItems) && cachedState.spinItems.length
        ? cachedState.spinItems
        : DEFAULT_SPIN_ITEMS;
    }

    window.setPinnedSpinPrize = async function(spinId) {
      const session = getSession();
      if (!session || session.role !== "admin") return;
      spinSaveMsg.textContent = spinId ? "ফিক্সড উইনার সেভ হচ্ছে..." : "র‍্যান্ডম মোড সেভ হচ্ছে...";
      try {
        let state = cachedState;
        try {
          state = await fetchCloudState();
        } catch {}
        state.pinnedSpinId = spinId || "";
        try {
          await saveCloudState(state);
        } catch {
          saveLocalBackup(state);
          cachedState = { ...state };
        }
        renderAll(state);
        spinSaveMsg.textContent = spinId
          ? "✅ ফিক্সড উইনার সেট হয়েছে! এখন স্পিন করলে শুধু এই আইটেমটাই উঠবে।"
          : "✅ র‍্যান্ডম মোড চালু হয়েছে।";
      } catch (err) {
        spinSaveMsg.textContent = err.message;
      }
    };

    function pickWeightedSpinPrize(items) {
      const list = items && items.length ? items : DEFAULT_SPIN_ITEMS;
      const pinnedId = String(cachedState.pinnedSpinId || "").trim();
      if (pinnedId) {
        const pinnedIdx = list.findIndex((it) => String(it.id) === pinnedId);
        if (pinnedIdx >= 0) {
          return { item: list[pinnedIdx], index: pinnedIdx };
        }
      }

      const totalWeight = list.reduce((acc, it) => acc + Math.max(1, Number(it.weight) || 1), 0);
      let roll = Math.random() * totalWeight;
      for (let i = 0; i < list.length; i++) {
        roll -= Math.max(1, Number(list[i].weight) || 1);
        if (roll <= 0) return { item: list[i], index: i };
      }
      return { item: list[0], index: 0 };
    }

    window.openSpinWheelModal = function() {
      const session = getSession();
      if (!session || session.role !== "customer") {
        openAuthModalForAction(() => {
          openSpinWheelModal();
        });
        return;
      }

      const cfg = getActiveStoreConfig();
      const tgGrpUrl = safeUrl(cfg.tgGroupUrl, DEFAULT_STORE_CONFIG.tgGroupUrl);
      const spData = getUserSpinData(session.email);
      const avail = getSpinAvailability(session.email);
      const items = getActiveSpinItems();
      const sliceDeg = 360 / items.length;
      const colors = ["#22c55e", "#3b82f6", "#a855f7", "#06b6d4", "#f59e0b", "#ed145b", "#10b981", "#6366f1"];
      const gradientStops = items.map((it, idx) => {
        const c = it.color || colors[idx % colors.length];
        const start = (idx * sliceDeg).toFixed(2);
        const end = ((idx + 1) * sliceDeg).toFixed(2);
        return `${c} ${start}deg ${end}deg`;
      }).join(", ");

      modalContainer.classList.remove("hidden");
      modalContainer.innerHTML = `
        <div class="modal-sheet" style="text-align:center;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <h2 style="margin:0; font-size:19px;">🎡 লাকি স্পিন হুইল</h2>
            <button type="button" class="btn-ghost btn-mini" onclick="closeModal()">✕</button>
          </div>

          <div id="spinTelegramGate" class="${spData.joinedTelegram ? "hidden" : ""}" style="background:rgba(6,182,212,0.12); border:1px solid rgba(6,182,212,0.4); border-radius:14px; padding:16px; margin:12px 0;">
            <div style="font-size:32px; margin-bottom:6px;">✈️</div>
            <strong style="font-size:15px; color:#67e8f9; display:block; margin-bottom:6px;">স্পিন করতে টেলিগ্রাম চ্যানেল/গ্রুপে জয়েন হন!</strong>
            <p class="panel-sub" style="margin-bottom:10px;">১. নিচের লিঙ্কে গিয়ে টেলিগ্রামে জয়েন করুন।<br/>২. কমপক্ষে ${REQUIRED_TG_VISIT_SECONDS} সেকেন্ড পর কনফার্ম চাপুন। জয়েন না করে মিথ্যা কনফার্ম করলে বোনাস/অফার বাতিল বলে গণ্য হবে।</p>
            <div id="tgJoinCheckHint" style="font-size:12px; color:#cbd5e1; margin-bottom:10px; font-weight:700;">প্রথমে টেলিগ্রাম লিঙ্কে ক্লিক করুন।</div>
            <div class="action-pair" style="justify-content:center;">
              <a href="${escapeHtml(tgGrpUrl)}" target="_blank" rel="noopener noreferrer" onclick="recordTelegramJoinClick()" style="text-decoration:none; background:#0088cc; color:#fff; padding:9px 14px; border-radius:10px; font-weight:800; font-size:13px;">✈️ টেলিগ্রামে জয়েন হন</a>
              <button type="button" id="confirmTgJoinBtn" class="btn-ok btn-mini" onclick="markTelegramJoinedForSpin()">✓ হ্যাঁ, আমি টেলিগ্রামে জয়েন করেছি</button>
            </div>
          </div>

          <div id="spinWheelControls" class="${spData.joinedTelegram ? "" : "hidden"}">
            <p class="panel-sub">${escapeHtml(avail.reasonText)} ${avail.remainingMs > 0 ? `<br/><strong style="color:#fbbf24;">বাকি সময়: ${escapeHtml(formatRemainingCooldown(avail.remainingMs))}</strong>` : ""}</p>
            <div class="spin-wheel-wrap">
              <div class="spin-pointer"></div>
              <div id="luckyWheelDisc" class="spin-wheel-disc" style="background: conic-gradient(${gradientStops}); transform: rotate(${currentWheelRotation}deg);">
                <div class="spin-center-cap">SPIN</div>
              </div>
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin:10px 0;">
              ${items.map((it, idx) => `
                <span style="font-size:11px; padding:3px 8px; border-radius:999px; background:rgba(255,255,255,0.06); border:1px solid ${it.color || colors[idx % colors.length]}; color:#e2e8f0;">
                  ${escapeHtml(it.label)}
                </span>
              `).join("")}
            </div>

            <div id="spinResultMessage" class="msg-line" style="font-size:14px; color:#4ade80; min-height:24px;">
              ${!avail.allowed ? `<span style="color:#f87171;">${escapeHtml(avail.reasonText)}</span>` : ""}
            </div>

            <button type="button" id="startSpinBtn" class="btn-ok" style="background:linear-gradient(135deg,#9333ea,#3b82f6);" ${!avail.allowed ? "disabled" : ""} onclick="triggerSpinWheelAction()">
              ${avail.allowed ? "🎡 এখনই স্পিন করুন" : "⏳ আজকের স্পিন শেষ"}
            </button>
          </div>
        </div>
      `;
    };

    window.triggerSpinWheelAction = function() {
      if (isSpinningWheel) return;
      const session = getSession();
      if (!session || session.role !== "customer") return;

      const spData = getUserSpinData(session.email);
      if (!spData.joinedTelegram) {
        alert("আগে টেলিগ্রাম চ্যানেল/গ্রুপে জয়েন হয়ে কনফার্ম করুন!");
        return;
      }

      const avail = getSpinAvailability(session.email);
      if (!avail.allowed) {
        alert(avail.reasonText);
        return;
      }

      const items = getActiveSpinItems();
      const { item: wonItem, index: wonIndex } = pickWeightedSpinPrize(items);
      const sliceDeg = 360 / items.length;
      const targetCenterAngle = wonIndex * sliceDeg + sliceDeg / 2;
      const extraSpins = 360 * (5 + Math.floor(Math.random() * 3));
      const nextAngle = currentWheelRotation + extraSpins + (360 - targetCenterAngle - (currentWheelRotation % 360));
      currentWheelRotation = nextAngle;

      isSpinningWheel = true;
      const btn = document.getElementById("startSpinBtn");
      const disc = document.getElementById("luckyWheelDisc");
      const resEl = document.getElementById("spinResultMessage");
      if (btn) {
        btn.disabled = true;
        btn.textContent = "স্পিন ঘুরছে...";
      }
      if (resEl) resEl.textContent = "ভাগ্য যাচাই হচ্ছে...";
      if (disc) {
        disc.style.transform = `rotate(${currentWheelRotation}deg)`;
      }

      setTimeout(() => {
        isSpinningWheel = false;
        const discountVal = Math.max(0, Number(wonItem.discount) || 0);
        saveUserSpinData(session.email, {
          joinedTelegram: true,
          activeDiscount: discountVal,
          lastPrizeLabel: wonItem.label,
          spinCount: (spData.spinCount || 0) + 1,
          lastSpinAt: Date.now()
        });
        if (resEl) {
          resEl.innerHTML = `🎉 অভিনন্দন! আপনি পেয়েছেন: <strong>${escapeHtml(wonItem.label)}</strong>`;
        }
        if (btn) {
          btn.disabled = false;
          btn.textContent = "✓ ঠিক আছে";
          btn.onclick = function() { closeModal(); };
        }
      }, 4300);
    };

    function syncNavActive() {
      navButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.tab === activeTab));
    }

    function applyAdminSubTabUI(shouldScroll = false) {
      const session = getSession();
      if (!session || session.role !== "admin") return;

      adminSubTabsBar.classList.remove("hidden");
      document.querySelectorAll("#adminSubTabsBar .admin-tab-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.admintab === activeAdminTab);
      });

      adminOrdersSection.classList.toggle("hidden", activeAdminTab !== "orders");
      adminPriceManager.classList.toggle("hidden", activeAdminTab !== "packages");
      adminSpinManager.classList.toggle("hidden", activeAdminTab !== "spin");
      adminStoreCustomizer.classList.toggle("hidden", activeAdminTab !== "store");
      adminPaymentSettings.classList.toggle("hidden", activeAdminTab !== "payment");
      adminMemberMonitor.classList.toggle("hidden", activeAdminTab !== "members");

      if (shouldScroll) {
        const targetMap = {
          orders: adminOrdersSection,
          packages: adminPriceManager,
          spin: adminSpinManager,
          store: adminStoreCustomizer,
          payment: adminPaymentSettings,
          members: adminMemberMonitor
        };
        const targetEl = targetMap[activeAdminTab];
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }

    document.querySelectorAll("#adminSubTabsBar .admin-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeAdminTab = btn.dataset.admintab;
        applyAdminSubTabUI(true);
      });
    });

    function formatTime(totalSeconds) {
      const mins = Math.floor(totalSeconds / 60);
      const secs = totalSeconds % 60;
      return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }

    function getFlashRemainingSeconds() {
      const nowSec = Math.floor(Date.now() / 1000);
      const rem = FLASH_SALE_CYCLE_SECONDS - (nowSec % FLASH_SALE_CYCLE_SECONDS);
      return rem > 0 ? rem : FLASH_SALE_CYCLE_SECONDS;
    }

    function updateFlashSaleBar() {
      const timerEl = document.getElementById("flashSaleTimer");
      const stockEl = document.getElementById("flashStockInfo");
      if (timerEl) {
        timerEl.textContent = `⏳ ${formatTime(getFlashRemainingSeconds())}`;
      }
      if (stockEl) {
        const pkgs = getActivePackages();
        const availableCount = pkgs.filter((p) => !p.soldout).length;
        const leftStock = Math.max(3, (availableCount * 2) - ((Math.floor(Date.now() / 60000)) % 4));
        stockEl.textContent = `সীমিত সময়ের ফ্ল্যাশ স্টক বাকি: ~${leftStock}টি`;
      }
    }

    window.quickSelectFlashPackage = function() {
      if (!isServicePageOpen) {
        openServiceSubPage(serviceTypeInput.value || "UID TopUp");
      }
      const availableCards = Array.from(packageGrid.querySelectorAll(".pkg-card:not(.soldout)"));
      if (!availableCards.length) return;
      const targetCard = availableCards[Math.min(2, availableCards.length - 1)] || availableCards[0];
      packageGrid.querySelectorAll(".pkg-card").forEach((b) => b.classList.remove("active"));
      targetCard.classList.add("active");
      packageNameInput.value = targetCard.dataset.value;
      packageNameInput.dataset.price = targetCard.dataset.price;
      const uidInput = document.getElementById("playerUid");
      if (uidInput) {
        uidInput.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => uidInput.focus(), 250);
      }
      formStatus.textContent = `${targetCard.dataset.value}`;
    };

    function getRemainingOrderSeconds(createdAt) {
      if (!createdAt) return Math.floor(ORDER_TIMEOUT_DURATION_MS / 1000);
      const elapsedSec = Math.floor((Date.now() - new Date(createdAt).getTime()) / 1000);
      return Math.max(0, Math.floor(ORDER_TIMEOUT_DURATION_MS / 1000) - elapsedSec);
    }

    function isOrderExpired(order) {
      if (!order || String(order.status || "").trim() !== "Pending" || order.service === "Add Money" || order.service === "Admin Wallet Adjust") return false;
      return getRemainingOrderSeconds(order.createdAt) <= 0;
    }

    async function processExpiredOrdersIfNeeded() {
      if (isAutoCancelling || isSavingState) return false;
      const hasExpired = (cachedState.orders || []).some((o) => isOrderExpired(o));
      if (!hasExpired) return false;

      isAutoCancelling = true;
      try {
        const state = await fetchCloudState();
        let changed = false;
        const cancelledList = [];

        state.orders = (state.orders || []).map((item) => {
          if (isOrderExpired(item)) {
            changed = true;
            const updatedItem = {
              ...item,
              txType: item.txType || "refund_credit",
              status: "Cancelled",
              autoRefunded: true,
              autoTimeoutRefunded: true,
              cancelReason: AUTO_CANCEL_NOTICE_TEXT,
              cancelledAt: new Date().toISOString()
            };
            cancelledList.push(updatedItem);
            return updatedItem;
          }
          return item;
        });

        if (changed) {
          await saveCloudState(state);
          renderAll(state);
          for (const cOrd of cancelledList) {
            await sendTelegramMessage(
              `⏱️ <b>অর্ডার অটো ক্যানসেল ও রিফান্ড!</b>\n` +
              `🆔 <b>ID:</b> <code>${escapeHtml(cOrd.id)}</code>\n` +
              `📧 <b>Gmail:</b> ${escapeHtml(cOrd.customerEmail)}\n` +
              `🎮 <b>UID:</b> ${escapeHtml(cOrd.uid || "N/A")}\n` +
              `💎 <b>Package:</b> ${escapeHtml(cOrd.package)}\n` +
              `♻️ <b>Refund:</b> ${Number(cOrd.price) || 0} TK`,
              false
            );
          }
        }
        return changed;
      } catch (err) {
        console.error(err);
        return false;
      } finally {
        isAutoCancelling = false;
      }
    }

    async function silentLiveSync() {
      if (isLiveSyncing || isAutoCancelling || isSavingState) return;
      const activeEl = document.activeElement;
      const isTyping = activeEl && (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA" || activeEl.tagName === "SELECT");
      if (isTyping) return;

      isLiveSyncing = true;
      try {
        const freshState = await fetchCloudState();
        const prevJson = JSON.stringify(cachedState);
        const nextJson = JSON.stringify(freshState);
        if (prevJson !== nextJson) {
          renderAll(freshState);
        }
        await processExpiredOrdersIfNeeded();
      } catch (err) {
        console.error("Live sync error:", err);
      } finally {
        isLiveSyncing = false;
      }
    }

    function startOrderWatchLoop() {
      if (orderWatchInterval) clearInterval(orderWatchInterval);
      updateFlashSaleBar();
      orderWatchInterval = setInterval(async () => {
        updateFlashSaleBar();
        updateSpinBannerUI();

        const timerEls = document.querySelectorAll(".order-countdown-timer[data-created]");
        timerEls.forEach((el) => {
          const created = el.getAttribute("data-created");
          const rem = getRemainingOrderSeconds(created);
          if (rem > 0) {
            el.textContent = `⏳ অটো-ক্যানসেল টাইমার বাকি: ${formatTime(rem)}`;
            el.style.color = "#fbbf24";
          } else {
            el.textContent = "⏱️ সময় শেষ! অটো ক্যানসেল ও রিফান্ড প্রসেস হচ্ছে...";
            el.style.color = "#f87171";
          }
        });

        await processExpiredOrdersIfNeeded();
      }, 1000);

      if (!liveSyncInterval) {
        liveSyncInterval = setInterval(silentLiveSync, LIVE_SYNC_INTERVAL_MS);
        document.addEventListener("visibilitychange", () => {
          if (!document.hidden) silentLiveSync();
        });
      }
    }

    function statusClass(status) {
      const s = String(status || "").toLowerCase();
      if (s === "completed" || s === "resolved") return "tag-done";
      if (s === "cancelled") return "tag-cancel";
      return "tag-pending";
    }

    function getTxModeLabel(order) {
      if (!order) return "Order";
      if (order.service === "Admin Wallet Adjust" || order.txType === "admin_manual_adjust") {
        return "Admin Wallet Adjust";
      }
      if (order.service === "Add Money" || order.txType === "bkash_rocket_payment") {
        return "বিকাশ/রকেট পেমেন্ট";
      }
      if (String(order.senderPhone || "").startsWith("Wallet") || order.txType === "wallet_payment") {
        return "ওয়ালেট পেমেন্ট";
      }
      if (order.status === "Cancelled" || order.txType === "refund_credit") {
        return "রিফান্ড প্রসেসিং";
      }
      return "বিকাশ/রকেট অর্ডার";
    }

    function matchesUser(itemEmail, sessionEmail) {
      return normalizeEmail(itemEmail) === normalizeEmail(sessionEmail);
    }

    function generateSupportPin(email) {
      let hash = 0;
      const str = normalizeEmail(email);
      for (let i = 0; i < str.length; i++) {
        hash = (hash * 31 + str.charCodeAt(i)) % 9000;
      }
      return String(1000 + Math.abs(hash));
    }

    function getUserTotalSpend(orders, email) {
      return orders
        .filter((o) => matchesUser(o.customerEmail, email) && o.service !== "Add Money" && o.service !== "Admin Wallet Adjust" && o.status !== "Cancelled")
        .reduce((sum, o) => sum + (Number(o.price) || 0), 0);
    }

    function getRankDetailsBySpend(totalSpend) {
      const spend = Math.max(0, Number(totalSpend) || 0);
      let currentTier = RANK_TIERS[0];

      for (let i = 0; i < RANK_TIERS.length; i++) {
        const tier = RANK_TIERS[i];
        if (tier.maxSpend === null) {
          if (spend >= tier.minSpend) {
            currentTier = tier;
          }
        } else if (spend >= tier.minSpend && spend < tier.maxSpend) {
          currentTier = tier;
          break;
        }
      }

      if (currentTier.maxSpend === null) {
        return {
          tier: currentTier,
          pct: 100,
          hint: "অভিনন্দন! আপনি সর্বোচ্চ Legend র‍্যাঙ্কে আছেন"
        };
      }

      const span = Math.max(1, currentTier.maxSpend - currentTier.minSpend);
      const rawPct = Math.round(((spend - currentTier.minSpend) / span) * 100);
      const pct = spend === 0 ? 0 : Math.min(100, Math.max(5, rawPct));
      const needed = Math.max(0, currentTier.maxSpend - spend);
      const nextTier = RANK_TIERS[currentTier.level] || null;
      const nextName = nextTier ? nextTier.name : "পরবর্তী ধাপ";

      return {
        tier: currentTier,
        pct,
        hint: `${nextName} লেভেলে যেতে আরও ${needed} TK খরচ করুন`
      };
    }

    function computeUserWallet(orders, email) {
      const targetEmail = normalizeEmail(email);
      const userItems = (Array.isArray(orders) ? orders : [])
        .filter((o) => o && normalizeEmail(o.customerEmail) === targetEmail);

      let lastAnchorIdx = -1;
      for (let i = userItems.length - 1; i >= 0; i--) {
        if (userItems[i].service === "Admin Wallet Adjust") {
          lastAnchorIdx = i;
          break;
        }
      }

      let wallet = 0;

      if (lastAnchorIdx >= 0) {
        const anchor = userItems[lastAnchorIdx];
        if (typeof anchor.resultingBalance === "number" && Number.isFinite(anchor.resultingBalance)) {
          wallet = Math.max(0, Number(anchor.resultingBalance));
        } else if (anchor.forceExactBalance || anchor.forceZeroBalance) {
          wallet = Math.max(0, Number(anchor.targetBalance ?? (anchor.forceZeroBalance ? 0 : anchor.price)) || 0);
        } else {
          wallet = Math.max(0, Number(anchor.price) || 0);
        }
      }

      for (let i = (lastAnchorIdx >= 0 ? lastAnchorIdx + 1 : 0); i < userItems.length; i++) {
        const o = userItems[i];
        if (o.service === "Admin Wallet Adjust") continue;

        if (o.service === "Add Money" && o.status === "Completed") {
          wallet += (Number(o.price) || 0);
        } else if (o.service !== "Add Money") {
          if (o.status === "Cancelled" && !o.preventWalletRefund) {
            wallet += (Number(o.price) || 0);
          } else if (o.status !== "Cancelled" && String(o.senderPhone || "").startsWith("Wallet")) {
            wallet -= (Number(o.price) || 0);
            if (wallet < 0) wallet = 0;
          }
        }
      }

      return Math.max(0, Math.round(wallet));
    }

    function updateCustomerStats(orders, email) {
      const myOrders = orders.filter((o) => matchesUser(o.customerEmail, email) && o.service !== "Add Money" && o.service !== "Admin Wallet Adjust");
      const validOrders = myOrders.filter((o) => o.status !== "Cancelled");
      const totalSpend = getUserTotalSpend(orders, email);

      const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
      const weeklySpend = validOrders
        .filter((o) => o.createdAt && new Date(o.createdAt).getTime() >= sevenDaysAgo)
        .reduce((sum, o) => sum + (Number(o.price) || 0), 0);

      statOrdersCount.textContent = String(myOrders.length);
      statTotalSpend.textContent = `${totalSpend} TK`;
      statWeeklySpend.textContent = `${weeklySpend} TK`;
      supportPinVal.textContent = generateSupportPin(email);

      const rankInfo = getRankDetailsBySpend(totalSpend);
      rankBadgeIcon.textContent = rankInfo.tier.icon;
      rankLevelLabel.textContent = `Level ${rankInfo.tier.level} • ${rankInfo.tier.name}`;
      rankTierName.textContent = rankInfo.tier.name;
      rankSubTagline.textContent = `${rankInfo.tier.name} — আপনার মোট খরচ ${totalSpend} TK।`;
      statRankValue.textContent = rankInfo.tier.name;
      rankProgressFill.style.width = `${rankInfo.pct}%`;
      rankProgressHint.textContent = rankInfo.hint;
    }

    function renderMemberMonitor(state) {
      const session = getSession();
      if (!session || session.role !== "admin") {
        memberMonitorList.innerHTML = "";
        return;
      }

      const users = (Array.isArray(state.users) ? state.users : []).filter((u) => normalizeEmail(u && u.email).includes("@"));
      const orders = Array.isArray(state.orders) ? state.orders : [];
      const tgList = Array.isArray(state.tgVerifiedUsers) ? state.tgVerifiedUsers : [];
      const q = String(memberSearchQuery || "").trim().toLowerCase();

      const filteredUsers = users.filter((u) => !q || normalizeEmail(u.email).includes(q));
      if (!filteredUsers.length) {
        memberMonitorList.innerHTML = "<p class='panel-sub'>কোনো সদস্য পাওয়া যায়নি।</p>";
        return;
      }

      memberMonitorList.innerHTML = filteredUsers.map((u, idx) => {
        const email = normalizeEmail(u.email);
        const totalSpend = getUserTotalSpend(orders, email);
        const walletBal = computeUserWallet(orders, email);
        const userOrdersCount = orders.filter((o) => matchesUser(o.customerEmail, email) && o.service !== "Add Money" && o.service !== "Admin Wallet Adjust").length;
        const rankInfo = getRankDetailsBySpend(totalSpend);
        const tgDone = tgList.includes(email);
        const passDisplay = u.password && String(u.password).trim()
          ? `<code style="color:#93c5fd;">${escapeHtml(u.password)}</code>`
          : `<span style="color:#fbbf24;">পাসওয়ার্ড সেট করা নেই (নিচে সেট করুন)</span>`;

        return `
          <div class="member-card">
            <div class="member-head">
              <div>
                <strong>${escapeHtml(email)}</strong>
                <div style="font-size:11px; color:var(--muted);">বর্তমান পাসওয়ার্ড: ${passDisplay} • TG জয়েন দাবি: <strong style="color:${tgDone ? "#4ade80" : "#94a3b8"};">${tgDone ? "হ্যাঁ" : "না"}</strong></div>
              </div>
              <span class="tag tag-done">${escapeHtml(rankInfo.tier.icon)} ${escapeHtml(rankInfo.tier.name)} (Lv.${rankInfo.tier.level})</span>
            </div>

            <div class="member-meta">
              <div><strong>মোট খরচ:</strong> ${totalSpend} TK</div>
              <div><strong>লাইভ ওয়ালেট:</strong> <span id="memberWalletVal_${idx}" style="color:#4ade80; font-weight:800;">${walletBal} TK</span></div>
              <div><strong>মোট অর্ডার:</strong> ${userOrdersCount}</div>
              <div><strong>PIN:</strong> ${generateSupportPin(email)}</div>
            </div>

            <div class="action-pair" style="margin-top:10px;">
              <input type="number" id="walletAdjAmt_${idx}" placeholder="টাকার পরিমাণ (যেমন: 160 বা 10)" min="0" style="width:170px; padding:7px 10px; font-size:12px;" />
              <button type="button" class="btn-no btn-mini" onclick="adminAdjustUserWallet(${JSON.stringify(email)}, 'walletAdjAmt_${idx}', 'deduct')">- মাইনাস করুন</button>
              <button type="button" class="btn-ok btn-mini" onclick="adminAdjustUserWallet(${JSON.stringify(email)}, 'walletAdjAmt_${idx}', 'add')">+ যোগ করুন</button>
              <button type="button" class="btn-ghost btn-mini" onclick="adminAdjustUserWallet(${JSON.stringify(email)}, 'walletAdjAmt_${idx}', 'setExact')">ব্যালেন্স সেট করুন</button>
              <button type="button" class="btn-ghost btn-mini" onclick="adminAdjustUserWallet(${JSON.stringify(email)}, 'walletAdjAmt_${idx}', 'zero')">0 করুন</button>
            </div>

            <div class="action-pair" style="margin-top:8px;">
              <input type="text" id="resetPassInput_${idx}" placeholder="নতুন পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)" style="flex:1; min-width:160px; padding:7px 10px; font-size:12px;" />
              <button type="button" class="btn-ghost btn-mini" onclick="adminResetMemberPassword(${JSON.stringify(email)}, 'resetPassInput_${idx}')">পাসওয়ার্ড ঠিক করুন</button>
            </div>
          </div>
        `;
      }).join("");
    }

    window.adminAdjustUserWallet = async function(targetEmail, inputId, direction) {
      const session = getSession();
      if (!session || session.role !== "admin") return;
      const inp = document.getElementById(inputId);
      const rawVal = inp ? Number(inp.value) : 0;
      const amount = Math.floor(rawVal);

      if (direction === "setExact") {
        if (!Number.isFinite(amount) || amount < 0) {
          memberMonitorMsg.textContent = "০ বা তার বেশি সঠিক ব্যালেন্স লিখুন।";
          return;
        }
      } else if (direction !== "zero") {
        if (!Number.isFinite(amount) || amount <= 0) {
          memberMonitorMsg.textContent = "সঠিক টাকার পরিমাণ (১ বা তার বেশি) লিখুন।";
          return;
        }
      }

      memberMonitorMsg.textContent = "ওয়ালেট ব্যালেন্স সেভ ও আপডেট হচ্ছে...";
      try {
        let state = cachedState;
        try {
          state = await fetchCloudState();
        } catch {
          state = readLocalBackup() || { ...cachedState };
        }

        const normEmail = normalizeEmail(targetEmail);
        const nowIso = new Date().toISOString();
        const currentWallet = computeUserWallet(state.orders, normEmail);

        let nextWallet = 0;
        let labelText = "";

        if (direction === "zero") {
          nextWallet = 0;
          labelText = `0 TK Reset (was ${currentWallet} TK)`;
        } else if (direction === "setExact") {
          nextWallet = Math.max(0, amount);
          labelText = `Set Exact Balance: ${nextWallet} TK (was ${currentWallet} TK)`;
        } else if (direction === "add") {
          nextWallet = Math.max(0, currentWallet + amount);
          labelText = `+${amount} TK Added -> New Balance: ${nextWallet} TK`;
        } else {
          nextWallet = Math.max(0, currentWallet - amount);
          labelText = `-${amount} TK Deducted -> New Balance: ${nextWallet} TK`;
        }

        const adjRecord = {
          id: "WLT" + Date.now() + "_" + Math.floor(Math.random() * 1000),
          customerEmail: normEmail,
          service: "Admin Wallet Adjust",
          txType: "admin_manual_adjust",
          package: labelText,
          price: nextWallet,
          targetBalance: nextWallet,
          resultingBalance: nextWallet,
          forceExactBalance: true,
          forceZeroBalance: nextWallet === 0,
          silentAdjust: true,
          uid: "N/A",
          senderPhone: "Admin Panel",
          trxId: "ADMIN-" + Date.now().toString().slice(-6),
          status: "Completed",
          createdAt: nowIso
        };

        state.orders = [...(state.orders || []), adjRecord];
        try {
          await saveCloudState(state);
        } catch {
          saveLocalBackup(state);
          cachedState = { ...state };
        }
        renderAll(state);

        if (inp) inp.value = "";
        const verifiedWallet = computeUserWallet(state.orders, normEmail);
        memberMonitorMsg.textContent = `✅ সেভ হয়েছে! ${normEmail} এর নতুন ওয়ালেট ব্যালেন্স: ${verifiedWallet} TK।`;
      } catch (err) {
        memberMonitorMsg.textContent = `ত্রুটি: ${err.message}`;
      }
    };

    window.toggleOrderWalletRefund = async function(orderId) {
      const session = getSession();
      if (!session || session.role !== "admin") return;
      try {
        let state = cachedState;
        try {
          state = await fetchCloudState();
        } catch {
          state = readLocalBackup() || { ...cachedState };
        }

        state.orders = (state.orders || []).map((item) => {
          if (item.id !== orderId) return item;
          return {
            ...item,
            preventWalletRefund: !Boolean(item.preventWalletRefund),
            updatedAt: new Date().toISOString()
          };
        });
        try {
          await saveCloudState(state);
        } catch {
          saveLocalBackup(state);
          cachedState = { ...state };
        }
        renderAll(state);
      } catch (err) {
        alert(err.message);
      }
    };

    window.adminResetMemberPassword = async function(targetEmail, inputId) {
      const session = getSession();
      if (!session || session.role !== "admin") return;
      const inp = document.getElementById(inputId);
      const newPass = inp ? String(inp.value || "").trim() : "";
      if (newPass.length < 6) {
        memberMonitorMsg.textContent = "নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।";
        return;
      }

      memberMonitorMsg.textContent = "পাসওয়ার্ড আপডেট হচ্ছে...";
      try {
        let state = cachedState;
        try {
          state = await fetchCloudState();
        } catch {
          state = readLocalBackup() || { ...cachedState };
        }

        let found = false;
        state.users = (state.users || [])
          .filter((u) => normalizeEmail(u && u.email).includes("@"))
          .map((u) => {
            if (normalizeEmail(u.email) === normalizeEmail(targetEmail)) {
              found = true;
              return { ...u, email: normalizeEmail(u.email), password: newPass, updatedAt: new Date().toISOString() };
            }
            return u;
          });
        if (!found) {
          state.users.push({ email: normalizeEmail(targetEmail), password: newPass, createdAt: new Date().toISOString() });
        }
        try {
          await saveCloudState(state);
        } catch {
          saveLocalBackup(state);
          cachedState = { ...state };
        }
        renderAll(state);
        memberMonitorMsg.textContent = `${targetEmail} এর পাসওয়ার্ড সফলভাবে আপডেট হয়েছে!`;
      } catch (err) {
        memberMonitorMsg.textContent = err.message;
      }
    };

    function getActiveStoreConfig() {
      return { ...DEFAULT_STORE_CONFIG, ...(cachedState.storeConfig || {}) };
    }

    function applyStoreCustomizationUI() {
      const cfg = getActiveStoreConfig();
      document.getElementById("liveNoticeText").textContent = cfg.liveNotice;
      document.getElementById("specialOfferTitle").textContent = cfg.specialTitle;
      document.getElementById("specialOfferDesc").textContent = cfg.specialDesc;

      const tgSup = safeUrl(cfg.tgSupportUrl, DEFAULT_STORE_CONFIG.tgSupportUrl);
      const tgGrp = safeUrl(cfg.tgGroupUrl, DEFAULT_STORE_CONFIG.tgGroupUrl);
      const fbPg = safeUrl(cfg.fbPageUrl, DEFAULT_STORE_CONFIG.fbPageUrl);
      const waCh = safeUrl(cfg.waChatUrl, DEFAULT_STORE_CONFIG.waChatUrl);

      document.getElementById("linkTgSupport").href = tgSup;
      document.getElementById("linkTgGroup").href = tgGrp;
      document.getElementById("linkFbPage").href = fbPg;
      document.getElementById("linkWaChat").href = waCh;

      document.getElementById("labelTgSupport").textContent = tgSup.replace(/^https?:\/\//i, "");
      document.getElementById("labelTgGroup").textContent = tgGrp.replace(/^https?:\/\//i, "");
      document.getElementById("labelFbPage").textContent = fbPg.replace(/^https?:\/\//i, "");
      document.getElementById("labelWaChat").textContent = waCh.replace(/^https?:\/\//i, "");

      document.getElementById("supCardWa").href = waCh;
      document.getElementById("supTextWa").textContent = waCh.replace(/^https?:\/\//i, "");
      document.getElementById("supCardTg").href = tgSup;
      document.getElementById("supTextTg").textContent = tgSup.replace(/^https?:\/\//i, "");
    }

    function fillAdminStoreForm() {
      const cfg = getActiveStoreConfig();
      document.getElementById("adminPopupWarning").value = cfg.popupWarning;
      document.getElementById("adminSpecialTitle").value = cfg.specialTitle;
      document.getElementById("adminSpecialDesc").value = cfg.specialDesc;
      document.getElementById("adminLiveNotice").value = cfg.liveNotice;
      document.getElementById("adminTgSupportUrl").value = cfg.tgSupportUrl;
      document.getElementById("adminTgGroupUrl").value = cfg.tgGroupUrl;
      document.getElementById("adminFbPageUrl").value = cfg.fbPageUrl;
      document.getElementById("adminWaChatUrl").value = cfg.waChatUrl;
    }

    function getActivePackages() {
      return ensureDefaultPackagesPresent(cachedState.packages);
    }

    function syncServiceViewMode() {
      const currentService = serviceTypeInput.value;
      let targetType = "uid";
      if (currentService === "Free Fire Auto Likes") targetType = "likes";
      else if (currentService === "Glory Bot") targetType = "glory";

      homeCategoryDashboard.classList.toggle("hidden", isServicePageOpen);
      dedicatedServicePage.classList.toggle("hidden", !isServicePageOpen);

      document.querySelectorAll("#visualCategoryGrid .visual-cat-card").forEach((card) => {
        card.classList.toggle("active", card.dataset.service === currentService);
      });

      const catTitleEl = document.getElementById("activeCategoryTitle");
      if (catTitleEl) {
        catTitleEl.textContent = currentService;
      }

      if (uidFieldLabel && playerUidInput) {
        if (targetType === "glory") {
          uidFieldLabel.textContent = "গিল্ড আইডি / ইন-গেম UID কোড";
          playerUidInput.placeholder = "Guild ID বা UID লিখুন";
        } else {
          uidFieldLabel.textContent = "ইন-গেম UID কোড";
          playerUidInput.placeholder = "যেমন: 6817246793";
        }
      }

      if (serviceRulesList) {
        const rules = SERVICE_RULES_MAP[currentService] || SERVICE_RULES_MAP["UID TopUp"];
        serviceRulesList.innerHTML = rules.map((r) => `<li>${escapeHtml(r)}</li>`).join("");
      }
    }

    function renderPackageCards() {
      const pkgs = getActivePackages();
      const currentService = serviceTypeInput.value;
      let targetType = "uid";
      if (currentService === "Free Fire Auto Likes") targetType = "likes";
      else if (currentService === "Glory Bot") targetType = "glory";

      syncServiceViewMode();

      const filtered = pkgs.filter((p) => p.type === targetType);

      packageGrid.innerHTML = filtered.map((pkg, idx) => {
        const fullValue = `${pkg.label} - ${pkg.price} TK`;
        const isSoldout = Boolean(pkg.soldout);
        return `
          <div class="pkg-card ${isSoldout ? "soldout" : (idx === 0 ? "active" : "")}"
               data-id="${escapeHtml(pkg.id)}"
               data-value="${escapeHtml(fullValue)}"
               data-price="${Number(pkg.price) || 0}"
               data-soldout="${isSoldout ? "true" : "false"}">
            <div class="pkg-title">${escapeHtml(pkg.label)}</div>
            <div class="pkg-cost">${isSoldout ? `Sold Out — ${Number(pkg.price) || 0} TK` : `${Number(pkg.price) || 0} TK`}</div>
          </div>
        `;
      }).join("");

      const firstAvailable = packageGrid.querySelector(".pkg-card:not(.soldout)");
      if (firstAvailable) {
        packageGrid.querySelectorAll(".pkg-card").forEach((c) => c.classList.remove("active"));
        firstAvailable.classList.add("active");
        packageNameInput.value = firstAvailable.dataset.value;
        packageNameInput.dataset.price = firstAvailable.dataset.price;
      }

      packageGrid.querySelectorAll(".pkg-card").forEach((box) => {
        box.addEventListener("click", () => {
          if (box.dataset.soldout === "true") return;
          packageGrid.querySelectorAll(".pkg-card").forEach((b) => b.classList.remove("active"));
          box.classList.add("active");
          packageNameInput.value = box.dataset.value;
          packageNameInput.dataset.price = box.dataset.price;
        });
      });

      updateFlashSaleBar();
    }

    document.querySelectorAll("#visualCategoryGrid .visual-cat-card").forEach((card) => {
      card.addEventListener("click", () => {
        openServiceSubPage(card.dataset.service);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openServiceSubPage(card.dataset.service);
        }
      });
    });

    function renderPriceEditor() {
      const pkgs = getActivePackages();
      priceEditorGrid.innerHTML = pkgs.map((pkg) => `
        <div class="price-edit-item">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
            <small style="color:var(--muted); font-size:11px;">${pkg.type.toUpperCase()} প্যাকেজ</small>
            <div style="display:flex; gap:4px;">
              <button type="button" class="btn-mini ${pkg.soldout ? "btn-ok" : "btn-ghost"}" onclick="togglePackageStock('${escapeHtml(pkg.id)}')">
                ${pkg.soldout ? "In Stock" : "Sold Out"}
              </button>
              <button type="button" class="btn-mini btn-no" onclick="deletePackageItem('${escapeHtml(pkg.id)}')">✕</button>
            </div>
          </div>
          <div class="price-edit-row">
            <input type="text" data-pkg-label-id="${escapeHtml(pkg.id)}" value="${escapeHtml(pkg.label)}" required />
            <input type="number" data-pkg-id="${escapeHtml(pkg.id)}" value="${Number(pkg.price) || 0}" min="1" required />
          </div>
        </div>
      `).join("");
    }

    function renderSpinEditor() {
      if (adminSpinLimitMode) {
        adminSpinLimitMode.value = cachedState.spinLimitMode || "daily_1";
      }
      const items = getActiveSpinItems();
      const pinnedId = String(cachedState.pinnedSpinId || "").trim();
      const pinnedObj = items.find((it) => String(it.id) === pinnedId);

      if (pinnedSpinStatusBanner) {
        if (pinnedObj) {
          pinnedSpinStatusBanner.innerHTML = `🎯 <strong>ফিক্সড উইনার সক্রিয়:</strong> সবাই স্পিন করলে শুধু <strong>${escapeHtml(pinnedObj.label)} (${Number(pinnedObj.discount) || 0} TK ছাড়)</strong> উঠবে।`;
          pinnedSpinStatusBanner.style.color = "#4ade80";
        } else {
          pinnedSpinStatusBanner.textContent = "🎲 বর্তমানে র‍্যান্ডম মোড চালু আছে। নিচের যেকোনো অফারে ট্যাপ করলে শুধু সেটাই উঠবে।";
          pinnedSpinStatusBanner.style.color = "#93c5fd";
        }
      }

      if (spinTapSelectorGrid) {
        spinTapSelectorGrid.innerHTML = items.map((it) => {
          const isPinned = String(it.id) === pinnedId;
          return `
            <div class="spin-tap-card ${isPinned ? "pinned-winner" : ""}" onclick="setPinnedSpinPrize('${escapeHtml(it.id)}')">
              <div>
                <strong style="font-size:13px; display:block;">${escapeHtml(it.label)}</strong>
                <span style="font-size:11px; color:var(--muted);">ছাড়: ${Number(it.discount) || 0} TK</span>
              </div>
              <span class="tag ${isPinned ? "tag-done" : "tag-pending"}">${isPinned ? "✓ ফিক্সড" : "ট্যাপ করুন"}</span>
            </div>
          `;
        }).join("");
      }

      spinEditorGrid.innerHTML = items.map((it) => `
        <div class="price-edit-item">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
            <small style="color:var(--muted); font-size:11px;">ছাড়: ${Number(it.discount) || 0} TK • Weight: ${Number(it.weight) || 1}</small>
            <button type="button" class="btn-mini btn-no" onclick="deleteSpinPrizeItem('${escapeHtml(it.id)}')">✕</button>
          </div>
          <div class="price-edit-row" style="flex-wrap:wrap;">
            <input type="text" data-spin-label-id="${escapeHtml(it.id)}" value="${escapeHtml(it.label)}" required />
            <input type="number" data-spin-discount-id="${escapeHtml(it.id)}" value="${Number(it.discount) || 0}" min="0" title="ছাড় (টাকা)" required />
            <input type="number" data-spin-weight-id="${escapeHtml(it.id)}" value="${Number(it.weight) || 1}" min="1" max="100" title="সম্ভাবনা (Weight)" required />
          </div>
        </div>
      `).join("");
    }

    window.deleteSpinPrizeItem = async function(spinId) {
      const session = getSession();
      if (!session || session.role !== "admin") return;
      const current = getActiveSpinItems();
      if (current.length <= 2) {
        alert("স্পিন হুইলে কমপক্ষে ২টি আইটেম রাখতে হবে।");
        return;
      }
      try {
        const state = await fetchCloudState();
        state.spinItems = current.filter((s) => s.id !== spinId);
        if (state.pinnedSpinId === spinId) state.pinnedSpinId = "";
        await saveCloudState(state);
        renderAll(state);
      } catch (err) {
        alert(err.message);
      }
    };

    window.togglePackageStock = async function(pkgId) {
      const session = getSession();
      if (!session || session.role !== "admin") return;
      try {
        const state = await fetchCloudState();
        state.packages = getActivePackages().map((p) => p.id === pkgId ? { ...p, soldout: !p.soldout } : p);
        await saveCloudState(state);
        renderAll(state);
      } catch (err) {
        alert(err.message);
      }
    };

    window.deletePackageItem = async function(pkgId) {
      const session = getSession();
      if (!session || session.role !== "admin") return;
      try {
        const state = await fetchCloudState();
        state.packages = getActivePackages().filter((p) => p.id !== pkgId);
        await saveCloudState(state);
        renderAll(state);
      } catch (err) {
        alert(err.message);
      }
    };

    window.viewOrderReceipt = function(orderId) {
      const order = (cachedState.orders || []).find((o) => o.id === orderId);
      if (!order) return;
      const summaryText =
        `Order ID: ${order.id}\n` +
        `Type: ${getTxModeLabel(order)}\n` +
        `Status: ${order.status}\n` +
        `Service: ${order.service}\n` +
        `Package: ${order.package}\n` +
        `UID: ${order.uid || "N/A"}\n` +
        `Method/Sender: ${order.senderPhone || "N/A"}\n` +
        `TrxID: ${order.trxId || "N/A"}\n` +
        `Date: ${order.createdAt ? new Date(order.createdAt).toLocaleString("bn-BD") : "N/A"}`;

      modalContainer.classList.remove("hidden");
      modalContainer.innerHTML = `
        <div class="modal-sheet">
          <h2 style="margin:0 0 6px;">🧾 অর্ডার রিসিট / সামারি</h2>
          <p class="panel-sub">ID: <strong>${escapeHtml(order.id)}</strong></p>
          <div class="pay-box" style="line-height:1.75;">
            <div><strong>প্রসেসিং টাইপ:</strong> <span class="tx-mode-pill">${escapeHtml(getTxModeLabel(order))}</span></div>
            <div><strong>স্ট্যাটাস:</strong> <span class="tag ${statusClass(order.status)}">${escapeHtml(order.status)}</span></div>
            <div><strong>সার্ভিস:</strong> ${escapeHtml(order.service)}</div>
            <div><strong>প্যাকেজ:</strong> ${escapeHtml(order.package)}</div>
            <div><strong>UID:</strong> ${escapeHtml(order.uid || "N/A")}</div>
            <div><strong>পেমেন্ট তথ্য:</strong> ${escapeHtml(order.senderPhone || "N/A")}</div>
            <div><strong>TrxID:</strong> ${escapeHtml(order.trxId || "N/A")}</div>
            <div><strong>সময়:</strong> ${order.createdAt ? escapeHtml(new Date(order.createdAt).toLocaleString("bn-BD")) : "N/A"}</div>
          </div>
          <div class="action-pair">
            <button type="button" class="btn-ghost" onclick="closeModal()">বন্ধ করুন</button>
            <button type="button" class="btn-ok" onclick="copyToClipboard(${JSON.stringify(summaryText)}, this)">সামারি কপি</button>
          </div>
        </div>
      `;
    };

    function renderOrders(orders) {
      const session = getSession();
      if (!session) return;
      const q = String(orderSearchQuery || "").trim().toLowerCase();

      const trxCounts = {};
      for (const item of orders) {
        if (!item || item.service === "Admin Wallet Adjust") continue;
        const key = String(item.trxId || "").trim().toUpperCase();
        if (key && !key.startsWith("WALLET-")) {
          trxCounts[key] = (trxCounts[key] || 0) + 1;
        }
      }

      const filtered = orders.filter((o) => {
        if (o.service === "Admin Wallet Adjust" && session.role !== "admin") return false;
        const userOk = session.role === "admin" || matchesUser(o.customerEmail, session.email);
        const statusOk = activeOrderFilter === "All" || String(o.status) === activeOrderFilter;
        const searchOk = !q ||
          String(o.id || "").toLowerCase().includes(q) ||
          String(o.uid || "").toLowerCase().includes(q) ||
          String(o.trxId || "").toLowerCase().includes(q) ||
          String(o.customerEmail || "").toLowerCase().includes(q);
        return userOk && statusOk && searchOk;
      });

      if (!filtered.length) {
        ordersList.innerHTML = "<p class='panel-sub'>কোনো অর্ডার পাওয়া যায়নি।</p>";
        return;
      }

      ordersList.innerHTML = filtered.slice().reverse().map((order) => {
        const statusText = String(order.status || "").trim();
        const isPendingOrder = statusText === "Pending";
        const isCancelledOrder = statusText === "Cancelled";
        const isTimedPending = isPendingOrder && order.service !== "Add Money" && order.service !== "Admin Wallet Adjust";
        const remSec = isTimedPending ? getRemainingOrderSeconds(order.createdAt) : 0;
        const timerText = isTimedPending
          ? (remSec > 0 ? `⏳ অটো-ক্যানসেল টাইমার বাকি: ${formatTime(remSec)}` : "⏱️ সময় শেষ! অটো ক্যানসেল ও রিফান্ড প্রসেস হচ্ছে...")
          : "";
        const timerColor = remSec > 0 ? "#fbbf24" : "#f87171";
        const isAutoTimedOut = isCancelledOrder && order.service !== "Add Money" && order.service !== "Admin Wallet Adjust" && Boolean(order.autoTimeoutRefunded);
        const isCompletedOrder = statusText === "Completed" && order.service !== "Admin Wallet Adjust";
        const isRefundedCancel = isCancelledOrder && order.service !== "Add Money" && order.service !== "Admin Wallet Adjust" && !order.preventWalletRefund;
        const noticeText = order.cancelReason || AUTO_CANCEL_NOTICE_TEXT;

        const normTrxKey = String(order.trxId || "").trim().toUpperCase();
        const isDuplicateTrx = session.role === "admin" && normTrxKey && !normTrxKey.startsWith("WALLET-") && (trxCounts[normTrxKey] || 0) > 1;
        const showAdminDecisionButtons = session.role === "admin" && isPendingOrder && !isCancelledOrder;
        const showRefundToggle = session.role === "admin" && isCancelledOrder && order.service !== "Add Money" && order.service !== "Admin Wallet Adjust";

        return `
          <div class="order-box">
            <div class="order-head">
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <strong>${escapeHtml(order.id)}</strong>
                <span class="tx-mode-pill">${escapeHtml(getTxModeLabel(order))}</span>
                ${isDuplicateTrx ? `<span class="dup-trx-badge">⚠️ একই TrxID (${trxCounts[normTrxKey]}টি)</span>` : ""}
              </div>
              <span class="tag ${statusClass(statusText)}">${escapeHtml(statusText)}</span>
            </div>
            <div>${escapeHtml(order.service)} — <strong>${escapeHtml(order.package)}</strong></div>
            ${session.role === "admin" ? `<div>Customer: <strong>${escapeHtml(order.customerEmail)}</strong></div>` : ""}
            ${order.service !== "Add Money" && order.service !== "Admin Wallet Adjust" ? `<div>UID: <strong>${escapeHtml(order.uid)}</strong></div>` : ""}
            <div>Sender: ${escapeHtml(order.senderPhone || "N/A")} | TrxID: ${escapeHtml(order.trxId)}</div>
            ${isCompletedOrder
              ? `<div class="completed-success-notice">
                   ✅ <strong>অর্ডার সফলভাবে কমপ্লিট হয়েছে!</strong> আপনার ${escapeHtml(order.service === "Add Money" ? "ওয়ালেট ব্যালেন্স" : order.package)} সফলভাবে ডেলিভারি/আপডেট করা হয়েছে। ধন্যবাদ!
                 </div>`
              : ""}
            ${isAutoTimedOut
              ? `<div class="auto-cancel-notice">
                   <strong>⚠️ অটো ক্যানসেল ও রিফান্ড (${escapeHtml(Number(order.price) || 0)} TK ওয়ালেটে যুক্ত):</strong><br/>
                   ${escapeHtml(noticeText)}
                 </div>`
              : (isRefundedCancel
                  ? `<div style="margin-top:6px; font-size:12px; color:#4ade80; font-weight:700;">♻️ অর্ডার ক্যানসেল হওয়ায় ওয়ালেটে ${escapeHtml(Number(order.price) || 0)} TK রিফান্ড যোগ হয়েছে</div>`
                  : "")}
            ${isTimedPending ? `<div class="order-countdown-timer" data-created="${escapeHtml(order.createdAt || "")}" style="margin-top:8px; font-weight:700; font-size:12px; color:${timerColor};">${timerText}</div>` : ""}
            <div class="action-pair">
              <button type="button" class="btn-ghost btn-mini" onclick="viewOrderReceipt('${escapeHtml(order.id)}')">🧾 রিসিট</button>
              ${showAdminDecisionButtons
                ? `<button type="button" class="btn-ok btn-mini" onclick="updateOrderStatus('${escapeHtml(order.id)}', 'Completed')">Completed</button>
                   <button type="button" class="btn-no btn-mini" onclick="updateOrderStatus('${escapeHtml(order.id)}', 'Cancelled')">Cancelled</button>`
                : ""}
              ${showRefundToggle
                ? `<button type="button" class="btn-ghost btn-mini" onclick="toggleOrderWalletRefund('${escapeHtml(order.id)}')">
                     ${order.preventWalletRefund ? "♻️ রিফান্ড চালু করুন" : "🚫 রিফান্ড বাতিল"}
                   </button>`
                : ""}
            </div>
          </div>
        `;
      }).join("");

      startOrderWatchLoop();
    }

    function renderTickets(tickets) {
      const session = getSession();
      if (!session) return;
      const filtered = session.role === "admin"
        ? tickets
        : tickets.filter((t) => matchesUser(t.customerEmail, session.email));

      if (!filtered.length) {
        ticketsList.innerHTML = "<p class='panel-sub'>কোনো সাপোর্ট টিকিট নেই।</p>";
        return;
      }

      ticketsList.innerHTML = filtered.slice().reverse().map((ticket) => `
        <div class="order-box">
          <div class="order-head">
            <strong>${escapeHtml(ticket.id)}</strong>
            <span class="tag ${statusClass(ticket.status)}">${escapeHtml(ticket.status)}</span>
          </div>
          <div>Order ID: ${escapeHtml(ticket.orderId || "N/A")}</div>
          <div>${escapeHtml(ticket.message)}</div>
          ${session.role === "admin" && ticket.status !== "Resolved"
            ? `<div class="action-pair"><button type="button" class="btn-ok" onclick="resolveTicket('${escapeHtml(ticket.id)}')">Mark Resolved</button></div>`
            : ""}
        </div>
      `).join("");
    }

    function applySessionUI() {
      const session = getSession();
      formStatus.textContent = "";
      supportStatus.textContent = "";
      updateSpinBannerUI();

      if (!session) {
        miniWalletDisplay.classList.add("hidden");
        headerAvatarBtn.classList.add("hidden");
        logoutBtn.classList.add("hidden");
        profileCard.classList.add("hidden");
        tabSupport.classList.add("hidden");
        adminSubTabsBar.classList.add("hidden");
        adminOrdersSection.classList.remove("hidden");
        adminPaymentSettings.classList.add("hidden");
        adminPriceManager.classList.add("hidden");
        adminSpinManager.classList.add("hidden");
        adminStoreCustomizer.classList.add("hidden");
        adminMemberMonitor.classList.add("hidden");

        if (showAdminBox) {
          authSection.classList.add("hidden");
          tabOrder.classList.add("hidden");
          tabOrdersList.classList.add("hidden");
          adminAuthSection.classList.remove("hidden");
          adminAuthSection.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (activeTab === "orders") {
          authSection.classList.remove("hidden");
          tabOrder.classList.add("hidden");
          tabOrdersList.classList.add("hidden");
          adminAuthSection.classList.add("hidden");
          setAuthMode("register");
          custAuthMsg.textContent = "আপনার অর্ডার দেখতে আগে একটি অ্যাকাউন্ট তৈরি করুন বা সাইন ইন করুন।";
        } else if (activeTab === "account") {
          authSection.classList.remove("hidden");
          tabOrder.classList.add("hidden");
          tabOrdersList.classList.add("hidden");
          adminAuthSection.classList.add("hidden");
          setAuthMode("register");
          custAuthMsg.textContent = "অ্যাকাউন্ট ও ওয়ালেট দেখতে রেজিস্ট্রেশন বা সাইন ইন করুন।";
        } else {
          authSection.classList.add("hidden");
          adminAuthSection.classList.add("hidden");
          tabOrdersList.classList.add("hidden");
          tabOrder.classList.remove("hidden");
          syncServiceViewMode();
        }
        return;
      }

      logoutBtn.classList.remove("hidden");
      adminAuthSection.classList.add("hidden");
      authSection.classList.add("hidden");

      const isAdmin = session.role === "admin";
      if (!isAdmin) {
        miniWalletDisplay.classList.remove("hidden");
        headerAvatarBtn.classList.remove("hidden");
        walletPanel.classList.remove("hidden");
        rankDashboardCard.classList.remove("hidden");
        customerPinRow.classList.remove("hidden");
        adminSubTabsBar.classList.add("hidden");
        adminOrdersSection.classList.remove("hidden");
        adminPaymentSettings.classList.add("hidden");
        adminPriceManager.classList.add("hidden");
        adminSpinManager.classList.add("hidden");
        adminStoreCustomizer.classList.add("hidden");
        adminMemberMonitor.classList.add("hidden");
      } else {
        miniWalletDisplay.classList.add("hidden");
        headerAvatarBtn.classList.add("hidden");
        walletPanel.classList.add("hidden");
        rankDashboardCard.classList.add("hidden");
        customerPinRow.classList.add("hidden");
      }

      rolePill.textContent = isAdmin ? "ADMIN ACCESS" : "✓ Verified Account";
      profileTitle.textContent = isAdmin ? `Admin (${session.email})` : session.email.split("@")[0];
      customerStats.classList.toggle("hidden", isAdmin);

      if (isAdmin) {
        const pCfg = cachedState.paymentConfig || { bkashNum: DEFAULT_BKASH_NUM, rocketNum: DEFAULT_ROCKET_NUM };
        document.getElementById("panelBkashNum").value = pCfg.bkashNum || DEFAULT_BKASH_NUM;
        document.getElementById("panelRocketNum").value = pCfg.rocketNum || DEFAULT_ROCKET_NUM;
        renderPriceEditor();
        renderSpinEditor();
        fillAdminStoreForm();
        renderMemberMonitor(cachedState);
      }

      ordersHeading.textContent = isAdmin ? "সকল অর্ডার" : "আমার অর্ডারসমূহ";
      ticketsHeading.textContent = isAdmin ? "সাপোর্ট টিকিটসমূহ" : "আমার টিকিটসমূহ";
      supportFormBox.classList.toggle("hidden", isAdmin);

      profileCard.classList.add("hidden");
      tabOrder.classList.add("hidden");
      tabOrdersList.classList.add("hidden");
      tabSupport.classList.add("hidden");

      if (activeTab === "account") {
        profileCard.classList.remove("hidden");
        tabSupport.classList.remove("hidden");
      } else if (activeTab === "orders") {
        tabOrdersList.classList.remove("hidden");
        if (isAdmin) applyAdminSubTabUI(false);
      } else {
        if (isAdmin) {
          tabOrdersList.classList.remove("hidden");
          applyAdminSubTabUI(false);
        } else {
          tabOrder.classList.remove("hidden");
          syncServiceViewMode();
        }
      }
    }

    async function fetchCloudState() {
      const cleanBinId = String(JSONBIN_BIN_ID || "").trim();
      const cleanApiKey = String(JSONBIN_API_KEY || "").trim();
      const endpoint = `https://api.jsonbin.io/v3/b/${cleanBinId}/latest?meta=false&_t=${Date.now()}`;
      const res = await fetch(endpoint, {
        method: "GET",
        cache: "no-store",
        headers: { "X-Master-Key": cleanApiKey }
      });
      if (!res.ok) throw new Error(`Server Error HTTP ${res.status}`);
      const data = await res.json();
      const record = data && data.record ? data.record : data;
      const cleanUsers = (Array.isArray(record.users) ? record.users : [])
        .filter((u) => u && normalizeEmail(u.email).includes("@"))
        .map((u) => ({
          ...u,
          email: normalizeEmail(u.email),
          password: u.password ? String(u.password) : ""
        }));

      const normalized = {
        orders: Array.isArray(record.orders) ? record.orders : [],
        users: cleanUsers,
        tickets: Array.isArray(record.tickets) ? record.tickets : [],
        paymentConfig: record.paymentConfig || { bkashNum: DEFAULT_BKASH_NUM, rocketNum: DEFAULT_ROCKET_NUM },
        storeConfig: { ...DEFAULT_STORE_CONFIG, ...(record.storeConfig || {}) },
        packages: ensureDefaultPackagesPresent(record.packages),
        spinItems: Array.isArray(record.spinItems) && record.spinItems.length ? record.spinItems : DEFAULT_SPIN_ITEMS,
        spinLimitMode: record.spinLimitMode || "daily_1",
        pinnedSpinId: record.pinnedSpinId || "",
        tgVerifiedUsers: Array.isArray(record.tgVerifiedUsers) ? record.tgVerifiedUsers : []
      };
      saveLocalBackup(normalized);
      return normalized;
    }

    async function saveCloudState(nextState) {
      const cleanBinId = String(JSONBIN_BIN_ID || "").trim();
      const cleanApiKey = String(JSONBIN_API_KEY || "").trim();
      const endpoint = `https://api.jsonbin.io/v3/b/${cleanBinId}`;
      const cleanUsers = (nextState.users || [])
        .filter((u) => u && normalizeEmail(u.email).includes("@"))
        .map((u) => ({
          ...u,
          email: normalizeEmail(u.email),
          password: u.password ? String(u.password) : ""
        }));

      const payloadData = {
        orders: nextState.orders || [],
        users: cleanUsers,
        tickets: nextState.tickets || [],
        paymentConfig: nextState.paymentConfig || { bkashNum: DEFAULT_BKASH_NUM, rocketNum: DEFAULT_ROCKET_NUM },
        storeConfig: { ...DEFAULT_STORE_CONFIG, ...(nextState.storeConfig || {}) },
        packages: ensureDefaultPackagesPresent(nextState.packages),
        spinItems: Array.isArray(nextState.spinItems) && nextState.spinItems.length ? nextState.spinItems : DEFAULT_SPIN_ITEMS,
        spinLimitMode: nextState.spinLimitMode || "daily_1",
        pinnedSpinId: nextState.pinnedSpinId || "",
        tgVerifiedUsers: Array.isArray(nextState.tgVerifiedUsers) ? nextState.tgVerifiedUsers : []
      };

      saveLocalBackup(payloadData);
      cachedState = { ...payloadData };

      isSavingState = true;
      try {
        const res = await fetch(endpoint, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "X-Master-Key": cleanApiKey
          },
          body: JSON.stringify(payloadData)
        });
        if (!res.ok) throw new Error(`Cloud Save Error HTTP ${res.status}`);
        return await res.json();
      } finally {
        isSavingState = false;
      }
    }

    function showWelcomePopupModal() {
      if (popupShownInSession) return;
      popupShownInSession = true;
      const cfg = getActiveStoreConfig();

      modalContainer.classList.remove("hidden");
      modalContainer.innerHTML = `
        <div class="modal-sheet" style="text-align:center;">
          <div class="logo-badge" style="margin: 0 auto 14px; width: 76px; height: 76px; font-size: 28px;">
            <img src="${escapeHtml(LOGO_IMAGE_URL)}" alt="A.S FF TopUp" onerror="this.onerror=null; this.parentElement.textContent='AS';" />
          </div>
          <span style="display:inline-block; background:rgba(239,68,68,0.16); color:#fca5a5; padding:4px 14px; border-radius:999px; font-weight:800; font-size:12px; margin-bottom:10px;">⚠️ জরুরি সতর্কতা ও নীতিমালা</span>
          <h2 style="margin: 0 0 10px; font-size: 21px;">A.S FF TopUp — Official Store</h2>
          <p class="panel-sub" style="color:#fecaca; background:rgba(239,68,68,0.1); border:1px solid rgba(239,68,68,0.3); border-radius:12px; padding:12px; font-size:13px; line-height:1.65; text-align:left;">
            ${escapeHtml(cfg.popupWarning)}
          </p>
          <div class="pay-box" style="text-align:left; margin:14px 0; font-size:13px;">
            <div>✅ <strong>সার্ভিস সময়:</strong> সকাল ৮:০০ – রাত ১০:০০</div>
            <div style="margin-top:4px;">✅ <strong>সরাসরি যোগাযোগ:</strong> 01820313593 (WhatsApp / কল)</div>
          </div>
          <button type="button" class="btn-ok" style="margin-top:0;" onclick="closeModal()">আমি সতর্কতা বুঝেছি — এগিয়ে যান</button>
        </div>
      `;
    }

    function runSplashSequence() {
      const splash = document.getElementById("splashScreen");
      const fill = document.getElementById("splashLoaderFill");
      if (!splash || !fill) {
        showWelcomePopupModal();
        return;
      }
      let pct = 0;
      const step = setInterval(() => {
        pct += 16;
        if (pct >= 100) {
          pct = 100;
          fill.style.width = "100%";
          clearInterval(step);
          setTimeout(() => {
            splash.style.opacity = "0";
            splash.style.transform = "scale(1.04)";
            setTimeout(() => {
              splash.remove();
              showWelcomePopupModal();
            }, 380);
          }, 140);
        } else {
          fill.style.width = pct + "%";
        }
      }, 35);
    }

    function getAdminPanelUrl() {
      const baseUrl = /^https?:\/\//i.test(window.location.href)
        ? window.location.href.split("#")[0]
        : "";
      if (!baseUrl) return "";
      return baseUrl.includes("?") ? `${baseUrl}&admin=1` : `${baseUrl}?admin=1`;
    }

    async function sendTelegramMessage(captionText, withPhoto = false) {
      if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return;

      const adminUrl = getAdminPanelUrl();
      const replyMarkup = adminUrl
        ? {
            inline_keyboard: [
              [
                {
                  text: "🛡️ Admin Panel",
                  url: adminUrl
                }
              ]
            ]
          }
        : undefined;

      const plainText = captionText.replace(/<[^>]+>/g, "");

      try {
        if (withPhoto && LOGO_IMAGE_URL) {
          const payload = {
            chat_id: TELEGRAM_CHAT_ID,
            photo: LOGO_IMAGE_URL,
            caption: captionText,
            parse_mode: "HTML"
          };
          if (replyMarkup) payload.reply_markup = replyMarkup;

          const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendPhoto`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });

          if (!res.ok) {
            const fallbackPayload = {
              chat_id: TELEGRAM_CHAT_ID,
              text: plainText
            };
            if (replyMarkup) fallbackPayload.reply_markup = replyMarkup;

            await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(fallbackPayload)
            });
          }
        } else {
          const msgPayload = {
            chat_id: TELEGRAM_CHAT_ID,
            text: plainText
          };
          if (replyMarkup) msgPayload.reply_markup = replyMarkup;

          await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(msgPayload)
          });
        }
      } catch (err) {
        console.error(err);
      }
    }

    window.copyToClipboard = function(text, btnElement) {
      navigator.clipboard.writeText(text).then(() => {
        const orig = btnElement.textContent;
        btnElement.textContent = "কপি হয়েছে";
        setTimeout(() => { btnElement.textContent = orig; }, 1800);
      }).catch(() => {});
    };

    window.updateOrderStatus = async function(orderId, newStatus) {
      const session = getSession();
      if (!session || session.role !== "admin") return;

      const actionLabelBn = newStatus === "Completed" ? "Completed (সম্পন্ন)" : "Cancelled (বাতিল)";
      const confirmMsg = newStatus === "Cancelled"
        ? `অর্ডার ${orderId} কি সত্যিই Cancelled করবেন? (ওয়ালেটে রিফান্ড যুক্ত হবে)`
        : `অর্ডার ${orderId} কি সত্যিই ${actionLabelBn} করবেন?`;

      if (!window.confirm(confirmMsg)) return;

      try {
        const state = await fetchCloudState();
        let targetOrder = null;
        state.orders = state.orders.map((item) => {
          if (item.id !== orderId) return item;
          if (item.status === "Completed" || item.status === "Cancelled") {
            targetOrder = item;
            return item;
          }
          const refundedNow = newStatus === "Cancelled" && item.service !== "Add Money";
          const updated = {
            ...item,
            txType: newStatus === "Cancelled" && item.service !== "Add Money" ? "refund_credit" : (item.txType || "bkash_rocket_payment"),
            status: newStatus,
            autoRefunded: refundedNow,
            autoTimeoutRefunded: false,
            preventWalletRefund: false,
            cancelReason: "",
            updatedAt: new Date().toISOString()
          };
          targetOrder = updated;
          return updated;
        });
        await saveCloudState(state);
        renderAll(state);

        if (targetOrder) {
          const isDone = newStatus === "Completed";
          const refundLine = !isDone && targetOrder.service !== "Add Money"
            ? `\n♻️ <b>Wallet Refund:</b> ${Number(targetOrder.price) || 0} TK`
            : "";
          await sendTelegramMessage(
            `${isDone ? "✅" : "❌"} <b>অর্ডার স্ট্যাটাস আপডেট: ${escapeHtml(newStatus)}!</b>\n` +
            `🆔 <b>ID:</b> <code>${escapeHtml(targetOrder.id)}</code>\n` +
            `📧 <b>Gmail:</b> ${escapeHtml(targetOrder.customerEmail)}\n` +
            `🎮 <b>UID:</b> ${escapeHtml(targetOrder.uid || "N/A")}\n` +
            `💎 <b>Package:</b> ${escapeHtml(targetOrder.package)}${refundLine}`,
            false
          );
        }
      } catch (err) {
        alert(err.message);
      }
    };

    window.resolveTicket = async function(ticketId) {
      const session = getSession();
      if (!session || session.role !== "admin") return;
      try {
        const state = await fetchCloudState();
        state.tickets = state.tickets.map((t) => t.id === ticketId ? { ...t, status: "Resolved" } : t);
        await saveCloudState(state);
        renderAll(state);
      } catch (err) {
        alert(err.message);
      }
    };

    window.closeModal = function() {
      if (countdownInterval) { clearInterval(countdownInterval); countdownInterval = null; }
      if (processingTimeout) { clearTimeout(processingTimeout); processingTimeout = null; }
      modalContainer.classList.add("hidden");
      modalContainer.innerHTML = "";
    };

    function setAuthMode(mode) {
      authMode = mode;
      custAuthMsg.textContent = "";
      if (mode === "register") {
        modeRegisterBtn.classList.add("active");
        modeLoginBtn.classList.remove("active");
        authHeading.textContent = "অ্যাকাউন্ট তৈরি করুন";
        authSubmitBtn.textContent = "অ্যাকাউন্ট তৈরি করুন";
      } else {
        modeLoginBtn.classList.add("active");
        modeRegisterBtn.classList.remove("active");
        authHeading.textContent = "সাইন ইন করুন";
        authSubmitBtn.textContent = "সাইন ইন করুন";
      }
    }

    modeRegisterBtn.addEventListener("click", () => setAuthMode("register"));
    modeLoginBtn.addEventListener("click", () => setAuthMode("login"));
    openAdminBoxBtn.addEventListener("click", () => { showAdminBox = true; applySessionUI(); });
    closeAdminBoxBtn.addEventListener("click", () => { showAdminBox = false; applySessionUI(); });
    headerAvatarBtn.addEventListener("click", () => {
      activeTab = "account";
      syncNavActive();
      applySessionUI();
    });

    async function saveOrderImmediately(service, pkg, price, uid, senderPhone, trxId, skipDuplicateCheck = false, txTypeOverride = "") {
      const session = getSession();
      const normalizedTrx = String(trxId || "").trim().toUpperCase();
      let state = cachedState;
      try {
        state = await fetchCloudState();
      } catch {
        state = { ...cachedState };
      }

      if (!skipDuplicateCheck) {
        const duplicateTrx = (state.orders || []).some(
          (o) => String(o.trxId || "").trim().toUpperCase() === normalizedTrx && o.status !== "Cancelled"
        );
        if (duplicateTrx) throw new Error("এই Transaction ID (TrxID) দিয়ে আগেই অর্ডার জমা দেওয়া হয়েছে!");
      }

      const resolvedTxType = txTypeOverride || (
        service === "Add Money"
          ? "bkash_rocket_payment"
          : (String(senderPhone || "").startsWith("Wallet") ? "wallet_payment" : "bkash_rocket_payment")
      );

      const newOrder = {
        id: (service === "Add Money" ? "ADD" : "ORD") + Date.now(),
        customerEmail: session.email,
        service,
        txType: resolvedTxType,
        package: pkg,
        price: Number(price) || 0,
        uid,
        senderPhone,
        trxId: normalizedTrx,
        status: "Pending",
        createdAt: new Date().toISOString()
      };

      state.orders = [...(state.orders || []), newOrder];
      try {
        await saveCloudState(state);
      } catch {
        saveLocalBackup(state);
        cachedState = { ...state };
      }

      if (service !== "Add Money") {
        const spData = getUserSpinData(session.email);
        if (Number(spData.activeDiscount) > 0) {
          saveUserSpinData(session.email, { activeDiscount: 0 });
        }
      }

      await sendTelegramMessage(
        `🛒 <b>নতুন অর্ডার যোগ হয়েছে!</b>\n` +
        `🆔 <b>ID:</b> <code>${escapeHtml(newOrder.id)}</code>\n` +
        `📧 <b>Gmail:</b> ${escapeHtml(newOrder.customerEmail)}\n` +
        `🎮 <b>Game UID:</b> ${escapeHtml(newOrder.uid || "N/A")}\n` +
        `📱 <b>Sender Number:</b> ${escapeHtml(newOrder.senderPhone || "N/A")}\n` +
        `💳 <b>TrxID:</b> ${escapeHtml(newOrder.trxId)}\n` +
        `🕹️ <b>Service:</b> ${escapeHtml(newOrder.service)}\n` +
        `💎 <b>Package/Amount:</b> ${escapeHtml(newOrder.package)}`,
        true
      );

      formStatus.textContent = `সফলভাবে জমা হয়েছে! (${newOrder.id})`;
      orderForm.reset();
      isServicePageOpen = false;
      renderPackageCards();
      renderAll(state);
      return newOrder;
    }

    function showProcessingScreen() {
      let remainingSec = Math.floor(PROCESSING_DURATION_MS / 1000);
      modalContainer.innerHTML = `
        <div class="modal-sheet" style="text-align:center;">
          <div class="ring"></div>
          <h2 style="margin:0;">প্রসেসিং হচ্ছে</h2>
          <div id="countdownDisplay" class="timer-pill">${formatTime(remainingSec)}</div>
        </div>
      `;
      if (countdownInterval) clearInterval(countdownInterval);
      if (processingTimeout) clearTimeout(processingTimeout);
      countdownInterval = setInterval(() => {
        remainingSec -= 1;
        const el = document.getElementById("countdownDisplay");
        if (el && remainingSec >= 0) el.textContent = formatTime(remainingSec);
        if (remainingSec <= 0) clearInterval(countdownInterval);
      }, 1000);
      processingTimeout = setTimeout(() => {
        if (countdownInterval) clearInterval(countdownInterval);
        modalContainer.innerHTML = `
          <div class="modal-sheet" style="text-align:center;">
            <div style="font-size:44px; color:var(--success); font-weight:800;">✓</div>
            <h2 style="margin:6px 0;">অনুরোধ গৃহীত হয়েছে</h2>
            <p class="panel-sub">৩ মিনিটের মধ্যে প্রসেস করা হবে।</p>
            <button type="button" class="btn-ok" onclick="closeModalAfterSuccess()">ঠিক আছে</button>
          </div>
        `;
      }, PROCESSING_DURATION_MS);
    }

    window.showAddMoneyModal = function() {
      const session = getSession();
      if (!session || session.role !== "customer") {
        openAuthModalForAction(() => {
          showAddMoneyModal();
        });
        return;
      }
      const pCfg = cachedState.paymentConfig || { bkashNum: DEFAULT_BKASH_NUM, rocketNum: DEFAULT_ROCKET_NUM };
      modalContainer.classList.remove("hidden");
      modalContainer.innerHTML = `
        <div class="modal-sheet">
          <h2 style="margin:0 0 6px;">Add Money (বিকাশ / রকেট প্রসেসিং)</h2>
          <p class="panel-sub">বিকাশ বা রকেটে টাকা পাঠিয়ে তথ্য দিন।</p>
          <div class="pay-box">
            <div><strong>বিকাশ পার্সোনাল (Send Money)</strong></div>
            <div class="pay-line"><span class="num-pill">${escapeHtml(pCfg.bkashNum)}</span><button type="button" class="copy-chip" onclick="copyToClipboard('${escapeHtml(pCfg.bkashNum)}', this)">কপি</button></div>
            <div style="margin-top:12px;"><strong>রকেট পার্সোনাল (Send Money)</strong></div>
            <div class="pay-line"><span class="num-pill">${escapeHtml(pCfg.rocketNum)}</span><button type="button" class="copy-chip" onclick="copyToClipboard('${escapeHtml(pCfg.rocketNum)}', this)">কপি</button></div>
          </div>
          <form id="addMoneyConfirmForm">
            <label class="field-label">অ্যাড করার পরিমাণ (টাকা)</label>
            <input type="number" id="addMoneyAmount" placeholder="যেমন: 100" min="10" required />
            <label class="field-label">যে নম্বর থেকে পাঠিয়েছেন</label>
            <input type="text" id="amSenderPhone" placeholder="01xxxxxxxxx" required />
            <label class="field-label">Transaction ID (TrxID)</label>
            <input type="text" id="amTrxId" placeholder="TrxID" required />
            <div class="action-pair" style="margin-top:16px;">
              <button type="button" class="btn-ghost" onclick="closeModal()">বাতিল</button>
              <button type="submit" id="confAmBtn" class="btn-ok">সাবমিট</button>
            </div>
          </form>
        </div>
      `;
      document.getElementById("addMoneyConfirmForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const amt = document.getElementById("addMoneyAmount").value.trim();
        const ph = document.getElementById("amSenderPhone").value.trim();
        const trx = document.getElementById("amTrxId").value.trim();
        document.getElementById("confAmBtn").disabled = true;
        try {
          await saveOrderImmediately("Add Money", `${amt} TK`, amt, "N/A", ph, trx, false, "bkash_rocket_payment");
          showProcessingScreen();
        } catch (err) {
          alert(err.message);
          closeModal();
        }
      });
    };

    function showPaymentStepModal() {
      const session = getSession();
      const rawPkgVal = packageNameInput.value;
      const basePriceVal = Number(packageNameInput.dataset.price) || 0;
      const spData = session && session.role === "customer" ? getUserSpinData(session.email) : { activeDiscount: 0 };
      const spinDiscount = basePriceVal > 10 ? Math.min(Number(spData.activeDiscount) || 0, basePriceVal - 1) : 0;
      const finalPriceVal = Math.max(1, basePriceVal - spinDiscount);
      const pkgVal = spinDiscount > 0
        ? `${rawPkgVal} (-${spinDiscount} TK = ${finalPriceVal} TK)`
        : rawPkgVal;

      const serviceVal = serviceTypeInput.value;
      const uidVal = document.getElementById("playerUid").value.trim();
      const pCfg = cachedState.paymentConfig || { bkashNum: DEFAULT_BKASH_NUM, rocketNum: DEFAULT_ROCKET_NUM };
      const userWallet = session && session.role === "customer"
        ? computeUserWallet(cachedState.orders, session.email)
        : 0;
      const canUseWallet = userWallet >= finalPriceVal && finalPriceVal > 0;

      modalContainer.classList.remove("hidden");
      modalContainer.innerHTML = `
        <div class="modal-sheet">
          <h2 style="margin:0 0 6px;">পেমেন্ট করুন — ${escapeHtml(finalPriceVal)} TK</h2>
          <p class="panel-sub">${escapeHtml(serviceVal)} • ${escapeHtml(pkgVal)}</p>

          ${canUseWallet ? `
            <div class="pay-box" style="border-color:rgba(34,197,94,0.45); background:rgba(34,197,94,0.08);">
              <div><strong>💰 আপনার ওয়ালেট ব্যালেন্স: ${escapeHtml(userWallet)} TK</strong></div>
              <p class="panel-sub" style="margin:4px 0 8px;">বিকাশ/রকেট ছাড়াই সরাসরি ওয়ালেট থেকে অর্ডার করতে পারেন।</p>
              <button type="button" id="payWithWalletBtn" class="btn-ok" style="margin-top:0;">ওয়ালেট ব্যালেন্স দিয়ে অর্ডার করুন</button>
            </div>
          ` : ""}

          <div class="seg-tabs" style="margin-top:10px; margin-bottom:8px;">
            <button type="button" id="methodBkashBtn" class="seg-btn active">বিকাশ পার্সোনাল</button>
            <button type="button" id="methodRocketBtn" class="seg-btn">রকেট পার্সোনাল</button>
          </div>

          <div class="pay-box" id="selectedMethodBox">
            <div><strong>বিকাশ পার্সোনাল (Send Money)</strong></div>
            <div class="pay-line"><span class="num-pill">${escapeHtml(pCfg.bkashNum)}</span><button type="button" class="copy-chip" onclick="copyToClipboard('${escapeHtml(pCfg.bkashNum)}', this)">কপি</button></div>
          </div>

          <form id="paymentConfirmForm">
            <label class="field-label">যে নম্বর থেকে টাকা পাঠিয়েছেন</label>
            <input type="text" id="senderPhone" placeholder="01xxxxxxxxx" required />
            <label class="field-label">Transaction ID (TrxID)</label>
            <input type="text" id="modalTrxId" placeholder="TrxID" required />
            <div class="action-pair" style="margin-top:16px;">
              <button type="button" class="btn-ghost" onclick="closeModal()">বাতিল</button>
              <button type="submit" id="confirmOrderBtn" class="btn-ok">সাবমিট করুন</button>
            </div>
          </form>
        </div>
      `;

      let selectedMethod = "bKash";
      const methodBox = document.getElementById("selectedMethodBox");
      const bkBtn = document.getElementById("methodBkashBtn");
      const rkBtn = document.getElementById("methodRocketBtn");

      bkBtn.addEventListener("click", () => {
        selectedMethod = "bKash";
        bkBtn.classList.add("active");
        rkBtn.classList.remove("active");
        methodBox.innerHTML = `
          <div><strong>বিকাশ পার্সোনাল (Send Money)</strong></div>
          <div class="pay-line"><span class="num-pill">${escapeHtml(pCfg.bkashNum)}</span><button type="button" class="copy-chip" onclick="copyToClipboard('${escapeHtml(pCfg.bkashNum)}', this)">কপি</button></div>
        `;
      });

      rkBtn.addEventListener("click", () => {
        selectedMethod = "Rocket";
        rkBtn.classList.add("active");
        bkBtn.classList.remove("active");
        methodBox.innerHTML = `
          <div><strong>রকেট পার্সোনাল (Send Money)</strong></div>
          <div class="pay-line"><span class="num-pill">${escapeHtml(pCfg.rocketNum)}</span><button type="button" class="copy-chip" onclick="copyToClipboard('${escapeHtml(pCfg.rocketNum)}', this)">কপি</button></div>
        `;
      });

      const walletBtn = document.getElementById("payWithWalletBtn");
      if (walletBtn) {
        walletBtn.addEventListener("click", async () => {
          walletBtn.disabled = true;
          walletBtn.textContent = "ওয়ালেট থেকে প্রসেসিং...";
          try {
            const walletTrx = "WALLET-" + Date.now().toString().slice(-6);
            await saveOrderImmediately(serviceVal, pkgVal, finalPriceVal, uidVal, "Wallet Balance", walletTrx, true, "wallet_payment");
            showProcessingScreen();
          } catch (err) {
            alert(err.message);
            closeModal();
          }
        });
      }

      document.getElementById("paymentConfirmForm").addEventListener("submit", async (subEvt) => {
        subEvt.preventDefault();
        const btn = document.getElementById("confirmOrderBtn");
        btn.disabled = true;
        btn.textContent = "প্রসেসিং...";
        const senderPhone = `${selectedMethod}: ${document.getElementById("senderPhone").value.trim()}`;
        const trxId = document.getElementById("modalTrxId").value.trim();
        try {
          await saveOrderImmediately(serviceVal, pkgVal, finalPriceVal, uidVal, senderPhone, trxId, false, "bkash_rocket_payment");
          showProcessingScreen();
        } catch (err) {
          modalContainer.innerHTML = `
            <div class="modal-sheet" style="text-align:center;">
              <div style="font-size:44px; color:var(--danger); font-weight:800;">✕</div>
              <h2 style="margin:6px 0;">ত্রুটি</h2>
              <p class="panel-sub">${escapeHtml(err.message)}</p>
              <button type="button" onclick="closeModal()">বন্ধ করুন</button>
            </div>
          `;
        }
      });
    }

    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const uidVal = document.getElementById("playerUid").value.trim();
      if (!uidVal) {
        formStatus.textContent = "UID দিন।";
        return;
      }
      formStatus.textContent = "";

      const session = getSession();
      if (!session || session.role !== "customer") {
        openAuthModalForAction(() => {
          showPaymentStepModal();
        });
        return;
      }
      showPaymentStepModal();
    });

    window.closeModalAfterSuccess = function() {
      closeModal();
      activeTab = "orders";
      syncNavActive();
      applySessionUI();
      loadAndRender();
    };

    supportForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const session = getSession();
      if (!session || session.role !== "customer") return;
      supportStatus.textContent = "পাঠানো হচ্ছে...";
      const newTicket = {
        id: "SUP" + Date.now(),
        customerEmail: session.email,
        orderId: document.getElementById("supportOrderId").value.trim(),
        message: document.getElementById("supportMessage").value.trim(),
        status: "Open",
        createdAt: new Date().toISOString()
      };
      try {
        let state = cachedState;
        try {
          state = await fetchCloudState();
        } catch {}
        state.tickets = [...(state.tickets || []), newTicket];
        try {
          await saveCloudState(state);
        } catch {
          saveLocalBackup(state);
          cachedState = { ...state };
        }
        supportStatus.textContent = `টিকিট তৈরি হয়েছে (${newTicket.id})`;
        supportForm.reset();
        renderAll(state);
      } catch (err) {
        supportStatus.textContent = err.message;
      }
    });

    addPackageForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const session = getSession();
      if (!session || session.role !== "admin") return;
      const typeVal = document.getElementById("newPkgType").value;
      const labelVal = document.getElementById("newPkgLabel").value.trim();
      const priceVal = Math.max(1, Number(document.getElementById("newPkgPrice").value) || 1);
      if (!labelVal) return;

      priceSaveMsg.textContent = "নতুন প্যাকেজ যুক্ত হচ্ছে...";
      try {
        const state = await fetchCloudState();
        const currentPkgs = getActivePackages();
        currentPkgs.push({
          id: "pkg_" + Date.now(),
          type: typeVal,
          label: labelVal,
          price: priceVal,
          soldout: false
        });
        state.packages = currentPkgs;
        await saveCloudState(state);
        addPackageForm.reset();
        renderAll(state);
        priceSaveMsg.textContent = "নতুন প্যাকেজ সফলভাবে যুক্ত হয়েছে!";
      } catch (err) {
        priceSaveMsg.textContent = err.message;
      }
    });

    priceManagerForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const session = getSession();
      if (!session || session.role !== "admin") return;
      priceSaveMsg.textContent = "প্যাকেজ ও দাম লাইভ আপডেট হচ্ছে...";
      try {
        const state = await fetchCloudState();
        const currentPkgs = getActivePackages();
        const priceInputs = priceEditorGrid.querySelectorAll("input[data-pkg-id]");
        const labelInputs = priceEditorGrid.querySelectorAll("input[data-pkg-label-id]");

        const priceMap = {};
        priceInputs.forEach((inp) => {
          priceMap[inp.dataset.pkgId] = Math.max(1, Number(inp.value) || 1);
        });

        const labelMap = {};
        labelInputs.forEach((inp) => {
          const val = String(inp.value || "").trim();
          if (val) labelMap[inp.dataset.pkgLabelId] = val;
        });

        state.packages = currentPkgs.map((p) => ({
          ...p,
          label: labelMap[p.id] !== undefined ? labelMap[p.id] : p.label,
          price: priceMap[p.id] !== undefined ? priceMap[p.id] : p.price
        }));
        await saveCloudState(state);
        renderAll(state);
        priceSaveMsg.textContent = "সব প্যাকেজের নাম ও দাম লাইভ আপডেট হয়েছে!";
      } catch (err) {
        priceSaveMsg.textContent = err.message;
      }
    });

    if (saveSpinLimitBtn) {
      saveSpinLimitBtn.addEventListener("click", async () => {
        const session = getSession();
        if (!session || session.role !== "admin") return;
        const nextMode = adminSpinLimitMode ? adminSpinLimitMode.value : "daily_1";
        spinSaveMsg.textContent = "স্পিন লিমিট সেভ হচ্ছে...";
        try {
          let state = cachedState;
          try {
            state = await fetchCloudState();
          } catch {}
          state.spinLimitMode = nextMode;
          try {
            await saveCloudState(state);
          } catch {
            saveLocalBackup(state);
            cachedState = { ...state };
          }
          renderAll(state);
          spinSaveMsg.textContent = "✅ স্পিন লিমিট সফলভাবে সেভ হয়েছে!";
        } catch (err) {
          spinSaveMsg.textContent = err.message;
        }
      });
    }

    addSpinPrizeForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const session = getSession();
      if (!session || session.role !== "admin") return;
      const labelVal = document.getElementById("newSpinLabel").value.trim();
      const discountVal = Math.max(0, Number(document.getElementById("newSpinDiscount").value) || 0);
      const weightVal = Math.max(1, Number(document.getElementById("newSpinWeight").value) || 5);
      if (!labelVal) return;

      spinSaveMsg.textContent = "স্পিন অফার যুক্ত হচ্ছে...";
      try {
        const state = await fetchCloudState();
        const list = getActiveSpinItems();
        list.push({
          id: "sp_" + Date.now(),
          label: labelVal,
          discount: discountVal,
          weight: weightVal
        });
        state.spinItems = list;
        await saveCloudState(state);
        addSpinPrizeForm.reset();
        renderAll(state);
        spinSaveMsg.textContent = "নতুন স্পিন অফার সফলভাবে যুক্ত হয়েছে!";
      } catch (err) {
        spinSaveMsg.textContent = err.message;
      }
    });

    spinManagerForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const session = getSession();
      if (!session || session.role !== "admin") return;
      spinSaveMsg.textContent = "স্পিন অফার ও দাম সেভ হচ্ছে...";
      try {
        const state = await fetchCloudState();
        const list = getActiveSpinItems();
        const labelMap = {};
        const discountMap = {};
        const weightMap = {};

        spinEditorGrid.querySelectorAll("input[data-spin-label-id]").forEach((inp) => {
          const val = String(inp.value || "").trim();
          if (val) labelMap[inp.dataset.spinLabelId] = val;
        });
        spinEditorGrid.querySelectorAll("input[data-spin-discount-id]").forEach((inp) => {
          discountMap[inp.dataset.spinDiscountId] = Math.max(0, Number(inp.value) || 0);
        });
        spinEditorGrid.querySelectorAll("input[data-spin-weight-id]").forEach((inp) => {
          weightMap[inp.dataset.spinWeightId] = Math.max(1, Number(inp.value) || 1);
        });

        state.spinItems = list.map((s) => ({
          ...s,
          label: labelMap[s.id] !== undefined ? labelMap[s.id] : s.label,
          discount: discountMap[s.id] !== undefined ? discountMap[s.id] : s.discount,
          weight: weightMap[s.id] !== undefined ? weightMap[s.id] : s.weight
        }));
        if (adminSpinLimitMode) {
          state.spinLimitMode = adminSpinLimitMode.value;
        }
        await saveCloudState(state);
        renderAll(state);
        spinSaveMsg.textContent = "সব স্পিন অফার ও দাম লাইভ সেভ হয়েছে!";
      } catch (err) {
        spinSaveMsg.textContent = err.message;
      }
    });

    storeCustomizeForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const session = getSession();
      if (!session || session.role !== "admin") return;
      storeCustomizeMsg.textContent = "সব কাস্টমাইজেশন লাইভ সেভ হচ্ছে...";
      try {
        const state = await fetchCloudState();
        state.storeConfig = {
          popupWarning: document.getElementById("adminPopupWarning").value.trim() || DEFAULT_STORE_CONFIG.popupWarning,
          specialTitle: document.getElementById("adminSpecialTitle").value.trim() || DEFAULT_STORE_CONFIG.specialTitle,
          specialDesc: document.getElementById("adminSpecialDesc").value.trim() || DEFAULT_STORE_CONFIG.specialDesc,
          liveNotice: document.getElementById("adminLiveNotice").value.trim() || DEFAULT_STORE_CONFIG.liveNotice,
          tgSupportUrl: document.getElementById("adminTgSupportUrl").value.trim() || DEFAULT_STORE_CONFIG.tgSupportUrl,
          tgGroupUrl: document.getElementById("adminTgGroupUrl").value.trim() || DEFAULT_STORE_CONFIG.tgGroupUrl,
          fbPageUrl: document.getElementById("adminFbPageUrl").value.trim() || DEFAULT_STORE_CONFIG.fbPageUrl,
          waChatUrl: document.getElementById("adminWaChatUrl").value.trim() || DEFAULT_STORE_CONFIG.waChatUrl
        };
        await saveCloudState(state);
        renderAll(state);
        storeCustomizeMsg.textContent = "সফলভাবে সেভ হয়েছে! এখন সবাই এটি দেখতে পারবে।";
      } catch (err) {
        storeCustomizeMsg.textContent = err.message;
      }
    });

    paymentNumbersForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const session = getSession();
      if (!session || session.role !== "admin") return;
      paymentSaveMsg.textContent = "সেভ হচ্ছে...";
      try {
        const state = await fetchCloudState();
        state.paymentConfig = {
          bkashNum: document.getElementById("panelBkashNum").value.trim(),
          rocketNum: document.getElementById("panelRocketNum").value.trim()
        };
        await saveCloudState(state);
        paymentSaveMsg.textContent = "পেমেন্ট নম্বর সেভ হয়েছে!";
      } catch (err) {
        paymentSaveMsg.textContent = err.message;
      }
    });

    adminAuthForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = normalizeEmail(document.getElementById("adminEmail").value);
      const pass = document.getElementById("adminPassword").value;
      if (email === normalizeEmail(ADMIN_EMAIL) && pass === ADMIN_PASSWORD) {
        saveSession({ role: "admin", email });
        showAdminBox = false;
        activeTab = "orders";
        activeAdminTab = "orders";
        syncNavActive();
        applySessionUI();
        await loadAndRender();
      } else {
        adminAuthMsg.textContent = "ভুল অ্যাডমিন তথ্য!";
      }
    });

    customerAuthForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = normalizeEmail(document.getElementById("custGmail").value);
      const password = document.getElementById("custPassword").value;
      if (!email.includes("@") || password.length < 6) {
        custAuthMsg.textContent = "ভ্যালিড Gmail ও কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন।";
        return;
      }
      custAuthMsg.textContent = "প্রসেস হচ্ছে...";
      try {
        let state = cachedState;
        let cloudSynced = true;
        try {
          state = await fetchCloudState();
        } catch {
          cloudSynced = false;
          state = readLocalBackup() || { ...cachedState };
        }

        const existingUser = (state.users || []).find((u) => normalizeEmail(u.email) === email);

        if (authMode === "register") {
          if (existingUser) {
            custAuthMsg.textContent = "এই Gmail দিয়ে আগেই অ্যাকাউন্ট আছে। সাইন ইন করুন।";
            return;
          }
          state.users = [...(state.users || []), { email, password, createdAt: new Date().toISOString() }];
          if (cloudSynced) {
            try { await saveCloudState(state); } catch { saveLocalBackup(state); }
          } else {
            saveLocalBackup(state);
          }
          await sendTelegramMessage(
            `👤 <b>নতুন সদস্য / গ্রাহক যোগ হয়েছে!</b>\n` +
            `📧 <b>Gmail:</b> ${escapeHtml(email)}\n` +
            `🕒 <b>সময়:</b> ${new Date().toLocaleString("bn-BD")}`,
            false
          );
        } else {
          if (!existingUser) {
            state.users = [...(state.users || []), { email, password, createdAt: new Date().toISOString() }];
            if (cloudSynced) {
              try { await saveCloudState(state); } catch { saveLocalBackup(state); }
            } else {
              saveLocalBackup(state);
            }
          } else if (!existingUser.password) {
            state.users = (state.users || []).map((u) =>
              normalizeEmail(u.email) === email ? { ...u, password, updatedAt: new Date().toISOString() } : u
            );
            if (cloudSynced) {
              try { await saveCloudState(state); } catch { saveLocalBackup(state); }
            } else {
              saveLocalBackup(state);
            }
          } else if (existingUser.password !== password) {
            custAuthMsg.textContent = "পাসওয়ার্ড মেলেনি! ভুলে গেলে অ্যাডমিনের সাথে যোগাযোগ করুন।";
            return;
          }
        }

        saveSession({ role: "customer", email });
        isServicePageOpen = false;
        activeTab = "order";
        syncNavActive();
        applySessionUI();
        renderAll(state);

        const nextCb = pendingActionAfterAuth;
        pendingActionAfterAuth = null;
        if (nextCb) nextCb();
      } catch (err) {
        custAuthMsg.textContent = err.message;
      }
    });

    document.querySelectorAll("#orderFilterBar .filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#orderFilterBar .filter-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        activeOrderFilter = chip.dataset.filter;
        renderOrders(cachedState.orders || []);
      });
    });

    orderSearchInput.addEventListener("input", (e) => {
      orderSearchQuery = e.target.value;
      renderOrders(cachedState.orders || []);
    });

    memberSearchInput.addEventListener("input", (e) => {
      memberSearchQuery = e.target.value;
      renderMemberMonitor(cachedState);
    });

    function renderAll(state) {
      cachedState = state;
      applyStoreCustomizationUI();
      renderPackageCards();
      updateSpinBannerUI();
      const session = getSession();
      if (!session) return;
      if (session.role === "customer") {
        const wallet = computeUserWallet(state.orders, session.email);
        miniWalletDisplay.textContent = `${wallet} TK`;
        walletBalanceDisplay.textContent = `${wallet} TK`;
        updateCustomerStats(state.orders, session.email);
      } else {
        renderPriceEditor();
        renderSpinEditor();
        fillAdminStoreForm();
        renderMemberMonitor(state);
      }
      renderOrders(state.orders);
      renderTickets(state.tickets);
    }
    window.renderAll = renderAll;

    async function loadAndRender() {
      const session = getSession();
      const backup = readLocalBackup();
      if (backup) {
        cachedState = backup;
      }

      try {
        if (session) {
          ordersList.innerHTML = "<p class='panel-sub'>লোড হচ্ছে...</p>";
          ticketsList.innerHTML = "<p class='panel-sub'>লোড হচ্ছে...</p>";
        }
        const state = await fetchCloudState();
        showRuntimeAlert("");
        renderAll(state);
        await processExpiredOrdersIfNeeded();
      } catch (err) {
        applyStoreCustomizationUI();
        renderPackageCards();
        if (window.location.protocol === "file:") {
          showRuntimeAlert("ফাইল ম্যানেজার (file://) থেকে খোলা হয়েছে। লাইভ ক্লাউড সিঙ্ক সীমিত হতে পারে—লাইভ সার্ভারে চালালে সব ফিচার পুরোপুরি সক্রিয় থাকবে।");
        } else {
          showRuntimeAlert(`ক্লাউড ডাটা লোডে সমস্যা (${err.message})—লোকাল ব্যাকআপ মোড সক্রিয় আছে।`);
        }
        if (session) {
          renderAll(cachedState);
        }
      }
    }

    refreshBtn.addEventListener("click", loadAndRender);

    navButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        if (target === "addmoney") {
          showAddMoneyModal();
          return;
        }
        if (target === "order") {
          isServicePageOpen = false;
        }
        activeTab = target;
        showAdminBox = false;
        syncNavActive();
        applySessionUI();
        if (getSession()) renderAll(cachedState);
      });
    });

    logoutBtn.addEventListener("click", clearSession);

    if (new URLSearchParams(window.location.search).get("admin") === "1" && !getSession()) {
      showAdminBox = true;
    }

    setAuthMode("register");
    applyStoreCustomizationUI();
    renderPackageCards();
    updateFlashSaleBar();
    updateSpinBannerUI();
    syncNavActive();
    applySessionUI();
    loadAndRender();
    runSplashSequence();

    (function initStoreAnimationPackage() {
      const progressBar = document.getElementById("scrollProgressBar");

      function updateScrollProgress() {
        if (!progressBar) return;
        const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
        const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        progressBar.style.width = `${pct}%`;
      }

      function attachCardTilt() {
        const tiltTargets = document.querySelectorAll(
          ".visual-cat-card, .hero-spin-card, .hero-flash-card, .special-offer-box"
        );

        tiltTargets.forEach((card) => {
          if (card.dataset.tiltBound === "1") return;
          card.dataset.tiltBound = "1";

          card.addEventListener("pointermove", (e) => {
            if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const rect = card.getBoundingClientRect();
            const relX = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
            const relY = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
            const rotY = relX * 8;
            const rotX = -relY * 8;
            card.style.transform = `perspective(700px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-3px)`;
          });

          card.addEventListener("pointerleave", () => {
            card.style.transform = "";
          });
        });
      }

      function applyStaggeredReveal() {
        const targets = document.querySelectorAll(
          ".top-promo-stack > div, .quick-social-grid > a, #visualCategoryGrid > .visual-cat-card, .pkg-card, .order-box, .member-card, .panel"
        );

        targets.forEach((el, index) => {
          if (el.closest(".hidden")) return;
          el.classList.remove("anim-stagger-in");
          el.style.animationDelay = `${Math.min(index * 42, 340)}ms`;
          void el.offsetWidth;
          el.classList.add("anim-stagger-in");
        });

        attachCardTilt();
      }

      function showPackageSkeleton(count = 6) {
        const grid = document.getElementById("packageGrid");
        if (!grid) return;
        grid.innerHTML = Array.from({ length: count })
          .map(() => `<div class="skeleton-box" style="height: 84px;"></div>`)
          .join("");
      }

      function animateWalletNumber(el, targetAmount) {
        if (!el) return;
        const endVal = Math.max(0, Math.round(Number(targetAmount) || 0));
        const currentText = (el.textContent || "").replace(/[^\d]/g, "");
        const startVal = Number(currentText) || 0;

        if (startVal === endVal) {
          el.textContent = `${endVal} TK`;
          return;
        }

        const duration = 450;
        const startTime = performance.now();

        function step(now) {
          const progress = Math.min(1, (now - startTime) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const val = Math.round(startVal + (endVal - startVal) * eased);
          el.textContent = `${val} TK`;
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            el.textContent = `${endVal} TK`;
          }
        }

        requestAnimationFrame(step);
      }

      if (typeof window.renderAll === "function") {
        const originalRenderAll = window.renderAll;
        window.renderAll = function (state) {
          originalRenderAll(state);
          const session = typeof getSession === "function" ? getSession() : null;
          if (session && session.role === "customer" && typeof computeUserWallet === "function") {
            const wallet = computeUserWallet(state.orders, session.email);
            animateWalletNumber(document.getElementById("miniWalletDisplay"), wallet);
            animateWalletNumber(document.getElementById("walletBalanceDisplay"), wallet);
          }
          requestAnimationFrame(applyStaggeredReveal);
        };
      }

      window.addEventListener("scroll", () => requestAnimationFrame(updateScrollProgress), { passive: true });
      document.addEventListener("DOMContentLoaded", () => {
        updateScrollProgress();
        applyStaggeredReveal();
      });

      window.StoreAnimations = {
        applyStaggeredReveal,
        showPackageSkeleton,
        animateWalletNumber
      };
    })();
