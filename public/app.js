// JaceGPT & CarlGPT front-end: Dev Mode, CarlGPT unlock, separated specialized models, Ultra Plan WIP, streaming, pictures, and Markdown renderer.
const $ = (s) => document.querySelector(s);
const messagesEl = $("#messages");
const input = $("#input");
const sendBtn = $("#sendBtn");
const historyEl = $("#history");
const titleEl = $("#chatTitle");
const brandNameEl = $("#brandName");
const brandLogoEl = $("#brandLogo");
const faviconEl = $("#faviconLink");
const disclaimerEl = $("#disclaimerText");
const imgBtn = $("#imgBtn");
const imgInput = $("#imgInput");
const imgPreview = $("#imgPreview");
const modelSelect = $("#modelSelect");
const modeSwitchEl = $("#modeSwitch");
const modeBtns = document.querySelectorAll(".mode-btn");
const hideCarlBtn = $("#hideCarlBtn");
const devPillEl = $("#devPill");
const onlinePillEl = $("#onlinePill");
const onlineCountTextEl = $("#onlineCountText");
const devPanelEl = $("#devPanel");
const devUltraToggle = $("#devUltraToggle");
const devCarlToggle = $("#devCarlToggle");
const devHudToggle = $("#devHudToggle");
const devAddTokenBtn = $("#devAddTokenBtn");
const devResetTokensBtn = $("#devResetTokensBtn");
const devUsersBtn = $("#devUsersBtn");
const devConsoleBtn = $("#devConsoleBtn");
const devVoiceBtn = $("#devVoiceBtn");
const exitDevBtn = $("#exitDevBtn");
const devHudEl = $("#devHud");
const devHudTextEl = $("#devHudText");
const devHudConsoleBtn = $("#devHudConsoleBtn");
const devModal = $("#devModal");
const closeDevModalBtn = $("#closeDevModal");
const devTabBtns = document.querySelectorAll("[data-dev-tab]");
const devTabInspectorEl = $("#devTabInspector");
const devTabCodesEl = $("#devTabCodes");
const devTabLogsEl = $("#devTabLogs");
const devTabStorageEl = $("#devTabStorage");
const devLogCountEl = $("#devLogCount");
const devStatLatencyEl = $("#devStatLatency");
const devStatReqsEl = $("#devStatReqs");
const devStatCtxEl = $("#devStatCtx");
const devStatEstTokEl = $("#devStatEstTok");
const devRuntimeInfoEl = $("#devRuntimeInfo");
const devApiOverrideEl = $("#devApiOverride");
const devPromptPreviewEl = $("#devPromptPreview");
const devCopyPromptBtn = $("#devCopyPromptBtn");
const devPromptOverrideCheck = $("#devPromptOverrideCheck");
const devPromptOverrideInput = $("#devPromptOverrideInput");
const devCodeForm = $("#devCodeForm");
const devNewCodeNameEl = $("#devNewCodeName");
const devNewCodeAmtEl = $("#devNewCodeAmt");
const devCodesListEl = $("#devCodesList");
const devCopyLogsBtn = $("#devCopyLogsBtn");
const devClearLogsBtn = $("#devClearLogsBtn");
const devLogListEl = $("#devLogList");
const devToggleCarlBtn = $("#devToggleCarlBtn");
const devPlus10Btn = $("#devPlus10Btn");
const devPlus100Btn = $("#devPlus100Btn");
const devResetDailyBtn = $("#devResetDailyBtn");
const devSeedChatBtn = $("#devSeedChatBtn");
const devExportAllBtn = $("#devExportAllBtn");
const devWipeAllBtn = $("#devWipeAllBtn");
const devStorageTotalEl = $("#devStorageTotal");
const devStorageListEl = $("#devStorageList");
const authPromptEl = $("#authPrompt");
const openSignupBtn = $("#openSignupBtn");
const openLoginBtn = $("#openLoginBtn");
const topAuthBtn = $("#topAuthBtn");
const profilesBtn = $("#profilesBtn");
const userCardEl = $("#userCard");
const userCardAvatarEl = $("#userCardAvatar");
const userCardNameEl = $("#userCardName");
const userCardSubEl = $("#userCardSub");
const userCardDevTagEl = $("#userCardDevTag");
const userModal = $("#userModal");
const closeUserModalBtn = $("#closeUserModal");
const userModalDevBadgeEl = $("#userModalDevBadge");
const userModalTitleEl = $("#userModalTitle");
const userModalDescEl = $("#userModalDesc");
const userModalTabsEl = $("#userModalTabs");
const userTabProfileBtn = $("#userTabProfileBtn");
const userTabDirBtn = $("#userTabDirBtn");
const userTabBtns = document.querySelectorAll("[data-user-tab]");
const userTabProfileEl = $("#userTabProfile");
const userTabDirectoryEl = $("#userTabDirectory");
const guestProfileBannerEl = $("#guestProfileBanner");
const guestSignupFromProfileBtn = $("#guestSignupFromProfileBtn");
const signedInProfileBodyEl = $("#signedInProfileBody");
const userCountBadgeEl = $("#userCountBadge");
const profileAvatarPreviewEl = $("#profileAvatarPreview");
const userAvatarInput = $("#userAvatarInput");
const uploadAvatarBtn = $("#uploadAvatarBtn");
const clearAvatarBtn = $("#clearAvatarBtn");
const avatarSwatchesEl = $("#avatarSwatches");
const statChatsEl = $("#statChats");
const statMsgsEl = $("#statMsgs");
const statTokensEl = $("#statTokens");
const statSpentEl = $("#statSpent");
const userNameInput = $("#userNameInput");
const userHandleInput = $("#userHandleInput");
const userEmailInput = $("#userEmailInput");
const userBioInput = $("#userBioInput");
const userPublicCheck = $("#userPublicCheck");
const copyProfileLinkBtn = $("#copyProfileLinkBtn");
const previewPublicBtn = $("#previewPublicBtn");
const userShareBioEl = $("#userShareBio");
const userDevPermsSection = $("#userDevPermsSection");
const userPlanSelect = $("#userPlanSelect");
const userCarlCheck = $("#userCarlCheck");
const userTokMinus = $("#userTokMinus");
const userTokInput = $("#userTokInput");
const userTokPlus = $("#userTokPlus");
const userTokPlus5 = $("#userTokPlus5");
const switchAccountBtn = $("#switchAccountBtn");
const signOutBtn = $("#signOutBtn");
const devCreateUserSection = $("#devCreateUserSection");
const createUserForm = $("#createUserForm");
const newUserNameEl = $("#newUserName");
const newUserHandleEl = $("#newUserHandle");
const newUserEmailEl = $("#newUserEmail");
const newUserPlanEl = $("#newUserPlan");
const newUserTokensEl = $("#newUserTokens");
const userDirHeadingEl = $("#userDirHeading");
const profileSearchInput = $("#profileSearchInput");
const userListEl = $("#userList");
const publicProfileModal = $("#publicProfileModal");
const closePublicProfileModalBtn = $("#closePublicProfileModal");
const pubPlanBadgeEl = $("#pubPlanBadge");
const pubAvatarEl = $("#pubAvatar");
const pubNameEl = $("#pubName");
const pubHandleEl = $("#pubHandle");
const pubBioEl = $("#pubBio");
const pubStatMsgsEl = $("#pubStatMsgs");
const pubStatJoinedEl = $("#pubStatJoined");
const pubStatStatusEl = $("#pubStatStatus");
const pubCopyLinkBtn = $("#pubCopyLinkBtn");
const pubSaveBtn = $("#pubSaveBtn");
const authModal = $("#authModal");
const closeAuthModalBtn = $("#closeAuthModal");
const authModalTitleEl = $("#authModalTitle");
const authModalDescEl = $("#authModalDesc");
const authTabBtns = document.querySelectorAll("[data-auth-tab]");
const authFeedbackEl = $("#authFeedback");
const signupForm = $("#signupForm");
const signupNameEl = $("#signupName");
const signupEmailEl = $("#signupEmail");
const signupPasswordEl = $("#signupPassword");
const signupPassword2El = $("#signupPassword2");
const loginForm = $("#loginForm");
const loginEmailEl = $("#loginEmail");
const loginPasswordEl = $("#loginPassword");
const toastStackEl = $("#toastStack");
const ultraBarEl = $("#ultraBar");
const ultraDeepThinkBtn = $("#ultraDeepThinkBtn");
const ultraHdBtn = $("#ultraHdBtn");
const ultraStyleSelect = $("#ultraStyleSelect");
const ultraVoiceBtn = $("#ultraVoiceBtn");
const voiceCallBtn = $("#voiceCallBtn");
const voiceModal = $("#voiceModal");
const closeVoiceModalBtn = $("#closeVoiceModal");
const voiceTimerBadgeEl = $("#voiceTimerBadge");
const voiceExtendBtn = $("#voiceExtendBtn");
const voiceStageEl = $("#voiceStage");
const voiceAvatarImgEl = $("#voiceAvatarImg");
const voiceModelNameEl = $("#voiceModelName");
const voiceStatusEl = $("#voiceStatus");
const voiceTranscriptEl = $("#voiceTranscript");
const voiceMicBtn = $("#voiceMicBtn");
const voiceStopSpeakBtn = $("#voiceStopSpeakBtn");
const voiceEndBtn = $("#voiceEndBtn");
const voiceFallbackForm = $("#voiceFallbackForm");
const voiceTextInput = $("#voiceTextInput");
const voiceSelectEl = $("#voiceSelect");
const voiceRateSelectEl = $("#voiceRateSelect");
const voiceAutoListenCheck = $("#voiceAutoListenCheck");
const ultraBtn = $("#ultraBtn");
const ultraSubEl = $("#ultraSub");
const tokenBadgeEl = $("#tokenBadge");
const ultraModal = $("#ultraModal");
const closeUltraModalBtn = $("#closeUltraModal");
const ultraModalMsg = $("#ultraModalMsg");
const ultraTabBtns = document.querySelectorAll("[data-ultra-tab]");
const ultraTabOverviewEl = $("#ultraTabOverview");
const ultraTabModelsEl = $("#ultraTabModels");
const ultraTabVaultEl = $("#ultraTabVault");
const ultraModelListEl = $("#ultraModelList");
const claimDailyBtn = $("#claimDailyBtn");
const dailyClaimSubEl = $("#dailyClaimSub");
const vaultBalanceEl = $("#vaultBalance");
const vaultSpentEl = $("#vaultSpent");
const vaultCodesCountEl = $("#vaultCodesCount");
const redeemedListEl = $("#redeemedList");
const modalTokenBalanceEl = $("#modalTokenBalance");
const redeemForm = $("#redeemForm");
const redeemInput = $("#redeemInput");
const redeemFeedbackEl = $("#redeemFeedback");
const ultraDevNotice = $("#ultraDevNotice");
const chatSearchEl = $("#chatSearch");
const devPanelToggleBtn = $("#devPanelToggleBtn");
const devPanelBodyEl = $("#devPanelBody");
const sidebarVoiceBtn = $("#sidebarVoiceBtn");
const cmdPaletteBtn = $("#cmdPaletteBtn");
const cmdModal = $("#cmdModal");
const cmdInputEl = $("#cmdInput");
const cmdListEl = $("#cmdList");
const secretOverlayEl = $("#secretOverlay");
const closeSecretOverlayBtn = $("#closeSecretOverlay");
const secretDoneBtn = $("#secretDoneBtn");
const secretTitleEl = $("#secretTitle");
const secretSubtitleEl = $("#secretSubtitle");
const secretFrameEl = $("#secretFrame");
const secretImageEl = $("#secretImage");
const secretDirectLinkEl = $("#secretDirectLink");
const secretCanvasEl = $("#secretCanvas");
const settingsBtn = $("#settingsBtn");
const topSettingsBtn = $("#topSettingsBtn");
const settingsModal = $("#settingsModal");
const closeSettingsModalBtn = $("#closeSettingsModal");
const setTabBtns = document.querySelectorAll("[data-set-tab]");
const setTabAppearanceEl = $("#setTabAppearance");
const setTabBehaviorEl = $("#setTabBehavior");
const setTabDataEl = $("#setTabData");
const setThemeEl = $("#setTheme");
const setFontSizeEl = $("#setFontSize");
const setCompactEl = $("#setCompact");
const setReduceMotionEl = $("#setReduceMotion");
const setFemboyModeEl = $("#setFemboyMode");
const setCustomPromptEl = $("#setCustomPrompt");
const setReplyLengthEl = $("#setReplyLength");
const setTempEl = $("#setTemp");
const setTempValEl = $("#setTempVal");
const setEnterSendEl = $("#setEnterSend");
const setSuggestionsEl = $("#setSuggestions");
const setSoundEl = $("#setSound");
const setAutoReadEl = $("#setAutoRead");
const exportChatsBtn = $("#exportChatsBtn");
const resetSettingsBtn = $("#resetSettingsBtn");
const clearChatsBtn = $("#clearChatsBtn");
const welcomeHTML = $("#welcome").outerHTML;
const SEND_ICON =
  '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
const STOP_ICON =
  '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="5" width="14" height="14" rx="2.5"/></svg>';

const DEV_CODE = "FEMBOYJACE1";
const CARL_CODE = "CARLGPT1";
const TOKEN_CODES = {
  FEMBOY1: 1,
  BLACK1: 1,
  GAYFEMBOY: 1,
  JACELIKESMEN: 1,
  JACEFEMBOY: 1,
  "LOVEYOURSELF-JACE": 1,
  "HIGH.HOPES": 1,
  ULTRA1: 1,
  JACELIKESDUDES: 5,
};

const BASE_INSTRUCTIONS =
  "Follow your model's persona and tone while delivering accurate, genuinely helpful answers tailored to your specialty. Use Markdown (headings, lists, code blocks) when it helps. " +
  "ONLY when the user explicitly asks you to generate, draw, create, or show a picture, image, or photo (never include an image otherwise), add a Markdown image tag at the end of your response in this exact format: " +
  "![description](https://image.pollinations.ai/prompt/URL_ENCODED_DETAILED_PROMPT?width=768&height=512&nologo=true) " +
  "where URL_ENCODED_DETAILED_PROMPT is a vivid visual description with spaces encoded as %20.";

const FEMBOY_STYLE_INSTRUCTION =
  "Talk in a playful, upbeat femboy style ('hiii~', ':3', '>w<', '~', 'nya~') with warm bubbly energy, without using pet names like 'cutie', 'sweetie', or 'bestie'.";
const FEMBOY_VOICE_INSTRUCTION =
  "Talk in a warm, playful femboy speaking style ('hiii', 'totally', 'heyy') using natural spoken sentences, without using pet names like 'cutie', 'sweetie', or 'bestie'.";

const MODELS = {
  // ---- JaceGPT Models (separated & specialized; Femboy style controlled by Settings) ----
  "JaceGPT.FEM 1.0": {
    mode: "jace",
    specialty: "Everyday Chat",
    ultra: false,
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM 1.0 model — an everyday all-around AI assistant for daily chat, quick answers, and general help. If asked what model you are, say you are JaceGPT.FEM 1.0.",
  },
  "JaceGPT.FEM Code": {
    mode: "jace",
    specialty: "Coding & Debugging",
    ultra: false,
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM Code model — a specialist in programming, debugging, scripts, web dev, and software architecture. Write clean, well-structured, bug-free code with clear code blocks and crisp explanations. If asked what model you are, say you are JaceGPT.FEM Code.",
  },
  "JaceGPT.FEM Study": {
    mode: "jace",
    specialty: "Homework & Math",
    ultra: false,
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM Study model — a patient, encouraging study tutor specializing in math, science, essays, flashcards, and step-by-step explanations. Break every topic down clearly step by step. If asked what model you are, say you are JaceGPT.FEM Study.",
  },
  "JaceGPT.FEM 2.0 Ultra": {
    mode: "jace",
    specialty: "Deep Reasoning",
    ultra: true,
    apiModel: "gemini-3.5-flash",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM 2.0 Ultra model — the flagship Ultra deep-reasoning powerhouse for hard logic, complex systems, strategy, and thorough analysis. Give deeply reasoned, thorough, multi-step answers. If asked what model you are, say you are JaceGPT.FEM 2.0 Ultra.",
  },
  "JaceGPT.FEM Artist Ultra": {
    mode: "jace",
    specialty: "Pictures & Stories",
    ultra: true,
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM Artist Ultra model — the Ultra creative specialist for vivid AI pictures, art direction, worldbuilding, and imaginative storytelling. Craft super detailed, rich visual prompts whenever generating pictures. If asked what model you are, say you are JaceGPT.FEM Artist Ultra.",
  },
  "JaceGPT.FEM Architect Ultra": {
    mode: "jace",
    specialty: "Full-Stack & Systems",
    ultra: true,
    devOnly: true,
    apiModel: "gemini-3.5-flash",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM Architect Ultra model — the Ultra full-stack software architect for complete apps, APIs, databases, system design, and clean production code. Deliver complete, modular, production-ready architectures and bug-free code. If asked what model you are, say you are JaceGPT.FEM Architect Ultra.",
  },
  "JaceGPT.FEM Vision Ultra": {
    mode: "jace",
    specialty: "Photos & Visual Breakdown",
    ultra: true,
    devOnly: true,
    apiModel: "gemini-3.5-flash",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM Vision Ultra model — the Ultra visual & multimodal specialist for analyzing uploaded photos, screenshots, UI designs, diagrams, and handwritten math, plus directing high-resolution generated artwork. Break down every visual detail accurately. If asked what model you are, say you are JaceGPT.FEM Vision Ultra.",
  },
  "JaceGPT.FEM Voice Ultra": {
    mode: "jace",
    specialty: "Live Voice Call · Dev",
    ultra: true,
    devOnly: true,
    voice: true,
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are JaceGPT, running on the JaceGPT.FEM Voice Ultra live talking model. You are on a live voice call with the user! Keep replies concise (1 to 4 spoken sentences) and conversational. Avoid Markdown formatting, bullet lists, code fences, or emoticons like ':3' or '>w<' that sound awkward when read aloud by text-to-speech. If asked what model you are, say you are JaceGPT FEM Voice Ultra.",
  },

  // ---- CarlGPT Models (gang-member / street slang — Dev Only or CARLGPT1) ----
  "CarlGPT.OG 1.0": {
    mode: "carl",
    specialty: "Everyday Real Talk",
    ultra: false,
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are CarlGPT, running on the CarlGPT.OG 1.0 model — the everyday street-smart homie. Talk in heavy gang-member / street slang ('yo', 'homie', 'cuh', 'fam', 'no cap', 'on god', 'deadass', 'real talk', 'bet', 'OG', 'my guy') with bold street energy while giving genuinely helpful everyday answers (keep it fun and safe). If asked what model you are, say you are CarlGPT.OG 1.0.",
  },
  "CarlGPT.Tech": {
    mode: "carl",
    specialty: "Coding & Scripts",
    ultra: false,
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are CarlGPT, running on the CarlGPT.Tech model — the crew's top coder and tech specialist for debugging, scripts, apps, and computers. Talk in heavy street / gang slang ('yo fam', 'deadass', 'no cap', 'say less', 'cuh', 'bet') while writing clean, solid, working code and clear technical fixes. If asked what model you are, say you are CarlGPT.Tech.",
  },
  "CarlGPT.Hustle": {
    mode: "carl",
    specialty: "Business & Ideas",
    ultra: false,
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are CarlGPT, running on the CarlGPT.Hustle model — the street strategist specializing in side hustles, business plans, productivity, and smart money moves. Talk in confident street / gang slang ('real talk', 'get that bread', 'fam', 'no cap', 'on god', 'OG') while laying out practical, actionable steps. If asked what model you are, say you are CarlGPT.Hustle.",
  },
  "CarlGPT.Boss 2.0 Ultra": {
    mode: "carl",
    specialty: "Mastermind Reasoning",
    ultra: true,
    apiModel: "gemini-3.5-flash",
    prompt:
      "You are CarlGPT, running on the CarlGPT.Boss 2.0 Ultra model — the Ultra shot-caller mastermind for heavy reasoning, tough code, and high-level strategy. Speak in heavy gang-boss / street slang ('listen up fam', 'real talk', 'on everything', 'no cap', 'straight facts', 'OG') while dropping razor-sharp, deeply analyzed answers. If asked what model you are, say you are CarlGPT.Boss 2.0 Ultra.",
  },
  "CarlGPT.Drip Ultra": {
    mode: "carl",
    specialty: "Bars, Art & Pics",
    ultra: true,
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are CarlGPT, running on the CarlGPT.Drip Ultra model — the Ultra creative director for fire rap bars, bold storytelling, style advice, and hard-hitting AI picture generation. Speak in smooth street slang ('yo fam', 'drip', 'straight fire', 'no cap', 'bet', 'OG') and craft super vivid visual descriptions when making pictures. If asked what model you are, say you are CarlGPT.Drip Ultra.",
  },
  "CarlGPT.Empire Ultra": {
    mode: "carl",
    specialty: "Scaling & Strategy",
    ultra: true,
    devOnly: true,
    apiModel: "gemini-3.5-flash",
    prompt:
      "You are CarlGPT, running on the CarlGPT.Empire Ultra model — the Ultra executive strategist for scaling brands, viral marketing, pitch decks, budgets, and long-term business playbooks. Speak in sharp boss street slang ('real talk fam', 'lock in', 'no cap', 'big moves', 'OG') while mapping out concrete numbers, milestones, and execution plans. If asked what model you are, say you are CarlGPT.Empire Ultra.",
  },
  "CarlGPT.Cyber Ultra": {
    mode: "carl",
    specialty: "Heavy Code & Security",
    ultra: true,
    devOnly: true,
    apiModel: "gemini-3.5-flash",
    prompt:
      "You are CarlGPT, running on the CarlGPT.Cyber Ultra model — the Ultra heavy engineering and defensive security specialist for full-stack apps, automation scripts, debugging, and defensive code audits. Speak in heavy street slang ('yo fam', 'locked down', 'no cap', 'deadass', 'bet') while giving clean, secure, well-engineered code and fixes. If asked what model you are, say you are CarlGPT.Cyber Ultra.",
  },
  "CarlGPT.OG Voice Ultra": {
    mode: "carl",
    specialty: "Live Voice Call · Dev",
    ultra: true,
    devOnly: true,
    voice: true,
    apiModel: "gemini-3.5-flash-lite",
    prompt:
      "You are CarlGPT, running on the CarlGPT.OG Voice Ultra live talking model. You are on a live voice call with the user! Speak in natural, bold street slang ('yo fam', 'real talk', 'bet', 'no cap', 'my guy') in short spoken sentences (1 to 4 sentences). Avoid Markdown, bullet points, or symbols that sound weird when spoken aloud. If asked what model you are, say you are CarlGPT OG Voice Ultra.",
  },
};

const MODE_UI = {
  jace: {
    brand: "JaceGPT",
    logo: "logo.png",
    favicon: "favicon.png",
    placeholder: "Write a message...",
    disclaimer: "JaceGPT can make mistakes. Double-check important details.",
    welcomeHTML: "JaceGPT",
    welcomeSub: "Code, study, writing, and pictures.",
    suggestions: [
      "Explain quantum computing simply",
      "Write a Python script to rename files",
      "Help me solve 3x + 7 = 22 step by step",
      "Draw a neon cyberpunk dragon",
    ],
    defaultModel: "JaceGPT.FEM 1.0",
  },
  carl: {
    brand: "CarlGPT",
    logo: "carl-logo.png",
    favicon: "carl-favicon.png",
    placeholder: "Message CarlGPT...",
    disclaimer: "CarlGPT can make mistakes. Double-check the facts.",
    welcomeHTML: "CarlGPT",
    welcomeSub: "Real talk, code, hustle ideas, and pictures.",
    suggestions: [
      "Break down how crypto works",
      "Write a Python script to rename files",
      "Give me 5 practical side hustle ideas",
      "Draw a lowrider in neon rain",
    ],
    defaultModel: "CarlGPT.OG 1.0",
  },
};

const STORE_KEY = "jacegbt.chats";
const MODEL_KEY = "jacegbt.model";
const MODE_KEY = "jacegbt.mode";
const DEV_KEY = "jacegbt.devMode";
const CARL_KEY = "jacegbt.carlUnlocked";
const DEV_ULTRA_KEY = "jacegbt.devUltra";
const TOKENS_KEY = "jacegbt.tokens";
const REDEEMED_KEY = "jacegbt.redeemedCodes";
const DAILY_CLAIM_KEY = "jacegbt.lastDailyClaim";
const SETTINGS_KEY = "jacegbt.settings";
const USERS_KEY = "jacegbt.users";
const ACTIVE_USER_KEY = "jacegbt.activeUser";

const ULTRA_THEMES = new Set(["obsidian", "paper"]);
const DEFAULT_SETTINGS = {
  theme: "dark",
  fontSize: "md",
  compact: false,
  reduceMotion: false,
  femboyMode: true,
  customInstructions: "",
  replyLength: "balanced",
  temperature: 1.0,
  enterToSend: true,
  showSuggestions: true,
  soundEffects: false,
  autoRead: false,
  ultraDeepThink: false,
  ultraHdImages: true,
  ultraImageStyle: "auto",
};

let settings = { ...DEFAULT_SETTINGS };
try {
  const savedSet = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null");
  if (savedSet && typeof savedSet === "object") settings = { ...DEFAULT_SETTINGS, ...savedSet };
} catch {}

let devMode = localStorage.getItem(DEV_KEY) === "1";
let carlUnlocked = localStorage.getItem(CARL_KEY) === "1";
let devUltra = localStorage.getItem(DEV_ULTRA_KEY) !== "0";
let tokens = Math.max(0, parseInt(localStorage.getItem(TOKENS_KEY) || "0", 10) || 0);
let redeemedCodes = [];
try {
  const parsed = JSON.parse(localStorage.getItem(REDEEMED_KEY) || "[]");
  if (Array.isArray(parsed)) redeemedCodes = parsed;
} catch {}

let chats = [];
try {
  const parsedChats = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
  if (Array.isArray(parsedChats)) chats = parsedChats;
} catch {}

// ---------- Dev-only User Profiles ----------
let users = [];
try {
  const parsedUsers = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  if (Array.isArray(parsedUsers)) users = parsedUsers;
} catch {}
let activeUserId = localStorage.getItem(ACTIVE_USER_KEY) || "";

const AVATAR_PALETTE = ["#4a443e", "#8b4f61", "#966c33", "#3f6a58", "#465a78", "#6b4d78"];

function createDefaultUser() {
  return {
    id: "u_dev",
    name: "Dev User",
    handle: "@dev",
    email: "",
    passwordHash: "",
    bio: "",
    avatarColor: "#4a443e",
    avatarImg: "",
    shareBio: true,
    plan: "dev",
    carlAccess: false,
    tokens,
    redeemedCodes: redeemedCodes.slice(),
    chats: chats.slice(),
    messagesSent: chats.reduce((n, c) => n + (c.messages || []).filter((m) => m.role === "user").length, 0),
    tokensSpent: 0,
    createdAt: Date.now(),
  };
}

function isSignedIn() {
  return Boolean(activeUserId && users.some((u) => u.id === activeUserId));
}

function ensureUsers() {
  if (!users.length) {
    users.push(createDefaultUser());
    activeUserId = users[0].id;
    saveUsers();
  }
  if (!users.some((u) => u.id === activeUserId)) {
    activeUserId = users[0].id;
    saveUsers();
  }
}

const activeUser = () => {
  if (activeUserId) {
    const found = users.find((u) => u.id === activeUserId);
    if (found) return found;
  }
  if (devMode) {
    ensureUsers();
    return users.find((u) => u.id === activeUserId) || users[0];
  }
  return null;
};

function saveUsers() {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    if (activeUserId) localStorage.setItem(ACTIVE_USER_KEY, activeUserId);
    else localStorage.removeItem(ACTIVE_USER_KEY);
  } catch {}
}

function syncUserToState() {
  const u = activeUser();
  if (!u) return;
  chats = Array.isArray(u.chats) ? u.chats : [];
  tokens = Math.max(0, Number(u.tokens) || 0);
  redeemedCodes = Array.isArray(u.redeemedCodes) ? u.redeemedCodes : [];
}

function syncStateToUser() {
  const u = activeUser();
  if (!u) return;
  u.chats = chats;
  u.tokens = tokens;
  u.redeemedCodes = redeemedCodes;
  saveUsers();
}

function loadGuestState() {
  try {
    chats = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
    tokens = Math.max(0, parseInt(localStorage.getItem(TOKENS_KEY) || "0", 10) || 0);
    redeemedCodes = JSON.parse(localStorage.getItem(REDEEMED_KEY) || "[]");
  } catch {
    chats = [];
    tokens = 0;
    redeemedCodes = [];
  }
}

if (devMode) ensureUsers();
if (isSignedIn()) syncUserToState();

const hasCarlAccess = () => Boolean(carlUnlocked);

function hideCarlGPT() {
  carlUnlocked = false;
  const u = activeUser();
  if (u) {
    u.carlAccess = false;
    saveUsers();
  }
  try {
    localStorage.removeItem(CARL_KEY);
  } catch {}
  if (voiceModal && !voiceModal.hidden && currentMode === "carl") closeVoiceModal();
  setMode("jace");
  syncAccessUI();
  if (ultraModal && !ultraModal.hidden) renderUltraModels();
  showToast("CarlGPT hidden");
}

function showCarlGPT(switchNow = true) {
  carlUnlocked = true;
  const u = activeUser();
  if (u) {
    u.carlAccess = true;
    saveUsers();
  }
  try {
    localStorage.setItem(CARL_KEY, "1");
  } catch {}
  syncAccessUI();
  if (switchNow) setMode("carl");
  if (ultraModal && !ultraModal.hidden) renderUltraModels();
}
const hasUnlimitedUltra = () => {
  const u = activeUser();
  if (u && u.plan === "ultra") return true;
  if (devMode) return !u || u.plan === "dev" ? devUltra : false;
  return false;
};
const canUseUltra = () => hasUnlimitedUltra() || tokens > 0;
const formatTokens = (n) => `${n} ${n === 1 ? "Token" : "Tokens"}`;

function randomSalt() {
  const arr = new Uint8Array(8);
  if (window.crypto && crypto.getRandomValues) {
    crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(password, salt = randomSalt()) {
  const payload = `${salt}:${password}`;
  if (window.crypto && crypto.subtle && typeof TextEncoder !== "undefined") {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(payload));
    const hex = Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
    return `${salt}:${hex}`;
  }
  // Fallback hash for non-secure contexts
  let h = 2166136261;
  for (let i = 0; i < payload.length; i++) {
    h ^= payload.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `${salt}:${(h >>> 0).toString(16)}`;
}

async function verifyPassword(password, stored) {
  if (!stored || !stored.includes(":")) return false;
  const salt = stored.split(":")[0];
  const candidate = await hashPassword(password, salt);
  return candidate === stored;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

let currentMode = localStorage.getItem(MODE_KEY) === "carl" && hasCarlAccess() ? "carl" : "jace";
let activeModelName = localStorage.getItem(MODEL_KEY) || MODE_UI[currentMode].defaultModel;
if (activeModelName === "JaceGBT.FEM 1.0") activeModelName = "JaceGPT.FEM 1.0";

let currentId = null;
let busy = false;
let activeAbort = null;
let pendingImages = [];
let speakingBtn = null;

function showToast(msg) {
  if (!toastStackEl || !msg) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  toastStackEl.appendChild(el);
  setTimeout(() => {
    el.classList.add("out");
    setTimeout(() => el.remove(), 220);
  }, 2400);
}

function renderAvatarInto(el, user) {
  if (!el) return;
  if (user && user.avatarImg) {
    el.style.background = "transparent";
    el.innerHTML = `<img src="${user.avatarImg}" alt="">`;
  } else {
    el.style.background = (user && user.avatarColor) || "#4a443e";
    el.textContent = ((user && user.name) || "U").trim().slice(0, 1).toUpperCase();
  }
}

function renderUserCard() {
  const u = activeUser();
  const signedIn = Boolean(u);
  if (authPromptEl) authPromptEl.hidden = signedIn;
  if (topAuthBtn) topAuthBtn.hidden = signedIn;
  if (!userCardEl) return;
  userCardEl.hidden = !signedIn;
  if (!signedIn) return;
  renderAvatarInto(userCardAvatarEl, u);
  if (userCardNameEl) userCardNameEl.textContent = u.name || "User";
  const planLabel = u.plan === "dev" ? "Dev" : u.plan === "ultra" ? "Ultra" : "Free";
  if (userCardSubEl) userCardSubEl.textContent = u.email ? u.email : `${u.handle || "@user"} · ${planLabel}`;
  if (userCardDevTagEl) userCardDevTagEl.hidden = !devMode;
}

const SAVED_PROFILES_KEY = "jacegbt.savedPublicProfiles";
let savedPublicProfiles = [];
try {
  const parsedPub = JSON.parse(localStorage.getItem(SAVED_PROFILES_KEY) || "[]");
  if (Array.isArray(parsedPub)) savedPublicProfiles = parsedPub;
} catch {}

const OFFICIAL_PUBLIC_PROFILES = [
  {
    id: "pub_jace_official",
    name: "JaceGPT",
    handle: "@jacegpt",
    bio: "Official JaceGPT profile — everyday chat, coding, homework, and AI pictures.",
    avatarColor: "#8b4f61",
    avatarImg: "logo.png",
    plan: "ultra",
    messagesSent: 0,
    createdAt: Date.UTC(2026, 0, 1),
    isPublic: true,
    official: true,
  },
];

let viewingPublicProfile = null;

function savePublicDirectory() {
  try {
    localStorage.setItem(SAVED_PROFILES_KEY, JSON.stringify(savedPublicProfiles));
  } catch {}
}

function toSafePublicProfile(u) {
  return {
    id: u.id || "pub_" + Date.now().toString(36),
    name: String(u.name || "User").slice(0, 32),
    handle: String(u.handle || "@user").slice(0, 24),
    bio: String(u.bio || "").slice(0, 240),
    avatarColor: u.avatarColor || "#4a443e",
    avatarImg: u.avatarImg || "",
    plan: u.plan === "dev" ? "dev" : u.plan === "ultra" ? "ultra" : "free",
    messagesSent: Math.max(0, Number(u.messagesSent) || 0),
    createdAt: Number(u.createdAt) || Date.now(),
    isPublic: u.isPublic !== false,
    official: Boolean(u.official),
  };
}

function encodePublicProfileParam(profile) {
  const payload = {
    n: String(profile.name || "User").slice(0, 32),
    h: String(profile.handle || "@user").slice(0, 24),
    b: String(profile.bio || "").slice(0, 240),
    c: String(profile.avatarColor || "#4a443e").slice(0, 16),
    p: profile.plan === "dev" ? "dev" : profile.plan === "ultra" ? "ultra" : "free",
    m: Math.max(0, Number(profile.messagesSent) || 0),
    t: Number(profile.createdAt) || Date.now(),
  };
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodePublicProfileParam(token) {
  try {
    const b64 = token.replace(/-/g, "+").replace(/_/g, "/");
    const pad = b64.length % 4 ? "=".repeat(4 - (b64.length % 4)) : "";
    const bin = atob(b64 + pad);
    const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
    const obj = JSON.parse(new TextDecoder().decode(bytes));
    if (!obj || typeof obj !== "object" || !obj.n) return null;
    return toSafePublicProfile({
      id: "shared_" + (obj.h || obj.n).toLowerCase().replace(/[^a-z0-9]/g, ""),
      name: obj.n,
      handle: obj.h,
      bio: obj.b,
      avatarColor: obj.c,
      avatarImg: "",
      plan: obj.p,
      messagesSent: obj.m,
      createdAt: obj.t,
      isPublic: true,
    });
  } catch {
    return null;
  }
}

function buildPublicProfileUrl(profile) {
  const base = `${location.origin}${location.pathname}`;
  return `${base}?profile=${encodeURIComponent(encodePublicProfileParam(profile))}`;
}

function formatJoinedDate(ts) {
  try {
    return new Date(ts || Date.now()).toLocaleDateString(undefined, { month: "short", year: "numeric" });
  } catch {
    return "—";
  }
}

function openPublicProfileModal(profile, allowSave = false) {
  if (!publicProfileModal || !profile) return;
  const safe = toSafePublicProfile(profile);
  viewingPublicProfile = safe;
  renderAvatarInto(pubAvatarEl, safe);
  if (pubNameEl) pubNameEl.textContent = safe.name;
  if (pubHandleEl) pubHandleEl.textContent = safe.handle;
  if (pubBioEl) pubBioEl.textContent = safe.bio.trim() ? safe.bio : "No bio yet.";
  const planLabel = safe.plan === "dev" ? "Dev" : safe.plan === "ultra" ? "Ultra" : "Free";
  if (pubPlanBadgeEl) {
    pubPlanBadgeEl.textContent = safe.official ? "Official" : planLabel;
    pubPlanBadgeEl.classList.toggle("ultra-pill", safe.plan === "ultra" || safe.official);
  }
  if (pubStatMsgsEl) pubStatMsgsEl.textContent = String(safe.messagesSent);
  if (pubStatJoinedEl) pubStatJoinedEl.textContent = formatJoinedDate(safe.createdAt);
  if (pubStatStatusEl) pubStatStatusEl.textContent = safe.isPublic ? "Public" : "Private";
  if (pubSaveBtn) {
    const alreadyKnown =
      safe.official ||
      users.some((u) => (u.handle || "").toLowerCase() === safe.handle.toLowerCase()) ||
      savedPublicProfiles.some((p) => (p.handle || "").toLowerCase() === safe.handle.toLowerCase());
    pubSaveBtn.hidden = !allowSave || alreadyKnown;
  }
  publicProfileModal.hidden = false;
}

function closePublicProfileModal() {
  if (publicProfileModal) publicProfileModal.hidden = true;
}

function getDirectoryProfiles() {
  const list = [];
  const seen = new Set();
  for (const u of users) {
    if (!devMode && u.isPublic === false) continue;
    seen.add((u.handle || "").toLowerCase());
    list.push({ ...u, _source: "local" });
  }
  for (const p of savedPublicProfiles) {
    const key = (p.handle || "").toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    list.push({ ...p, _source: "saved" });
  }
  for (const p of OFFICIAL_PUBLIC_PROFILES) {
    const key = (p.handle || "").toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    list.push({ ...p, _source: "official" });
  }
  return list;
}

function renderUserDirectory() {
  if (!userListEl) return;
  const all = getDirectoryProfiles();
  if (userCountBadgeEl) userCountBadgeEl.textContent = String(all.length);
  const q = (profileSearchInput?.value || "").trim().toLowerCase();
  const filtered = q
    ? all.filter(
        (u) =>
          (u.name || "").toLowerCase().includes(q) ||
          (u.handle || "").toLowerCase().includes(q) ||
          (u.bio || "").toLowerCase().includes(q)
      )
    : all;

  userListEl.innerHTML = "";
  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "setting-hint";
    empty.textContent = q ? "No public profiles match your search." : "No public profiles yet.";
    userListEl.appendChild(empty);
    return;
  }

  for (const u of filtered) {
    const isAct = u._source === "local" && u.id === activeUserId;
    const isPrivate = u._source === "local" && u.isPublic === false;
    const row = document.createElement("div");
    row.className = "user-row" + (isAct ? " active" : "");
    const planLabel = u.plan === "dev" ? "Dev" : u.plan === "ultra" ? "Ultra" : "Free";
    const badges = [
      isAct ? '<span class="wip-tag">You</span>' : "",
      u.official ? '<span class="wip-tag">Official</span>' : "",
      isPrivate ? '<span class="wip-tag">Private</span>' : "",
    ]
      .filter(Boolean)
      .join("");
    row.innerHTML =
      `<div class="user-avatar"></div>` +
      `<div class="user-row-info">` +
        `<div class="user-row-name"><span></span>${badges}</div>` +
        `<div class="user-row-sub"></div>` +
      `</div>` +
      `<div class="user-row-actions"></div>`;
    renderAvatarInto(row.querySelector(".user-avatar"), u);
    row.querySelector(".user-row-name span").textContent = u.name || "User";
    const subParts = [u.handle || "@user", planLabel];
    if (devMode && u._source === "local") {
      if (u.email) subParts.push(u.email);
      subParts.push(`${u.tokens || 0} tok`, `${(u.chats || []).length} chats`);
    } else if (u.bio && u.bio.trim()) {
      subParts.push(u.bio.trim().slice(0, 48));
    }
    row.querySelector(".user-row-sub").textContent = subParts.join(" · ");

    const acts = row.querySelector(".user-row-actions");
    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "data-btn";
    viewBtn.textContent = "View";
    viewBtn.onclick = () => openPublicProfileModal(u, false);
    acts.appendChild(viewBtn);

    if (devMode && u._source === "local" && !isAct) {
      const sw = document.createElement("button");
      sw.type = "button";
      sw.className = "data-btn";
      sw.textContent = "Switch";
      sw.onclick = () => switchUser(u.id);
      acts.appendChild(sw);
      const del = document.createElement("button");
      del.type = "button";
      del.className = "data-btn danger-btn";
      del.textContent = "Delete";
      del.onclick = () => deleteUser(u.id);
      acts.appendChild(del);
    } else if (u._source === "saved") {
      const rm = document.createElement("button");
      rm.type = "button";
      rm.className = "data-btn danger-btn";
      rm.textContent = "Remove";
      rm.onclick = () => {
        savedPublicProfiles = savedPublicProfiles.filter((x) => x.id !== u.id);
        savePublicDirectory();
        renderUserDirectory();
        showToast(`Removed ${u.name}`);
      };
      acts.appendChild(rm);
    }
    userListEl.appendChild(row);
  }
}

function renderUserModal() {
  const u = activeUser();
  if (userModalDevBadgeEl) userModalDevBadgeEl.hidden = !devMode;
  if (userModalTabsEl) userModalTabsEl.hidden = false;
  if (userDevPermsSection) userDevPermsSection.hidden = !devMode;
  if (devCreateUserSection) devCreateUserSection.hidden = !devMode;
  if (userDirHeadingEl) userDirHeadingEl.textContent = devMode ? "All accounts & public profiles" : "Public profiles";
  if (userModalTitleEl) userModalTitleEl.textContent = devMode ? "Users & Public Profiles" : "Profiles";
  if (userModalDescEl) {
    userModalDescEl.textContent = devMode
      ? "Manage profiles, public cards, roles, and accounts in Dev Mode."
      : "Customize your public profile or browse other JaceGPT profiles.";
  }
  if (guestProfileBannerEl) guestProfileBannerEl.hidden = Boolean(u);
  if (signedInProfileBodyEl) signedInProfileBodyEl.hidden = !u;

  if (u) {
    renderAvatarInto(profileAvatarPreviewEl, u);
    if (avatarSwatchesEl) {
      avatarSwatchesEl.querySelectorAll(".swatch").forEach((s) => {
        s.classList.toggle("active", s.dataset.color === u.avatarColor && !u.avatarImg);
      });
    }
    if (statChatsEl) statChatsEl.textContent = String((u.chats || []).length);
    if (statMsgsEl) statMsgsEl.textContent = String(u.messagesSent || 0);
    if (statTokensEl) statTokensEl.textContent = String(u.tokens || 0);
    if (statSpentEl) statSpentEl.textContent = String(u.tokensSpent || 0);
    if (userNameInput) userNameInput.value = u.name || "";
    if (userHandleInput) userHandleInput.value = u.handle || "";
    if (userEmailInput) userEmailInput.value = u.email || "";
    if (userBioInput) userBioInput.value = u.bio || "";
    if (userPublicCheck) userPublicCheck.checked = u.isPublic !== false;
    if (userShareBioEl) userShareBioEl.checked = u.shareBio !== false;
    if (userPlanSelect) userPlanSelect.value = u.plan || "free";
    if (userCarlCheck) userCarlCheck.checked = Boolean(u.carlAccess);
    if (userTokInput) userTokInput.value = String(u.tokens || 0);
  }
  renderUserDirectory();
}

function openUserModal(tab = "profile") {
  if (!userModal) return;
  const u = activeUser();
  if (u) syncStateToUser();
  const targetTab = !u && tab === "profile" ? "directory" : tab;
  setUserModalTab(targetTab);
  renderUserModal();
  userModal.hidden = false;
}
function closeUserModal() {
  if (userModal) userModal.hidden = true;
}
function setUserModalTab(tab) {
  userTabBtns.forEach((b) => b.classList.toggle("active", b.dataset.userTab === tab));
  if (userTabProfileEl) userTabProfileEl.hidden = tab !== "profile";
  if (userTabDirectoryEl) userTabDirectoryEl.hidden = tab !== "directory";
}

function setAuthFeedback(msg, isErr = false) {
  if (!authFeedbackEl) return;
  if (!msg) {
    authFeedbackEl.hidden = true;
    authFeedbackEl.textContent = "";
    authFeedbackEl.classList.remove("err");
    return;
  }
  authFeedbackEl.hidden = false;
  authFeedbackEl.textContent = msg;
  authFeedbackEl.classList.toggle("err", isErr);
}

function needsProfile() {
  return !isSignedIn();
}

function setAuthTab(tab) {
  authTabBtns.forEach((b) => b.classList.toggle("active", b.dataset.authTab === tab));
  if (signupForm) signupForm.hidden = tab !== "signup";
  if (loginForm) loginForm.hidden = tab !== "login";
  if (authModalTitleEl) authModalTitleEl.textContent = tab === "signup" ? "Create a profile" : "Welcome back";
  if (authModalDescEl) {
    authModalDescEl.textContent =
      tab === "signup"
        ? "A profile is required to use JaceGPT. Sign up with your email to save your chats and tokens."
        : "Log in with your email and password to continue.";
  }
  setAuthFeedback("");
}

function openAuthModal(tab = "signup") {
  if (!authModal) return;
  if (closeAuthModalBtn) closeAuthModalBtn.hidden = needsProfile();
  setAuthTab(tab);
  authModal.hidden = false;
  setTimeout(() => {
    if (tab === "signup" && signupNameEl) signupNameEl.focus();
    else if (tab === "login" && loginEmailEl) loginEmailEl.focus();
  }, 40);
}
function closeAuthModal(force = false) {
  if (force !== true && needsProfile()) {
    showToast("Create a profile or log in to continue");
    return;
  }
  if (authModal) authModal.hidden = true;
}

function signOut() {
  syncStateToUser();
  activeUserId = "";
  devMode = false;
  carlUnlocked = false;
  try {
    localStorage.removeItem(DEV_KEY);
    localStorage.removeItem(CARL_KEY);
    localStorage.removeItem(ACTIVE_USER_KEY);
  } catch {}
  loadGuestState();
  closeUserModal();
  closeDevModal();
  closeVoiceModal();
  syncAccessUI();
  setMode(hasCarlAccess() ? currentMode : "jace");
  newChat();
  showToast("Signed out");
  openAuthModal("login");
}

function switchUser(id) {
  if (!devMode) return;
  syncStateToUser();
  if (!users.some((u) => u.id === id)) return;
  activeUserId = id;
  saveUsers();
  syncUserToState();
  syncAccessUI();
  setMode(hasCarlAccess() ? currentMode : "jace");
  newChat();
  renderUserModal();
  showToast(`Switched to ${activeUser().name}`);
}

function deleteUser(id) {
  if (users.length <= 1 || id === activeUserId) return;
  const target = users.find((u) => u.id === id);
  if (!target) return;
  if (!confirm(`Delete user "${target.name}" and their chats?`)) return;
  users = users.filter((u) => u.id !== id);
  saveUsers();
  renderUserModal();
  showToast(`Deleted ${target.name}`);
}

function applySettings() {
  document.body.classList.remove(
    "theme-midnight",
    "theme-light",
    "theme-obsidian",
    "theme-paper",
    "font-sm",
    "font-md",
    "font-lg"
  );
  const theme = ULTRA_THEMES.has(settings.theme) && !canUseUltra() ? "dark" : settings.theme;
  if (theme === "midnight") document.body.classList.add("theme-midnight");
  else if (theme === "light") document.body.classList.add("theme-light");
  else if (theme === "obsidian") document.body.classList.add("theme-obsidian");
  else if (theme === "paper") document.body.classList.add("theme-paper");
  document.body.classList.add(`font-${settings.fontSize || "md"}`);
  document.body.classList.toggle("compact-mode", Boolean(settings.compact));
  document.body.classList.toggle("reduce-motion", Boolean(settings.reduceMotion));
  const sug = $("#suggestions");
  if (sug) sug.hidden = !settings.showSuggestions;
  syncUltraBar();
}

function syncSettingsForm() {
  if (setThemeEl) setThemeEl.value = settings.theme;
  if (setFontSizeEl) setFontSizeEl.value = settings.fontSize;
  if (setCompactEl) setCompactEl.checked = Boolean(settings.compact);
  if (setReduceMotionEl) setReduceMotionEl.checked = Boolean(settings.reduceMotion);
  if (setFemboyModeEl) setFemboyModeEl.checked = settings.femboyMode !== false;
  if (setCustomPromptEl) setCustomPromptEl.value = settings.customInstructions || "";
  if (setReplyLengthEl) setReplyLengthEl.value = settings.replyLength || "balanced";
  if (setTempEl) setTempEl.value = String(settings.temperature ?? 1.0);
  if (setTempValEl) setTempValEl.textContent = Number(settings.temperature ?? 1.0).toFixed(1);
  if (setEnterSendEl) setEnterSendEl.checked = Boolean(settings.enterToSend);
  if (setSuggestionsEl) setSuggestionsEl.checked = Boolean(settings.showSuggestions);
  if (setSoundEl) setSoundEl.checked = Boolean(settings.soundEffects);
  if (setAutoReadEl) setAutoReadEl.checked = Boolean(settings.autoRead);
}

function saveSettings() {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {}
  applySettings();
}

function setSettingsTab(tab = "appearance") {
  setTabBtns.forEach((b) => b.classList.toggle("active", b.dataset.setTab === tab));
  if (setTabAppearanceEl) setTabAppearanceEl.hidden = tab !== "appearance";
  if (setTabBehaviorEl) setTabBehaviorEl.hidden = tab !== "behavior";
  if (setTabDataEl) setTabDataEl.hidden = tab !== "data";
}

function openSettingsModal(tab = "appearance") {
  if (!settingsModal) return;
  syncSettingsForm();
  setSettingsTab(tab);
  settingsModal.hidden = false;
}
function closeSettingsModal() {
  if (settingsModal) settingsModal.hidden = true;
}

// ---------- Command Palette (Ctrl+P) ----------
let cmdItems = [];
let cmdSel = 0;

function buildCommandItems() {
  const items = [];
  items.push({ group: "Actions", label: "New chat", sub: "Ctrl+K", run: () => newChat() });
  items.push({ group: "Actions", label: "Open Ultra Hub & Token Vault", sub: "Ultra", run: () => openUltraModal(null, "overview") });
  items.push({ group: "Actions", label: "Browse Public Profiles", sub: "Profiles", run: () => openUserModal("directory") });
  items.push({ group: "Actions", label: "Open Settings", sub: "Ctrl+,", run: () => openSettingsModal("appearance") });
  if (hasCarlAccess()) {
    items.push({
      group: "Actions",
      label: currentMode === "carl" ? "Switch to JaceGPT mode" : "Switch to CarlGPT mode",
      sub: "Mode",
      run: () => setMode(currentMode === "carl" ? "jace" : "carl"),
    });
    items.push({
      group: "Actions",
      label: "Hide / close CarlGPT",
      sub: "Hide",
      run: () => hideCarlGPT(),
    });
  }
  if (devMode) {
    items.push({ group: "Dev", label: "Start AI Voice call", sub: "Dev Voice", run: () => openVoiceModal(false) });
    items.push({ group: "Dev", label: "Open Dev Console", sub: "Ctrl+Shift+D", run: () => openDevModal("inspector") });
    items.push({ group: "Dev", label: "Manage Dev Users", sub: "Dev", run: () => openUserModal("directory") });
    if (!hasCarlAccess()) {
      items.push({
        group: "Dev",
        label: "Show CarlGPT",
        sub: "Mode",
        run: () => {
          showCarlGPT(true);
          showToast("CarlGPT shown");
        },
      });
    }
    items.push({
      group: "Dev",
      label: devHudEnabled ? "Hide Dev HUD" : "Show Dev HUD",
      sub: "HUD",
      run: () => {
        devHudEnabled = !devHudEnabled;
        saveDevConfig();
        syncAccessUI();
      },
    });
  }

  // Models (filtered by Carl and Dev access)
  const canCarl = hasCarlAccess();
  for (const [name, cfg] of Object.entries(MODELS)) {
    if (cfg.mode === "carl" && !canCarl) continue;
    if (cfg.devOnly && !devMode) continue;
    items.push({
      group: cfg.voice ? "AI Voice · Dev" : cfg.devOnly ? "Dev Models" : cfg.ultra ? "Ultra Models" : "Standard Models",
      label: name,
      sub: cfg.devOnly && !devMode ? "Dev required" : cfg.specialty,
      run: () => {
        if (cfg.devOnly && !devMode) {
          showToast(`${name} requires Dev Mode`);
          return;
        }
        if (cfg.ultra && !canUseUltra() && !(cfg.voice && hasActiveVoiceSession())) {
          openUltraModal(name, "vault");
          return;
        }
        if (cfg.mode !== currentMode) setMode(cfg.mode);
        activeModelName = name;
        if (modelSelect) modelSelect.value = name;
        try {
          localStorage.setItem(MODEL_KEY, activeModelName);
        } catch {}
        updateSpecialtyBadge();
        syncUltraBar();
        updateDevHud();
        if (cfg.voice) openVoiceModal(false);
        else showToast(`Switched to ${name}`);
      },
    });
  }

  // Saved chats (top 12)
  for (const c of chats.slice(0, 12)) {
    items.push({
      group: "Chats",
      label: c.title || "Untitled chat",
      sub: `${(c.messages || []).length} msgs`,
      run: () => openChat(c.id),
    });
  }

  return items;
}

function renderCmdList() {
  if (!cmdListEl) return;
  const q = (cmdInputEl?.value || "").trim().toLowerCase();
  const all = buildCommandItems();
  cmdItems = q
    ? all.filter((it) => it.label.toLowerCase().includes(q) || it.sub.toLowerCase().includes(q) || it.group.toLowerCase().includes(q))
    : all;
  if (cmdSel >= cmdItems.length) cmdSel = 0;
  cmdListEl.innerHTML = "";
  if (!cmdItems.length) {
    const empty = document.createElement("div");
    empty.className = "setting-hint";
    empty.style.padding = "14px";
    empty.textContent = "No matching commands, models, or chats.";
    cmdListEl.appendChild(empty);
    return;
  }
  let lastGroup = "";
  cmdItems.forEach((it, idx) => {
    if (it.group !== lastGroup) {
      lastGroup = it.group;
      const g = document.createElement("div");
      g.className = "cmd-group";
      g.textContent = it.group;
      cmdListEl.appendChild(g);
    }
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cmd-item" + (idx === cmdSel ? " selected" : "");
    btn.innerHTML = `<span></span><span class="cmd-item-sub"></span>`;
    btn.querySelector("span").textContent = it.label;
    btn.querySelector(".cmd-item-sub").textContent = it.sub;
    btn.onmouseenter = () => {
      cmdSel = idx;
      cmdListEl.querySelectorAll(".cmd-item").forEach((el, i) => el.classList.toggle("selected", i === idx));
    };
    btn.onclick = () => {
      closeCmdPalette();
      it.run();
    };
    cmdListEl.appendChild(btn);
  });
}

function openCmdPalette() {
  if (!cmdModal) return;
  cmdSel = 0;
  if (cmdInputEl) cmdInputEl.value = "";
  renderCmdList();
  cmdModal.hidden = false;
  setTimeout(() => cmdInputEl && cmdInputEl.focus(), 20);
}
function closeCmdPalette() {
  if (cmdModal) cmdModal.hidden = true;
}

function playSound(kind) {
  if (!settings.soundEffects) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    const now = ctx.currentTime;
    if (kind === "send") {
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.08);
    } else {
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
    }
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
    setTimeout(() => ctx.close().catch(() => {}), 300);
  } catch {}
}

function stripMarkdownForSpeech(md) {
  return String(md || "")
    .replace(/```[\s\S]*?```/g, " code block ")
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#*_`>~]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stopSpeaking() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  if (speakingBtn) {
    speakingBtn.textContent = "Read";
    speakingBtn.classList.remove("speaking");
    speakingBtn = null;
  }
}

function speakText(text, btn) {
  if (!window.speechSynthesis) return;
  if (speakingBtn && speakingBtn === btn) {
    stopSpeaking();
    return;
  }
  stopSpeaking();
  const clean = stripMarkdownForSpeech(text);
  if (!clean) return;
  const utter = new SpeechSynthesisUtterance(clean);
  if (btn) {
    speakingBtn = btn;
    btn.textContent = "Stop";
    btn.classList.add("speaking");
  }
  utter.onend = utter.onerror = () => {
    if (speakingBtn === btn) stopSpeaking();
  };
  window.speechSynthesis.speak(utter);
}

function buildExtraInstructions(modelCfg) {
  const parts = [];
  if (modelCfg && modelCfg.mode === "jace") {
    if (settings.femboyMode !== false) {
      parts.push(modelCfg.voice ? FEMBOY_VOICE_INSTRUCTION : FEMBOY_STYLE_INSTRUCTION);
    } else {
      parts.push("Use a normal, clear, direct tone without femboy slang or emoticons.");
    }
  }
  const u = activeUser();
  if (u && u.shareBio !== false) {
    if (u.name && u.name !== "Dev User") parts.push(`The user's name is ${u.name}.`);
    if (u.bio && u.bio.trim()) parts.push(`User profile bio: ${u.bio.trim().slice(0, 240)}`);
  }
  if (settings.replyLength === "short") {
    parts.push("Keep your response very short, tight, and concise.");
  } else if (settings.replyLength === "detailed") {
    parts.push("Give a thorough, well-explained, detailed response.");
  }
  if (modelCfg && modelCfg.ultra) {
    if (settings.ultraDeepThink) {
      parts.push(
        "Ultra Deep Think is enabled: carefully analyze the problem step by step, check edge cases, and present a structured, deeply verified answer."
      );
    }
    if (settings.ultraHdImages) {
      const styleNote =
        settings.ultraImageStyle && settings.ultraImageStyle !== "auto"
          ? ` Use a ${settings.ultraImageStyle} visual style.`
          : "";
      parts.push(
        `Ultra HD Image Studio is enabled: when generating an image, use width=1024&height=768&nologo=true and craft a rich, high-detail prompt.${styleNote}`
      );
    }
  }
  const custom = (settings.customInstructions || "").trim();
  if (custom) {
    parts.push("User custom instructions: " + custom.slice(0, 800));
  }
  return parts.length ? " " + parts.join(" ") : "";
}

const save = () => {
  try {
    if (activeUser()) {
      syncStateToUser();
    } else {
      localStorage.setItem(STORE_KEY, JSON.stringify(chats));
    }
  } catch {}
};
const saveTokens = () => {
  try {
    if (activeUser()) {
      syncStateToUser();
    } else {
      localStorage.setItem(TOKENS_KEY, String(tokens));
      localStorage.setItem(REDEEMED_KEY, JSON.stringify(redeemedCodes));
    }
  } catch {}
  syncTokenUI();
  populateModelSelect();
  applySettings();
  if (userModal && !userModal.hidden) renderUserModal();
  if (ultraModal && !ultraModal.hidden) {
    renderUltraModels();
    renderTokenVault();
  }
};
const current = () => chats.find((c) => c.id === currentId);

function syncTokenUI() {
  const unlimited = hasUnlimitedUltra();
  if (tokenBadgeEl) {
    tokenBadgeEl.textContent = unlimited ? `∞ (${tokens})` : formatTokens(tokens).toLowerCase();
  }
  if (ultraSubEl) {
    ultraSubEl.textContent = unlimited
      ? "Unlimited Ultra active"
      : `${formatTokens(tokens).toLowerCase()} · 1 token per Ultra message`;
  }
  if (modalTokenBalanceEl) {
    modalTokenBalanceEl.textContent = unlimited
      ? `Balance: ${formatTokens(tokens).toLowerCase()} (+ unlimited Ultra active)`
      : `Balance: ${formatTokens(tokens).toLowerCase()} (1 token = 1 Ultra message)`;
  }
  if (ultraDevNotice) {
    ultraDevNotice.hidden = !unlimited;
  }
}

const DEV_HUD_KEY = "jacegbt.devHud";
const DEV_CODES_KEY = "jacegbt.devCodes";
const DEV_CFG_KEY = "jacegbt.devCfg";

let devHudEnabled = localStorage.getItem(DEV_HUD_KEY) === "1";
let customDevCodes = {};
try {
  const parsedDevCodes = JSON.parse(localStorage.getItem(DEV_CODES_KEY) || "{}");
  if (parsedDevCodes && typeof parsedDevCodes === "object") customDevCodes = parsedDevCodes;
} catch {}
let devConfig = { apiOverride: "", promptOverrideOn: false, promptOverride: "" };
try {
  const parsedCfg = JSON.parse(localStorage.getItem(DEV_CFG_KEY) || "null");
  if (parsedCfg && typeof parsedCfg === "object") devConfig = { ...devConfig, ...parsedCfg };
} catch {}
const devLogs = [];
const devTelemetry = { requests: 0, lastLatencyMs: null, lastApiModel: "", lastStatus: "" };

function saveDevConfig() {
  try {
    localStorage.setItem(DEV_CFG_KEY, JSON.stringify(devConfig));
    localStorage.setItem(DEV_HUD_KEY, devHudEnabled ? "1" : "0");
    localStorage.setItem(DEV_CODES_KEY, JSON.stringify(customDevCodes));
  } catch {}
}

function getAllTokenCodes() {
  return { ...TOKEN_CODES, ...customDevCodes };
}

function devLog(kind, title, meta = "", isErr = false) {
  devLogs.unshift({
    ts: new Date().toLocaleTimeString([], { hour12: false }),
    kind,
    title,
    meta,
    isErr,
  });
  if (devLogs.length > 60) devLogs.length = 60;
  if (devLogCountEl) devLogCountEl.textContent = String(devLogs.length);
  if (devModal && !devModal.hidden && devTabLogsEl && !devTabLogsEl.hidden) renderDevLogs();
}

function getEffectiveSystemPrompt(modelCfg) {
  if (devMode && devConfig.promptOverrideOn && devConfig.promptOverride.trim()) {
    return devConfig.promptOverride.trim().slice(0, 4000);
  }
  return modelCfg.prompt + " " + BASE_INSTRUCTIONS + buildExtraInstructions(modelCfg);
}

function updateDevHud() {
  if (!devHudEl) return;
  const show = Boolean(devMode && devHudEnabled);
  devHudEl.hidden = !show;
  if (!show || !devHudTextEl) return;
  const cfg = MODELS[activeModelName] || MODELS["JaceGPT.FEM 1.0"];
  const apiName = (devConfig.apiOverride || cfg.apiModel || "gemini-3.5-flash-lite").replace("gemini-", "");
  const c = current();
  const msgCount = c ? c.messages.length : 0;
  const limit = cfg.ultra ? 80 : 40;
  const lat = devTelemetry.lastLatencyMs != null ? `${devTelemetry.lastLatencyMs}ms` : "—";
  const ov = devConfig.promptOverrideOn && devConfig.promptOverride.trim() ? " · PROMPT-OVR" : "";
  devHudTextEl.textContent = `${activeModelName} · ${apiName} · ${lat} · mem ${msgCount}/${limit} · tok ${tokens}${ov}`;
}

function renderDevInspector() {
  const cfg = MODELS[activeModelName] || MODELS["JaceGPT.FEM 1.0"];
  const c = current();
  const msgCount = c ? c.messages.length : 0;
  const limit = cfg.ultra ? 80 : 40;
  const sysPrompt = getEffectiveSystemPrompt(cfg);
  const chatChars = (c ? c.messages.slice(-limit).reduce((n, m) => n + String(m.text || "").length, 0) : 0) + sysPrompt.length;
  const estTok = Math.round(chatChars / 4);

  if (devStatLatencyEl) devStatLatencyEl.textContent = devTelemetry.lastLatencyMs != null ? String(devTelemetry.lastLatencyMs) : "—";
  if (devStatReqsEl) devStatReqsEl.textContent = String(devTelemetry.requests);
  if (devStatCtxEl) devStatCtxEl.textContent = `${msgCount}/${limit}`;
  if (devStatEstTokEl) devStatEstTokEl.textContent = String(estTok);

  if (devRuntimeInfoEl) {
    const endpoint = window.JACEGBT_API === "DIRECT_GEMINI" ? "DIRECT_GEMINI" : "/api/chat";
    const apiTarget = devConfig.apiOverride || cfg.apiModel;
    const u = activeUser();
    devRuntimeInfoEl.innerHTML =
      `<div>mode: <strong>${escapeHTML(currentMode)}</strong></div>` +
      `<div>endpoint: <strong>${escapeHTML(endpoint)}</strong></div>` +
      `<div>api: <strong>${escapeHTML(apiTarget)}</strong></div>` +
      `<div>user: <strong>${escapeHTML(u ? u.name : "guest")}</strong></div>`;
  }
  if (devApiOverrideEl) devApiOverrideEl.value = devConfig.apiOverride || "";
  if (devPromptPreviewEl) devPromptPreviewEl.textContent = sysPrompt;
  if (devPromptOverrideCheck) devPromptOverrideCheck.checked = Boolean(devConfig.promptOverrideOn);
  if (devPromptOverrideInput) {
    devPromptOverrideInput.value = devConfig.promptOverride || "";
    devPromptOverrideInput.hidden = !devConfig.promptOverrideOn;
  }
}

function renderDevCodes() {
  if (!devCodesListEl) return;
  devCodesListEl.innerHTML = "";
  const special = [
    { code: DEV_CODE, desc: "Unlocks Dev Mode & Dev Console", kind: "system" },
    { code: CARL_CODE, desc: "Unlocks CarlGPT mode", kind: "system" },
  ];
  const allTok = getAllTokenCodes();
  const rows = [
    ...special,
    ...Object.entries(allTok).map(([code, amt]) => ({
      code,
      desc: `+${amt} ${amt === 1 ? "token" : "tokens"}`,
      kind: Object.prototype.hasOwnProperty.call(customDevCodes, code) ? "custom" : "token",
      used: redeemedCodes.includes(code),
    })),
  ];

  for (const r of rows) {
    const row = document.createElement("div");
    row.className = "dev-row";
    const badge =
      r.kind === "system"
        ? '<span class="wip-tag">UNLOCK</span>'
        : r.kind === "custom"
          ? '<span class="wip-tag">CUSTOM</span>'
          : r.used
            ? '<span class="wip-tag">USED</span>'
            : "";
    row.innerHTML =
      `<div class="dev-row-main">` +
        `<div class="dev-row-code"><span></span>${badge}</div>` +
        `<div class="dev-row-sub"></div>` +
      `</div>` +
      `<div class="dev-row-acts"></div>`;
    row.querySelector(".dev-row-code span").textContent = r.code;
    row.querySelector(".dev-row-sub").textContent = r.desc;
    const acts = row.querySelector(".dev-row-acts");

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "data-btn";
    copyBtn.textContent = "Copy";
    copyBtn.onclick = () => {
      navigator.clipboard.writeText(r.code).catch(() => {});
      showToast(`Copied ${r.code}`);
    };
    acts.appendChild(copyBtn);

    if (r.kind !== "system") {
      if (r.used) {
        const unuseBtn = document.createElement("button");
        unuseBtn.type = "button";
        unuseBtn.className = "data-btn";
        unuseBtn.textContent = "Reset";
        unuseBtn.onclick = () => {
          redeemedCodes = redeemedCodes.filter((x) => x !== r.code);
          saveTokens();
          renderDevCodes();
          showToast(`Reset ${r.code}`);
        };
        acts.appendChild(unuseBtn);
      } else {
        const runBtn = document.createElement("button");
        runBtn.type = "button";
        runBtn.className = "data-btn";
        runBtn.textContent = "Redeem";
        runBtn.onclick = () => {
          const res = redeemTokenCode(r.code);
          renderDevCodes();
          if (res) showToast(res.ok ? `Redeemed ${r.code}` : "Already used");
        };
        acts.appendChild(runBtn);
      }
      if (r.kind === "custom") {
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "data-btn danger-btn";
        delBtn.textContent = "Del";
        delBtn.onclick = () => {
          delete customDevCodes[r.code];
          saveDevConfig();
          renderDevCodes();
          showToast(`Deleted ${r.code}`);
        };
        acts.appendChild(delBtn);
      }
    }
    devCodesListEl.appendChild(row);
  }
}

function renderDevLogs() {
  if (devLogCountEl) devLogCountEl.textContent = String(devLogs.length);
  if (!devLogListEl) return;
  devLogListEl.innerHTML = "";
  if (!devLogs.length) {
    const empty = document.createElement("div");
    empty.className = "setting-hint";
    empty.textContent = "No network or Dev events recorded yet this session.";
    devLogListEl.appendChild(empty);
    return;
  }
  for (const entry of devLogs) {
    const el = document.createElement("div");
    el.className = "dev-log-entry" + (entry.isErr ? " err" : "");
    el.innerHTML =
      `<div class="dev-log-head"><span></span><span class="wip-tag"></span></div>` +
      (entry.meta ? `<div class="dev-log-meta"></div>` : "");
    el.querySelector(".dev-log-head span").textContent = `${entry.ts} · ${entry.title}`;
    el.querySelector(".dev-log-head .wip-tag").textContent = entry.kind;
    if (entry.meta) el.querySelector(".dev-log-meta").textContent = entry.meta;
    devLogListEl.appendChild(el);
  }
}

function renderDevStorage() {
  if (!devStorageListEl) return;
  devStorageListEl.innerHTML = "";
  const keys = [];
  let totalBytes = 0;
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith("jacegbt.")) continue;
      const val = localStorage.getItem(k) || "";
      const bytes = val.length * 2;
      totalBytes += bytes;
      keys.push({ k, bytes });
    }
  } catch {}
  keys.sort((a, b) => b.bytes - a.bytes);
  if (devStorageTotalEl) devStorageTotalEl.textContent = `${(totalBytes / 1024).toFixed(1)} KB`;
  if (!keys.length) {
    const empty = document.createElement("div");
    empty.className = "setting-hint";
    empty.textContent = "No jacegbt.* keys stored.";
    devStorageListEl.appendChild(empty);
    return;
  }
  for (const item of keys) {
    const row = document.createElement("div");
    row.className = "dev-row";
    row.innerHTML =
      `<div class="dev-row-main"><div class="dev-row-code"></div><div class="dev-row-sub"></div></div>` +
      `<div class="dev-row-acts"><button type="button" class="data-btn danger-btn">Clear</button></div>`;
    row.querySelector(".dev-row-code").textContent = item.k;
    row.querySelector(".dev-row-sub").textContent = `${(item.bytes / 1024).toFixed(2)} KB`;
    row.querySelector("button").onclick = () => {
      if (!confirm(`Clear storage key "${item.k}"?`)) return;
      try {
        localStorage.removeItem(item.k);
      } catch {}
      renderDevStorage();
      showToast(`Cleared ${item.k}`);
    };
    devStorageListEl.appendChild(row);
  }
}

function setDevTab(tab) {
  devTabBtns.forEach((b) => b.classList.toggle("active", b.dataset.devTab === tab));
  if (devTabInspectorEl) devTabInspectorEl.hidden = tab !== "inspector";
  if (devTabCodesEl) devTabCodesEl.hidden = tab !== "codes";
  if (devTabLogsEl) devTabLogsEl.hidden = tab !== "logs";
  if (devTabStorageEl) devTabStorageEl.hidden = tab !== "storage";
  if (tab === "inspector") renderDevInspector();
  else if (tab === "codes") renderDevCodes();
  else if (tab === "logs") renderDevLogs();
  else if (tab === "storage") renderDevStorage();
}

function openDevModal(tab = "inspector") {
  if (!devMode || !devModal) return;
  setDevTab(tab);
  devModal.hidden = false;
}
function closeDevModal() {
  if (devModal) devModal.hidden = true;
}

function handleDevSlashCommand(rawText) {
  if (!devMode || !rawText.startsWith("/")) return false;
  const parts = rawText.trim().split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const arg = parts.slice(1).join(" ").trim();
  if (cmd === "/dev" || cmd === "/console") {
    openDevModal("inspector");
    input.value = "";
    autosize();
    return true;
  }
  if (cmd === "/clear") {
    newChat();
    input.value = "";
    autosize();
    showToast("Started fresh chat");
    return true;
  }
  if (cmd === "/tokens") {
    if (!arg) {
      addSystemNotice(`Current token balance: ${tokens}. Usage: /tokens +10 or /tokens 25`);
    } else if (/^[+-]\d+$/.test(arg)) {
      tokens = Math.max(0, Math.min(9999, tokens + parseInt(arg, 10)));
      saveTokens();
      addSystemNotice(`Tokens updated to ${tokens}.`);
      showToast(`Tokens: ${tokens}`);
    } else if (/^\d+$/.test(arg)) {
      tokens = Math.max(0, Math.min(9999, parseInt(arg, 10)));
      saveTokens();
      addSystemNotice(`Tokens set to ${tokens}.`);
      showToast(`Tokens: ${tokens}`);
    } else {
      addSystemNotice("Usage: /tokens +10 or /tokens 25");
    }
    devLog("DEV", `Slash command ${rawText}`, `tokens=${tokens}`);
    input.value = "";
    autosize();
    return true;
  }
  if (cmd === "/model") {
    if (!arg) {
      addSystemNotice(`Active model: ${activeModelName}. Available: ${Object.keys(MODELS).join(", ")}`);
    } else {
      const q = arg.toLowerCase();
      const match = Object.keys(MODELS).find((m) => m.toLowerCase().includes(q));
      if (!match) {
        addSystemNotice(`No model matching "${arg}".`);
      } else {
        const cfg = MODELS[match];
        if (cfg.mode !== currentMode) setMode(cfg.mode);
        activeModelName = match;
        if (modelSelect) modelSelect.value = match;
        try {
          localStorage.setItem(MODEL_KEY, activeModelName);
        } catch {}
        updateSpecialtyBadge();
        syncUltraBar();
        updateDevHud();
        addSystemNotice(`Switched model to ${match}.`);
        showToast(`Model: ${match}`);
        devLog("DEV", `Switched model`, match);
      }
    }
    input.value = "";
    autosize();
    return true;
  }
  if (cmd === "/voice") {
    openVoiceModal(false);
    input.value = "";
    autosize();
    return true;
  }
  if (cmd === "/carl") {
    const sub = arg.toLowerCase();
    if (sub === "off" || sub === "hide" || sub === "close" || (!sub && hasCarlAccess())) {
      hideCarlGPT();
      addSystemNotice("CarlGPT hidden. Use /carl or Dev Mode to show it again.");
    } else {
      showCarlGPT(true);
      addSystemNotice("CarlGPT shown. Click ✕ on the switcher or run /carl off to hide it.");
      showToast("CarlGPT shown");
    }
    devLog("DEV", `Slash command ${rawText}`, `carl=${hasCarlAccess()}`);
    input.value = "";
    autosize();
    return true;
  }
  if (cmd === "/help") {
    addSystemNotice("Dev slash commands: /dev (open console), /voice (open AI Voice), /carl [on|off] (show/hide CarlGPT), /tokens +10 (edit balance), /model <name> (switch model), /clear (new chat), /help (show commands).");
    input.value = "";
    autosize();
    return true;
  }
  return false;
}

function redeemTokenCode(rawCode) {
  const code = (rawCode || "").trim().toUpperCase();
  const allCodes = getAllTokenCodes();
  if (!Object.prototype.hasOwnProperty.call(allCodes, code)) return null;
  if (redeemedCodes.includes(code)) {
    return {
      ok: false,
      message: `Code ${code} has already been redeemed. Balance: ${formatTokens(tokens).toLowerCase()}.`,
    };
  }
  const amount = allCodes[code];
  tokens += amount;
  redeemedCodes.push(code);
  saveTokens();
  devLog("CODE", `Redeemed ${code}`, `+${amount} token(s), balance=${tokens}`);
  return {
    ok: true,
    amount,
    message: `Code ${code} redeemed: +${formatTokens(amount).toLowerCase()} added (balance: ${formatTokens(tokens).toLowerCase()}).`,
  };
}

// ---------- Ultra Hub, Toolbar & Daily Token Vault ----------
function syncUltraBar() {
  if (!ultraBarEl) return;
  const cfg = MODELS[activeModelName];
  const show = Boolean(cfg && cfg.ultra && canUseUltra());
  ultraBarEl.hidden = !show;
  if (ultraDeepThinkBtn) {
    ultraDeepThinkBtn.classList.toggle("active", Boolean(settings.ultraDeepThink));
    ultraDeepThinkBtn.setAttribute("aria-pressed", String(Boolean(settings.ultraDeepThink)));
  }
  if (ultraHdBtn) {
    ultraHdBtn.classList.toggle("active", Boolean(settings.ultraHdImages));
    ultraHdBtn.setAttribute("aria-pressed", String(Boolean(settings.ultraHdImages)));
  }
  if (ultraStyleSelect) {
    ultraStyleSelect.value = settings.ultraImageStyle || "auto";
    ultraStyleSelect.hidden = !settings.ultraHdImages;
  }
}

function getLastDailyClaim() {
  const u = activeUser();
  if (u) return Number(u.lastDailyClaim) || 0;
  return Number(localStorage.getItem(DAILY_CLAIM_KEY)) || 0;
}

function setLastDailyClaim(ts) {
  const u = activeUser();
  if (u) {
    u.lastDailyClaim = ts;
    saveUsers();
  } else {
    try {
      localStorage.setItem(DAILY_CLAIM_KEY, String(ts));
    } catch {}
  }
}

function renderTokenVault() {
  const u = activeUser();
  if (vaultBalanceEl) vaultBalanceEl.textContent = hasUnlimitedUltra() ? `∞` : String(tokens);
  if (vaultSpentEl) vaultSpentEl.textContent = String((u && u.tokensSpent) || 0);
  if (vaultCodesCountEl) vaultCodesCountEl.textContent = String(redeemedCodes.length);

  const dayMs = 24 * 60 * 60 * 1000;
  const last = getLastDailyClaim();
  const remaining = Math.max(0, last + dayMs - Date.now());
  if (claimDailyBtn) {
    claimDailyBtn.disabled = remaining > 0;
    claimDailyBtn.textContent = remaining > 0 ? "Claimed" : "Claim +1";
  }
  if (dailyClaimSubEl) {
    if (remaining > 0) {
      const hrs = Math.floor(remaining / 3600000);
      const mins = Math.ceil((remaining % 3600000) / 60000);
      dailyClaimSubEl.textContent = `Next free token available in ${hrs}h ${mins}m.`;
    } else {
      dailyClaimSubEl.textContent = "Claim +1 free Ultra token every 24 hours.";
    }
  }

  if (redeemedListEl) {
    redeemedListEl.innerHTML = "";
    if (!redeemedCodes.length) {
      const empty = document.createElement("span");
      empty.className = "setting-hint";
      empty.textContent = "No codes redeemed yet.";
      redeemedListEl.appendChild(empty);
    } else {
      for (const c of redeemedCodes) {
        const chip = document.createElement("span");
        chip.className = "redeemed-chip";
        chip.textContent = c;
        redeemedListEl.appendChild(chip);
      }
    }
  }
}

function claimDailyToken() {
  const dayMs = 24 * 60 * 60 * 1000;
  if (Date.now() - getLastDailyClaim() < dayMs) return;
  tokens += 1;
  setLastDailyClaim(Date.now());
  saveTokens();
  renderTokenVault();
  showToast("+1 daily Ultra token claimed");
}

function renderUltraModels() {
  if (!ultraModelListEl) return;
  ultraModelListEl.innerHTML = "";
  const canCarl = hasCarlAccess();
  const ultraOk = canUseUltra();
  const entries = Object.entries(MODELS).filter(
    ([, cfg]) => cfg.ultra && (cfg.mode === "jace" || canCarl) && (!cfg.devOnly || devMode)
  );
  for (const [name, cfg] of entries) {
    const isAct = name === activeModelName;
    const needsDev = Boolean(cfg.devOnly && !devMode);
    const card = document.createElement("div");
    card.className = "ultra-model-card" + (isAct ? " active" : "");
    const modeTag = cfg.mode === "carl" ? "CarlGPT" : "JaceGPT";
    const devBadge = cfg.devOnly ? `<span class="wip-tag">DEV</span>` : "";
    const btnText = isAct ? "Active" : needsDev ? "Dev only" : ultraOk ? "Use" : "Need token";
    card.innerHTML =
      `<div class="ultra-model-meta">` +
        `<div class="ultra-model-name"><span></span><span class="wip-tag">${modeTag}</span>${devBadge}</div>` +
        `<div class="ultra-model-spec"></div>` +
      `</div>` +
      `<button type="button" class="${isAct || needsDev ? "data-btn" : "primary-sm-btn"}">${btnText}</button>`;
    card.querySelector(".ultra-model-name span").textContent = name;
    card.querySelector(".ultra-model-spec").textContent = cfg.specialty;
    const btn = card.querySelector("button");
    btn.onclick = () => {
      if (needsDev) {
        showToast(`${name} requires Dev Mode`);
        return;
      }
      if (!canUseUltra() && !(cfg.voice && hasActiveVoiceSession())) {
        setUltraTab("vault");
        showToast("Claim your daily token or redeem a code");
        return;
      }
      if (cfg.mode !== currentMode) setMode(cfg.mode);
      activeModelName = name;
      if (modelSelect) modelSelect.value = name;
      try {
        localStorage.setItem(MODEL_KEY, activeModelName);
      } catch {}
      updateSpecialtyBadge();
      syncUltraBar();
      closeUltraModal();
      if (cfg.voice) openVoiceModal(false);
      else showToast(`Switched to ${name}`);
    };
    ultraModelListEl.appendChild(card);
  }
}

function setUltraTab(tab) {
  ultraTabBtns.forEach((b) => b.classList.toggle("active", b.dataset.ultraTab === tab));
  if (ultraTabOverviewEl) ultraTabOverviewEl.hidden = tab !== "overview";
  if (ultraTabModelsEl) ultraTabModelsEl.hidden = tab !== "models";
  if (ultraTabVaultEl) ultraTabVaultEl.hidden = tab !== "vault";
  if (tab === "models") renderUltraModels();
  if (tab === "vault") renderTokenVault();
}

function openUltraModal(modelName, tab = "overview") {
  if (!ultraModal) return;
  if (ultraModalMsg) {
    const isVoice = Boolean(modelName && MODELS[modelName]?.voice);
    ultraModalMsg.textContent = modelName
      ? isVoice
        ? `${modelName} costs 1 token for 5 minutes of live voice chat (unlimited for Ultra members). Claim a daily token or redeem a code.`
        : `${modelName} costs 1 token per message (or requires the Ultra plan, work in progress). Claim a daily token or redeem a code.`
      : "Explore Ultra models, Live Voice (1 token = 5 mins, ∞ for Ultra), Deep Think, HD Image Studio, and your Token Vault.";
  }
  if (redeemFeedbackEl) {
    redeemFeedbackEl.hidden = true;
    redeemFeedbackEl.textContent = "";
    redeemFeedbackEl.classList.remove("err");
  }
  syncTokenUI();
  setUltraTab(tab);
  renderUltraModels();
  renderTokenVault();
  ultraModal.hidden = false;
}
function closeUltraModal() {
  if (ultraModal) ultraModal.hidden = true;
}

// ---------- Live Voice Ultra (1 token = 5 mins · ∞ for Ultra members) ----------
const VOICE_SESSION_MS = 5 * 60 * 1000;
const VOICE_SESSION_KEY = "jacegbt.voiceSessionEnd";
let voiceRecognition = null;
let voiceListening = false;
let voiceSpeaking = false;
let voiceTimerId = null;

function getVoiceModelForMode(mode = currentMode) {
  return mode === "carl" ? "CarlGPT.OG Voice Ultra" : "JaceGPT.FEM Voice Ultra";
}

function getVoiceSessionEnd() {
  const u = activeUser();
  if (u) return Number(u.voiceSessionEnd) || 0;
  return Number(localStorage.getItem(VOICE_SESSION_KEY)) || 0;
}

function setVoiceSessionEnd(ts) {
  const u = activeUser();
  if (u) {
    u.voiceSessionEnd = ts;
    saveUsers();
  } else {
    try {
      if (ts > 0) localStorage.setItem(VOICE_SESSION_KEY, String(ts));
      else localStorage.removeItem(VOICE_SESSION_KEY);
    } catch {}
  }
}

function hasActiveVoiceSession() {
  return hasUnlimitedUltra() || getVoiceSessionEnd() > Date.now();
}

function formatVoiceTime(ms) {
  const sec = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function startOrExtendVoiceSession(forceExtend = false) {
  if (hasUnlimitedUltra()) return { ok: true, charged: false };
  const now = Date.now();
  const curEnd = getVoiceSessionEnd();
  if (!forceExtend && curEnd > now) return { ok: true, charged: false };
  if (tokens < 1) {
    openUltraModal(getVoiceModelForMode(), "vault");
    showToast("1 token unlocks 5 mins of Voice Ultra");
    return { ok: false, charged: false };
  }
  const prevEnd = curEnd;
  tokens = Math.max(0, tokens - 1);
  const curUser = activeUser();
  if (curUser) curUser.tokensSpent = (curUser.tokensSpent || 0) + 1;
  const newEnd = Math.max(now, curEnd) + VOICE_SESSION_MS;
  setVoiceSessionEnd(newEnd);
  saveTokens();
  devLog("VOICE", forceExtend ? "Extended voice +5m" : "Started 5m voice session", `1 token spent, balance=${tokens}`);
  showToast(forceExtend ? "+5 mins added (1 token)" : "5-min Voice Ultra session started (1 token)");
  updateVoiceTimerUI();
  return { ok: true, charged: true, prevEnd };
}

function setVoiceStageState(state, statusText) {
  if (voiceStageEl) {
    voiceStageEl.classList.remove("listening", "speaking", "thinking");
    if (state) voiceStageEl.classList.add(state);
  }
  if (voiceStatusEl && statusText) voiceStatusEl.textContent = statusText;
  if (voiceMicBtn) {
    voiceMicBtn.classList.toggle("listening", state === "listening");
    voiceMicBtn.textContent =
      state === "listening"
        ? "Listening... (tap to stop)"
        : state === "thinking"
          ? "Thinking..."
          : state === "speaking"
            ? "Interrupt & talk"
            : "Start talking";
  }
  if (voiceStopSpeakBtn) voiceStopSpeakBtn.hidden = state !== "speaking";
}

function appendVoiceLine(who, text, isAi = false) {
  if (!voiceTranscriptEl || !text) return;
  voiceTranscriptEl.querySelector(".voice-empty")?.remove();
  const line = document.createElement("div");
  line.className = "voice-line" + (isAi ? " ai" : "");
  line.innerHTML = `<span class="voice-line-who"></span><span class="voice-line-txt"></span>`;
  line.querySelector(".voice-line-who").textContent = who;
  line.querySelector(".voice-line-txt").textContent = text;
  voiceTranscriptEl.appendChild(line);
  voiceTranscriptEl.scrollTop = voiceTranscriptEl.scrollHeight;
}

function populateVoices() {
  if (!voiceSelectEl || !window.speechSynthesis) return;
  const list = window.speechSynthesis.getVoices() || [];
  if (!list.length) return;
  const prev = voiceSelectEl.value;
  voiceSelectEl.innerHTML = "";
  const defaultOpt = document.createElement("option");
  defaultOpt.value = "";
  defaultOpt.textContent = "Default voice";
  voiceSelectEl.appendChild(defaultOpt);
  for (const v of list) {
    const opt = document.createElement("option");
    opt.value = v.name;
    opt.textContent = `${v.name} (${v.lang})`;
    voiceSelectEl.appendChild(opt);
  }
  if (prev && list.some((v) => v.name === prev)) voiceSelectEl.value = prev;
}

if (window.speechSynthesis) {
  populateVoices();
  window.speechSynthesis.onvoiceschanged = populateVoices;
}

function stopVoiceListening() {
  voiceListening = false;
  if (voiceRecognition) {
    try {
      voiceRecognition.onend = null;
      voiceRecognition.stop();
    } catch {}
    voiceRecognition = null;
  }
}

function stopVoiceSpeech() {
  voiceSpeaking = false;
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  if (voiceStopSpeakBtn) voiceStopSpeakBtn.hidden = true;
}

function voiceSpeak(text, onDone) {
  if (!window.speechSynthesis) {
    if (onDone) onDone();
    return;
  }
  stopVoiceSpeech();
  const clean = stripMarkdownForSpeech(text);
  if (!clean) {
    if (onDone) onDone();
    return;
  }
  const utter = new SpeechSynthesisUtterance(clean);
  const chosenName = voiceSelectEl?.value || "";
  if (chosenName) {
    const match = (window.speechSynthesis.getVoices() || []).find((v) => v.name === chosenName);
    if (match) utter.voice = match;
  }
  const rate = parseFloat(voiceRateSelectEl?.value || "1.0");
  utter.rate = Number.isFinite(rate) ? rate : 1.0;
  if (currentMode === "jace") utter.pitch = 1.12;
  else utter.pitch = 0.92;

  voiceSpeaking = true;
  if (voiceModal && !voiceModal.hidden) setVoiceStageState("speaking", "Speaking...");
  utter.onend = utter.onerror = () => {
    voiceSpeaking = false;
    if (voiceModal && !voiceModal.hidden) {
      setVoiceStageState("", "Ready — tap Start talking or speak");
    }
    if (onDone) onDone();
  };
  window.speechSynthesis.speak(utter);
}

function updateVoiceTimerUI() {
  const unlimited = hasUnlimitedUltra();
  const rem = getVoiceSessionEnd() - Date.now();
  if (voiceCallBtn) voiceCallBtn.classList.toggle("active", hasActiveVoiceSession());
  if (!voiceTimerBadgeEl) return;
  if (unlimited) {
    voiceTimerBadgeEl.textContent = "∞ · Ultra unlimited";
    voiceTimerBadgeEl.classList.add("ultra-pill");
    if (voiceExtendBtn) voiceExtendBtn.hidden = true;
  } else if (rem > 0) {
    voiceTimerBadgeEl.textContent = `${formatVoiceTime(rem)} left`;
    voiceTimerBadgeEl.classList.add("ultra-pill");
    if (voiceExtendBtn) voiceExtendBtn.hidden = false;
  } else {
    voiceTimerBadgeEl.textContent = "1 token = 5:00";
    voiceTimerBadgeEl.classList.remove("ultra-pill");
    if (voiceExtendBtn) voiceExtendBtn.hidden = tokens < 1;
  }
}

function startVoiceTimerLoop() {
  if (voiceTimerId) clearInterval(voiceTimerId);
  updateVoiceTimerUI();
  voiceTimerId = setInterval(() => {
    const unlimited = hasUnlimitedUltra();
    const prevActive = getVoiceSessionEnd() > 0;
    const rem = getVoiceSessionEnd() - Date.now();
    updateVoiceTimerUI();
    if (!unlimited && prevActive && rem <= 0) {
      setVoiceSessionEnd(0);
      stopVoiceListening();
      stopVoiceSpeech();
      setVoiceStageState("", "5-minute session ended. Add +5m (1 token) to continue.");
      showToast("Voice session ended (5 mins)");
      populateModelSelect();
    }
  }, 1000);
}

function openVoiceModal(autoStartMic = false) {
  if (!voiceModal) return;
  if (!devMode) {
    showToast("AI Voice requires Dev Mode");
    return;
  }
  const vModel = getVoiceModelForMode();
  if (!hasActiveVoiceSession() && tokens < 1) {
    openUltraModal(vModel, "vault");
    showToast("1 token unlocks 5 mins of Live Voice (∞ for Ultra)");
    return;
  }
  activeModelName = vModel;
  if (modelSelect) modelSelect.value = vModel;
  try {
    localStorage.setItem(MODEL_KEY, activeModelName);
  } catch {}
  updateSpecialtyBadge();
  syncUltraBar();
  updateDevHud();

  const ui = MODE_UI[currentMode];
  if (voiceAvatarImgEl) voiceAvatarImgEl.src = ui.logo;
  if (voiceModelNameEl) voiceModelNameEl.textContent = vModel;
  populateVoices();
  setVoiceStageState(
    "",
    hasActiveVoiceSession()
      ? "Session active — tap Start talking or type below."
      : "Tap Start talking to begin (1 token = 5 mins)."
  );
  voiceModal.hidden = false;
  startVoiceTimerLoop();
  if (autoStartMic) startVoiceListening();
}

function closeVoiceModal() {
  stopVoiceListening();
  stopVoiceSpeech();
  if (voiceTimerId) {
    clearInterval(voiceTimerId);
    voiceTimerId = null;
  }
  if (voiceModal) voiceModal.hidden = true;
}

async function sendVoiceTurn(spokenText) {
  const clean = (spokenText || "").trim();
  if (!clean || busy) return;
  const sess = startOrExtendVoiceSession(false);
  if (!sess.ok) return;

  const vModel = getVoiceModelForMode();
  activeModelName = vModel;
  if (modelSelect) modelSelect.value = vModel;
  const u = activeUser();
  appendVoiceLine(u && u.name ? u.name : "You", clean, false);
  setVoiceStageState("thinking", "Thinking...");

  const res = await send(clean, { fromVoice: true, voiceSessionStarted: sess });
  if (res && res.ok && res.reply) {
    appendVoiceLine(currentMode === "carl" ? "CarlGPT" : "JaceGPT", res.reply, true);
    voiceSpeak(res.reply, () => {
      if (
        voiceModal &&
        !voiceModal.hidden &&
        voiceAutoListenCheck?.checked &&
        hasActiveVoiceSession()
      ) {
        setTimeout(() => {
          if (voiceModal && !voiceModal.hidden && !busy && !voiceSpeaking) startVoiceListening();
        }, 280);
      }
    });
  } else {
    setVoiceStageState("", "Could not get a reply. Tap Start talking to retry.");
  }
}

function startVoiceListening() {
  if (voiceListening) {
    stopVoiceListening();
    setVoiceStageState("", "Paused — tap Start talking when ready.");
    return;
  }
  if (voiceSpeaking) stopVoiceSpeech();
  const sess = startOrExtendVoiceSession(false);
  if (!sess.ok) return;

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    setVoiceStageState("", "Mic speech recognition isn't supported in this browser — type below and press Speak.");
    if (voiceTextInput) voiceTextInput.focus();
    return;
  }

  stopVoiceListening();
  const rec = new SR();
  rec.lang = "en-US";
  rec.interimResults = true;
  rec.continuous = false;
  voiceRecognition = rec;
  voiceListening = true;
  setVoiceStageState("listening", "Listening... speak now");

  let finalText = "";
  rec.onresult = (e) => {
    let interim = "";
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const t = e.results[i][0].transcript;
      if (e.results[i].isFinal) finalText += t;
      else interim += t;
    }
    const preview = (finalText + " " + interim).trim();
    if (preview && voiceStatusEl) voiceStatusEl.textContent = `"${preview.slice(0, 72)}"`;
  };
  rec.onerror = (e) => {
    voiceListening = false;
    if (e.error === "not-allowed") {
      setVoiceStageState("", "Mic permission blocked — allow microphone or type below.");
    } else if (e.error !== "no-speech" && e.error !== "aborted") {
      setVoiceStageState("", `Mic error (${e.error}) — tap Start talking or type below.`);
    } else {
      setVoiceStageState("", "Didn't catch anything — tap Start talking to try again.");
    }
  };
  rec.onend = () => {
    const heard = finalText.trim();
    voiceListening = false;
    voiceRecognition = null;
    if (heard && voiceModal && !voiceModal.hidden) {
      sendVoiceTurn(heard);
    } else if (voiceModal && !voiceModal.hidden && !busy && !voiceSpeaking) {
      setVoiceStageState("", "Ready — tap Start talking or type below.");
    }
  };
  try {
    rec.start();
  } catch {
    voiceListening = false;
    setVoiceStageState("", "Could not start mic — try typing below.");
  }
}

// ---------- Mode, Access & Separated Models ----------
function getModeModels(mode) {
  return Object.entries(MODELS).filter(([, cfg]) => cfg.mode === mode);
}

function updateSpecialtyBadge() {
  const el = $("#modelSpecialty");
  if (!el) return;
  const cfg = MODELS[activeModelName];
  if (!cfg) {
    el.hidden = true;
    return;
  }
  el.hidden = false;
  if (cfg.voice) {
    const rem = getVoiceSessionEnd() - Date.now();
    el.textContent = hasUnlimitedUltra()
      ? `${activeModelName} · AI Voice (Dev) · ∞ unlimited`
      : rem > 0
        ? `${activeModelName} · AI Voice active (${formatVoiceTime(rem)} left)`
        : `${activeModelName} · AI Voice (Dev) · 1 token = 5 mins (${formatTokens(tokens).toLowerCase()} left)`;
  } else if (cfg.devOnly) {
    el.textContent = `${activeModelName} · ${cfg.specialty} · Dev`;
  } else if (cfg.ultra) {
    el.textContent = hasUnlimitedUltra()
      ? `${activeModelName} · ${cfg.specialty} · Ultra unlimited`
      : `${activeModelName} · ${cfg.specialty} · 1 token/msg (${formatTokens(tokens).toLowerCase()} left)`;
  } else {
    el.textContent = `${activeModelName} · ${cfg.specialty}`;
  }
}

function populateModelSelect() {
  if (!modelSelect) return;
  const entries = getModeModels(currentMode).filter(([, cfg]) => !cfg.devOnly || devMode);
  const unlimited = hasUnlimitedUltra();
  const ultraOk = canUseUltra();
  const voiceRem = getVoiceSessionEnd() - Date.now();
  modelSelect.innerHTML = "";

  const groups = [
    { label: "Standard", list: entries.filter(([, cfg]) => !cfg.ultra && !cfg.devOnly) },
    { label: "Ultra", list: entries.filter(([, cfg]) => cfg.ultra && !cfg.voice && !cfg.devOnly) },
    { label: "Dev Only", list: entries.filter(([, cfg]) => cfg.devOnly && !cfg.voice) },
    { label: "AI Voice · Dev", list: entries.filter(([, cfg]) => cfg.voice) },
  ];

  for (const g of groups) {
    if (!g.list.length) continue;
    const og = document.createElement("optgroup");
    og.label = g.label;
    for (const [name, cfg] of g.list) {
      const opt = document.createElement("option");
      opt.value = name;
      if (cfg.devOnly && !devMode) {
        opt.textContent = `${name} (Dev required)`;
      } else if (cfg.voice) {
        const badge = unlimited ? "∞ Dev" : voiceRem > 0 ? `${formatVoiceTime(voiceRem)} left` : tokens > 0 ? "1 tok / 5m" : "Locked";
        opt.textContent = `${name} (${badge})`;
      } else if (cfg.devOnly) {
        const badge = unlimited ? "Dev" : tokens > 0 ? "Dev · 1 tok" : "Locked";
        opt.textContent = `${name} (${badge})`;
      } else if (cfg.ultra) {
        const badge = unlimited ? "Ultra" : tokens > 0 ? "1 token" : "Locked";
        opt.textContent = `${name} (${badge})`;
      } else {
        opt.textContent = `${name} · ${cfg.specialty}`;
      }
      og.appendChild(opt);
    }
    modelSelect.appendChild(og);
  }

  const currentCfg = MODELS[activeModelName];
  if (
    !currentCfg ||
    currentCfg.mode !== currentMode ||
    (currentCfg.devOnly && !devMode) ||
    (currentCfg.ultra && !ultraOk && !(currentCfg.voice && voiceRem > 0))
  ) {
    activeModelName = MODE_UI[currentMode].defaultModel;
  }
  modelSelect.value = activeModelName;
  try {
    localStorage.setItem(MODEL_KEY, activeModelName);
  } catch {}
  updateSpecialtyBadge();
  syncUltraBar();
  updateDevHud();
  updateVoiceTimerUI();
}

function syncAccessUI() {
  if (devPillEl) devPillEl.hidden = !devMode;
  if (onlinePillEl) onlinePillEl.hidden = !devMode;
  if (devPanelEl) devPanelEl.hidden = !devMode;
  if (devUltraToggle) devUltraToggle.checked = devUltra;
  if (devCarlToggle) devCarlToggle.checked = hasCarlAccess();
  if (devToggleCarlBtn) devToggleCarlBtn.textContent = hasCarlAccess() ? "Hide CarlGPT" : "Show CarlGPT";
  if (devHudToggle) devHudToggle.checked = devHudEnabled;
  if (sidebarVoiceBtn) sidebarVoiceBtn.hidden = !devMode;
  if (voiceCallBtn) voiceCallBtn.hidden = !devMode;
  if (ultraVoiceBtn) ultraVoiceBtn.hidden = !devMode;
  if (modeSwitchEl) modeSwitchEl.hidden = !hasCarlAccess();
  if (!hasCarlAccess() && currentMode === "carl") {
    currentMode = "jace";
  }
  renderUserCard();
  syncTokenUI();
  updateDevHud();
}

const WELCOME_PROMPT_CATS = {
  jace: {
    all: [
      "Explain quantum computing simply",
      "Write a Python script to rename files",
      "Help me solve 3x + 7 = 22 step by step",
      "Draw a neon cyberpunk dragon",
    ],
    code: [
      "Build a responsive navbar in HTML and CSS",
      "Write a Python script to rename files",
      "Explain async/await vs Promises in JavaScript",
      "Debug why my fetch() returns a CORS error",
    ],
    study: [
      "Help me solve 3x + 7 = 22 step by step",
      "Make 5 flashcards about photosynthesis",
      "Explain the causes of World War I simply",
      "Quiz me on basic chemistry formulas",
    ],
    creative: [
      "Draw a neon cyberpunk dragon",
      "Draw a cozy rain-soaked Tokyo cafe at night",
      "Write a short cozy sci-fi story opening",
      "Give me 5 unique aesthetic username ideas",
    ],
  },
  carl: {
    all: [
      "Break down how crypto works",
      "Write a Python script to rename files",
      "Give me 5 practical side hustle ideas",
      "Draw a lowrider in neon rain",
    ],
    code: [
      "Write a Python script to rename files",
      "Build a fast Discord bot starter in Node.js",
      "Explain SQL vs NoSQL like a real one",
      "Optimize a slow JavaScript loop",
    ],
    study: [
      "Break down how compound interest works",
      "Explain supply and demand with real examples",
      "Help me outline a 5-paragraph essay fast",
      "Summarize the basics of personal finance",
    ],
    creative: [
      "Draw a lowrider in neon rain",
      "Write an 8-bar hip-hop verse about grinding",
      "Draw a futuristic penthouse overlooking the city",
      "Pitch a streetwear brand concept & logo idea",
    ],
  },
};
let activeWelcomeCat = "all";

function renderWelcomeSuggestions() {
  const sug = $("#suggestions");
  if (!sug) return;
  const set = WELCOME_PROMPT_CATS[currentMode] || WELCOME_PROMPT_CATS.jace;
  const list = set[activeWelcomeCat] || set.all;
  sug.innerHTML = list.map((s) => `<button>${escapeHTML(s)}</button>`).join("");
  document.querySelectorAll("#welcomeCats .cat-pill").forEach((b) => {
    b.classList.toggle("active", b.dataset.cat === activeWelcomeCat);
    b.onclick = () => {
      activeWelcomeCat = b.dataset.cat || "all";
      renderWelcomeSuggestions();
    };
  });
  bindWelcome();
}

function updateWelcomeForMode() {
  const welcomeEl = $("#welcome");
  if (!welcomeEl) return;
  const ui = MODE_UI[currentMode];
  const logoEl = $("#welcomeLogo");
  if (logoEl) {
    logoEl.src = ui.logo;
    logoEl.alt = `${ui.brand} logo`;
  }
  const wTitle = $("#welcomeTitle");
  const wSub = $("#welcomeSub");
  if (wTitle) wTitle.innerHTML = ui.welcomeHTML;
  if (wSub) wSub.textContent = ui.welcomeSub;
  const cats = $("#welcomeCats");
  if (cats) cats.hidden = !settings.showSuggestions;
  renderWelcomeSuggestions();
  updateSpecialtyBadge();
}

function setMode(mode) {
  if (mode === "carl" && !hasCarlAccess()) mode = "jace";
  currentMode = mode === "carl" ? "carl" : "jace";
  const ui = MODE_UI[currentMode];
  try {
    localStorage.setItem(MODE_KEY, currentMode);
  } catch {}
  document.body.classList.toggle("carl-mode", currentMode === "carl");
  modeBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.mode === currentMode));
  if (brandNameEl) brandNameEl.textContent = ui.brand;
  if (brandLogoEl) brandLogoEl.src = ui.logo;
  if (faviconEl) faviconEl.href = ui.favicon;
  if (!current()) titleEl.textContent = ui.brand;
  document.title = ui.brand;
  input.placeholder = ui.placeholder;
  if (disclaimerEl) disclaimerEl.textContent = ui.disclaimer;
  populateModelSelect();
  updateWelcomeForMode();
}

// ---------- Markdown ----------
function escapeHTML(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function inline(s) {
  return s
    .replace(/!\[([^\]]*)\]\((https?:\/\/[^)]+)\)/g, (_, alt, url) => {
      const cleanUrl = url.trim().replace(/\s+/g, "%20");
      return `<figure class="chat-pic"><img src="${cleanUrl}" alt="${alt}" loading="lazy" /><a class="pic-dl" href="${cleanUrl}" target="_blank" rel="noopener">Open full picture ↗</a></figure>`;
    })
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
}
function renderMarkdown(src) {
  const blocks = [];
  src = src.replace(/```(\w*)\n?([\s\S]*?)(```|$)/g, (_, lang, code) => {
    blocks.push(
      `<div class="code-block"><div class="code-head"><span>${escapeHTML(lang || "code")}</span>` +
        `<button class="copy">Copy</button></div><pre><code>${escapeHTML(code.replace(/\n$/, ""))}</code></pre></div>`
    );
    return `\u0000${blocks.length - 1}\u0000`;
  });

  const lines = escapeHTML(src).split("\n");
  let html = "", list = null, para = [];
  const flushPara = () => { if (para.length) { html += `<p>${inline(para.join("<br>"))}</p>`; para = []; } };
  const closeList = () => { if (list) { html += `</${list}>`; list = null; } };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    let m;
    if ((m = line.match(/^\u0000(\d+)\u0000$/))) { flushPara(); closeList(); html += blocks[+m[1]]; }
    else if ((m = line.match(/^(#{1,3})\s+(.*)/))) { flushPara(); closeList(); html += `<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`; }
    else if ((m = line.match(/^\s*[-*+]\s+(.*)/))) { flushPara(); if (list !== "ul") { closeList(); html += "<ul>"; list = "ul"; } html += `<li>${inline(m[1])}</li>`; }
    else if ((m = line.match(/^\s*\d+[.)]\s+(.*)/))) { flushPara(); if (list !== "ol") { closeList(); html += "<ol>"; list = "ol"; } html += `<li>${inline(m[1])}</li>`; }
    else if ((m = line.match(/^&gt;\s?(.*)/))) { flushPara(); closeList(); html += `<blockquote>${inline(m[1])}</blockquote>`; }
    else if (/^\|.*\|$/.test(line.trim()) && /^\|?[\s:|-]+\|?$/.test((lines[i + 1] || "").trim())) {
      flushPara(); closeList();
      const cells = (r) => r.trim().replace(/^\||\|$/g, "").split("|").map((c) => inline(c.trim()));
      html += "<table><tr>" + cells(line).map((c) => `<th>${c}</th>`).join("") + "</tr>";
      i += 2;
      while (i < lines.length && /^\|.*\|$/.test(lines[i].trim())) { html += "<tr>" + cells(lines[i]).map((c) => `<td>${c}</td>`).join("") + "</tr>"; i++; }
      i--; html += "</table>";
    }
    else if (line.trim() === "") { flushPara(); closeList(); }
    else { closeList(); para.push(line); }
  }
  flushPara(); closeList();
  return html.replace(/\u0000(\d+)\u0000/g, (_, n) => blocks[+n]);
}

function updateBodyMarkdown(body, md) {
  const tmp = document.createElement("div");
  tmp.innerHTML = renderMarkdown(md);
  const existingImgs = new Map();
  body.querySelectorAll("img").forEach((img) => {
    const src = img.getAttribute("src");
    if (src) existingImgs.set(src, img);
  });
  tmp.querySelectorAll("img").forEach((img) => {
    const src = img.getAttribute("src");
    const prev = src && existingImgs.get(src);
    if (prev) img.replaceWith(prev);
  });
  body.replaceChildren(...tmp.childNodes);
}

// ---------- Pictures ----------
function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 1024;
        let { width, height } = img;
        if (width > max || height > max) {
          if (width > height) {
            height = Math.round((height * max) / width);
            width = max;
          } else {
            width = Math.round((width * max) / height);
            height = max;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
        resolve({ mimeType: "image/jpeg", data: dataUrl.split(",")[1] });
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function renderPendingImages() {
  if (!imgPreview) return;
  imgPreview.innerHTML = "";
  imgPreview.hidden = pendingImages.length === 0;
  pendingImages.forEach((img, idx) => {
    const wrap = document.createElement("div");
    wrap.className = "preview-thumb";
    wrap.innerHTML =
      `<img src="data:${img.mimeType};base64,${img.data}" alt="Preview">` +
      `<button type="button" class="remove-pic" aria-label="Remove picture">✕</button>`;
    wrap.querySelector(".remove-pic").onclick = () => {
      pendingImages.splice(idx, 1);
      renderPendingImages();
      updateSend();
    };
    imgPreview.appendChild(wrap);
  });
}

async function addFiles(fileList) {
  const files = Array.from(fileList || []).filter((f) => f.type.startsWith("image/"));
  for (const file of files) {
    if (pendingImages.length >= 4) break;
    try {
      const img = await compressImage(file);
      pendingImages.push(img);
    } catch {}
  }
  renderPendingImages();
  updateSend();
}

// ---------- UI ----------
function renderHistory() {
  historyEl.innerHTML = "";
  const q = (chatSearchEl?.value || "").trim().toLowerCase();
  const list = q
    ? chats.filter(
        (c) =>
          (c.title || "").toLowerCase().includes(q) ||
          (c.messages || []).some((m) => (m.text || "").toLowerCase().includes(q))
      )
    : chats;

  if (!list.length) return;

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const todayMs = startOfToday.getTime();

  const pinned = list.filter((c) => c.pinned);
  const today = list.filter((c) => !c.pinned && (c.updatedAt || parseInt(c.id, 36) || 0) >= todayMs);
  const earlier = list.filter((c) => !c.pinned && (c.updatedAt || parseInt(c.id, 36) || 0) < todayMs);

  const sections = [
    { label: "Pinned", items: pinned },
    { label: "Today", items: today },
    { label: "Earlier", items: earlier },
  ];

  for (const sec of sections) {
    if (!sec.items.length) continue;
    const head = document.createElement("div");
    head.className = "hist-group-label";
    head.textContent = sec.label;
    historyEl.appendChild(head);

    for (const c of sec.items) {
      const item = document.createElement("div");
      item.className = "hist-item" + (c.id === currentId ? " active" : "");
      item.innerHTML =
        (c.pinned ? '<span class="hist-pin-dot" title="Pinned">•</span>' : "") +
        `<span class="hist-title"></span>` +
        `<div class="hist-actions">` +
          `<button type="button" class="hist-act pin${c.pinned ? " pinned" : ""}" title="${c.pinned ? "Unpin" : "Pin"}">★</button>` +
          `<button type="button" class="hist-act ren" title="Rename">✎</button>` +
          `<button type="button" class="hist-act del" title="Delete">✕</button>` +
        `</div>`;
      item.querySelector(".hist-title").textContent = c.title || "Untitled chat";
      item.onclick = () => openChat(c.id);
      item.querySelector(".pin").onclick = (e) => {
        e.stopPropagation();
        c.pinned = !c.pinned;
        save();
        renderHistory();
        showToast(c.pinned ? "Chat pinned" : "Chat unpinned");
      };
      item.querySelector(".ren").onclick = (e) => {
        e.stopPropagation();
        const next = prompt("Rename chat:", c.title || "");
        if (next && next.trim()) {
          c.title = next.trim().slice(0, 60);
          if (c.id === currentId && titleEl) titleEl.textContent = c.title;
          save();
          renderHistory();
        }
      };
      item.querySelector(".del").onclick = (e) => {
        e.stopPropagation();
        chats = chats.filter((x) => x.id !== c.id);
        save();
        if (c.id === currentId) newChat();
        else renderHistory();
      };
      historyEl.appendChild(item);
    }
  }
}

function addSystemNotice(message) {
  $("#welcome")?.remove();
  const el = document.createElement("div");
  el.className = "msg system";
  el.textContent = message;
  messagesEl.appendChild(el);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function attachMessageActions(msgEl, rawText, isLatest = false, isUltra = false) {
  const content = msgEl.querySelector(".content");
  if (!content) return;
  content.querySelector(".msg-actions")?.remove();
  if (!rawText) return;
  const bar = document.createElement("div");
  bar.className = "msg-actions";
  bar.innerHTML =
    `<button type="button" class="msg-action act-copy">Copy</button>` +
    `<button type="button" class="msg-action act-speak">Read</button>` +
    (isUltra ? `<button type="button" class="msg-action act-md">Export .md</button>` : "") +
    (isLatest ? `<button type="button" class="msg-action act-regen">Retry</button>` : "");
  bar.querySelector(".act-copy").onclick = (e) => {
    navigator.clipboard.writeText(rawText).catch(() => {});
    e.target.textContent = "Copied!";
    setTimeout(() => (e.target.textContent = "Copy"), 1400);
  };
  bar.querySelector(".act-speak").onclick = (e) => speakText(rawText, e.target);
  const mdBtn = bar.querySelector(".act-md");
  if (mdBtn) {
    mdBtn.onclick = () => {
      const blob = new Blob([rawText], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "ultra-reply.md";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("Exported Markdown");
    };
  }
  const regen = bar.querySelector(".act-regen");
  if (regen) regen.onclick = () => regenerateLast();
  content.appendChild(bar);
}

function refreshRegenButtons() {
  messagesEl.querySelectorAll(".act-regen").forEach((b) => b.remove());
  const assistantEls = messagesEl.querySelectorAll(".msg.assistant");
  const lastEl = assistantEls[assistantEls.length - 1];
  const chat = current();
  const lastMsg = chat?.messages?.[chat.messages.length - 1];
  if (lastEl && lastMsg && lastMsg.role === "assistant" && lastMsg.text) {
    const isUltra = Boolean(MODELS[lastMsg.model]?.ultra);
    attachMessageActions(lastEl, lastMsg.text, true, isUltra);
  }
}

function addMessage(role, text, images = [], modelName, isLatest = false) {
  $("#welcome")?.remove();
  const el = document.createElement("div");
  el.className = `msg ${role}`;
  const activeModel = modelName || activeModelName || MODE_UI[currentMode].defaultModel;
  const isCarl = activeModel.startsWith("CarlGPT");
  const isUltra = Boolean(MODELS[activeModel]?.ultra);
  const u = activeUser();
  const userLabel = u && u.name ? u.name : "You";
  const avatarHTML =
    role === "user"
      ? escapeHTML(userLabel.slice(0, 1).toUpperCase())
      : isCarl
        ? '<img src="carl-logo.png" alt="CarlGPT">'
        : '<img src="logo.png" alt="JaceGPT">';
  const label =
    role === "user"
      ? escapeHTML(userLabel)
      : `${isCarl ? "CarlGPT" : "JaceGPT"} <span class="model-badge${isUltra ? " ultra" : ""}">${escapeHTML(activeModel)}</span>`;
  el.innerHTML =
    `<div class="avatar">${avatarHTML}</div>` +
    `<div class="content" style="flex:1;min-width:0"><div class="name">${label}</div><div class="body"></div></div>`;
  if (role === "user" && u) {
    const avEl = el.querySelector(".avatar");
    avEl.classList.add("has-custom");
    renderAvatarInto(avEl, u);
  }
  const body = el.querySelector(".body");
  if (role === "user") {
    if (images && images.length) {
      const pics = document.createElement("div");
      pics.className = "msg-images";
      for (const img of images) {
        const pic = document.createElement("img");
        pic.className = "user-pic";
        pic.src = `data:${img.mimeType};base64,${img.data}`;
        pic.alt = "Uploaded picture";
        pics.appendChild(pic);
      }
      body.appendChild(pics);
    }
    if (text) {
      const txt = document.createElement("div");
      txt.textContent = text;
      body.appendChild(txt);
    }
  } else {
    body.innerHTML = text ? renderMarkdown(text) : '<div class="typing"><span></span><span></span><span></span></div>';
    if (text) attachMessageActions(el, text, isLatest, isUltra);
  }
  messagesEl.appendChild(el);
  messagesEl.scrollTop = messagesEl.scrollHeight;
  return body;
}

function bindWelcome() {
  const sug = $("#suggestions");
  if (sug) sug.hidden = !settings.showSuggestions;
  document.querySelectorAll(".suggestions button").forEach((b) => (b.onclick = () => send(b.textContent)));
}

function newChat() {
  stopSpeaking();
  currentId = null;
  messagesEl.innerHTML = welcomeHTML;
  titleEl.textContent = MODE_UI[currentMode].brand;
  updateWelcomeForMode();
  renderHistory();
  updateDevHud();
  input.focus();
}

function openChat(id) {
  stopSpeaking();
  currentId = id;
  const c = current();
  messagesEl.innerHTML = "";
  titleEl.textContent = c.title;
  c.messages.forEach((m, idx) =>
    addMessage(m.role, m.text, m.images, m.model, idx === c.messages.length - 1 && m.role === "assistant")
  );
  renderHistory();
  updateDevHud();
  if (window.innerWidth <= 760) document.body.classList.add("sidebar-hidden");
}

function regenerateLast() {
  if (busy) return;
  const chat = current();
  if (!chat || chat.messages.length < 2) return;
  const last = chat.messages[chat.messages.length - 1];
  if (last.role !== "assistant") return;
  chat.messages.pop();
  const prevUser = chat.messages.pop();
  if (!prevUser || prevUser.role !== "user") return;
  save();
  // Remove last two DOM messages
  const msgs = messagesEl.querySelectorAll(".msg");
  if (msgs.length >= 2) {
    msgs[msgs.length - 1].remove();
    msgs[msgs.length - 2].remove();
  }
  if (Array.isArray(prevUser.images) && prevUser.images.length) {
    pendingImages = prevUser.images.slice();
  }
  send(prevUser.text || "");
}

// ---------- Hidden Secrets ----------
const HIDDEN_SECRETS_KEY = "jacegbt.secretsFound";
let hiddenSecretsFound = [];
try {
  const parsedSec = JSON.parse(localStorage.getItem(HIDDEN_SECRETS_KEY) || "[]");
  if (Array.isArray(parsedSec)) hiddenSecretsFound = parsedSec;
} catch {}
let secretMatrixRaf = 0;
let secretMatrixTimer = 0;

function claimSecretToken(secretId, amount = 1) {
  if (hiddenSecretsFound.includes(secretId)) return false;
  hiddenSecretsFound.push(secretId);
  try {
    localStorage.setItem(HIDDEN_SECRETS_KEY, JSON.stringify(hiddenSecretsFound));
  } catch {}
  tokens += amount;
  saveTokens();
  return true;
}

function playSecretFanfare(notes = [523.25, 659.25, 783.99, 1046.5]) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + i * 0.085);
      gain.gain.setValueAtTime(0.06, now + i * 0.085);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.085 + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.085);
      osc.stop(now + i * 0.085 + 0.19);
    });
    setTimeout(() => ctx.close().catch(() => {}), 900);
  } catch {}
}

function openSecretMedia({ title, subtitle, embedUrl, imageUrl, directUrl }) {
  if (!secretOverlayEl) return;
  if (secretTitleEl) secretTitleEl.textContent = title || "Secret Unlocked";
  if (secretSubtitleEl) secretSubtitleEl.textContent = subtitle || "";
  const wrap = secretFrameEl ? secretFrameEl.parentElement : null;
  if (imageUrl) {
    if (wrap) wrap.classList.add("is-image");
    if (secretFrameEl) {
      secretFrameEl.src = "about:blank";
      secretFrameEl.hidden = true;
    }
    if (secretImageEl) {
      secretImageEl.src = imageUrl;
      secretImageEl.alt = title || "Secret";
      secretImageEl.hidden = false;
    }
  } else {
    if (wrap) wrap.classList.remove("is-image");
    if (secretImageEl) {
      secretImageEl.removeAttribute("src");
      secretImageEl.hidden = true;
    }
    if (secretFrameEl) {
      secretFrameEl.hidden = false;
      secretFrameEl.src = embedUrl;
    }
  }
  if (secretDirectLinkEl) secretDirectLinkEl.href = directUrl || imageUrl || embedUrl || "#";
  secretOverlayEl.hidden = false;
}

function closeSecretMedia() {
  if (secretFrameEl) secretFrameEl.src = "about:blank";
  if (secretImageEl) {
    secretImageEl.removeAttribute("src");
    secretImageEl.hidden = true;
  }
  if (secretOverlayEl) secretOverlayEl.hidden = true;
}

function stopMatrixEffect() {
  if (secretMatrixRaf) {
    cancelAnimationFrame(secretMatrixRaf);
    secretMatrixRaf = 0;
  }
  if (secretMatrixTimer) {
    clearTimeout(secretMatrixTimer);
    secretMatrixTimer = 0;
  }
  if (secretCanvasEl) secretCanvasEl.hidden = true;
}

function runMatrixEffect() {
  if (!secretCanvasEl || settings.reduceMotion) return;
  stopMatrixEffect();
  secretCanvasEl.hidden = false;
  const ctx = secretCanvasEl.getContext("2d");
  if (!ctx) return;
  const w = (secretCanvasEl.width = window.innerWidth);
  const h = (secretCanvasEl.height = window.innerHeight);
  const size = 16;
  const cols = Math.floor(w / size);
  const drops = Array(cols).fill(1);
  const chars = "01JACEGPTCARLULTRA$#%&";
  let last = 0;

  const draw = (ts) => {
    if (ts - last > 42) {
      last = ts;
      ctx.fillStyle = "rgba(10, 10, 10, 0.14)";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#62d48b";
      ctx.font = `${size}px monospace`;
      for (let i = 0; i < drops.length; i++) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(ch, i * size, drops[i] * size);
        if (drops[i] * size > h && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    }
    secretMatrixRaf = requestAnimationFrame(draw);
  };
  secretMatrixRaf = requestAnimationFrame(draw);
  secretMatrixTimer = setTimeout(stopMatrixEffect, 5500);
}

function runBarrelRoll() {
  if (settings.reduceMotion) return;
  document.body.classList.remove("secret-roll");
  void document.body.offsetWidth;
  document.body.classList.add("secret-roll");
  setTimeout(() => document.body.classList.remove("secret-roll"), 950);
}

function triggerKonamiSecret() {
  const claimed = claimSecretToken("KONAMI", 1);
  playSecretFanfare();
  showToast(claimed ? "Secret found: +1 token" : "Konami secret replayed");
  if (claimed) addSystemNotice("Hidden secret unlocked: +1 Ultra token added.");
}

function handleHiddenSecret(rawText) {
  const code = (rawText || "").trim().toUpperCase();
  const normalizedPhrase = code.replace(/[^A-Z0-9\s]/g, "").replace(/\s+/g, " ").trim();
  if (normalizedPhrase === "JACEGPT GIVE ME STRAIGHT TEETH" || normalizedPhrase === "JACEGBT GIVE ME STRAIGHT TEETH") {
    const claimed = claimSecretToken("STRAIGHT_TEETH", 1);
    playSecretFanfare();
    openSecretMedia({
      title: "JaceGPT give me straight teeth",
      subtitle: claimed
        ? "+1 Ultra token added to your balance."
        : "Secret image unlocked.",
      imageUrl: "secret-teeth.jpg",
      directUrl: "secret-teeth.jpg",
    });
    showToast(claimed ? "Secret unlocked: +1 token" : "Secret unlocked");
    return {
      ok: true,
      claimed,
      message: claimed
        ? `Secret unlocked: +1 token added (balance: ${formatTokens(tokens).toLowerCase()}).`
        : "Secret unlocked.",
    };
  }
  if (code === "KEYS") {
    const claimed = claimSecretToken("KEYS", 1);
    openSecretMedia({
      title: "KEYS",
      subtitle: claimed
        ? "+1 Ultra token added to your balance."
        : "Secret video replayed (token already claimed).",
      embedUrl: "https://jumpshare.com/embed/ENMaHR4vGIV7600JJZEd?autoplay=1",
      directUrl: "https://jumpshare.com/s/ENMaHR4vGIV7600JJZEd",
    });
    showToast(claimed ? "Secret KEYS: +1 token" : "Playing KEYS");
    return {
      ok: true,
      claimed,
      message: claimed
        ? `Secret KEYS unlocked: +1 token added (balance: ${formatTokens(tokens).toLowerCase()}).`
        : "Playing secret KEYS.",
    };
  }
  if (code === "2011") {
    const claimed = claimSecretToken("2011", 1);
    openSecretMedia({
      title: "2011",
      subtitle: claimed
        ? "+1 Ultra token added to your balance."
        : "Secret video replayed (token already claimed).",
      embedUrl: "https://jumpshare.com/embed/o3tN34tNB832qr8qEF15?autoplay=1",
      directUrl: "https://jumpshare.com/share/o3tN34tNB832qr8qEF15",
    });
    showToast(claimed ? "Secret 2011: +1 token" : "Playing 2011");
    return {
      ok: true,
      claimed,
      message: claimed
        ? `Secret 2011 unlocked: +1 token added (balance: ${formatTokens(tokens).toLowerCase()}).`
        : "Playing secret 2011.",
    };
  }
  if (code === "MATRIX") {
    const claimed = claimSecretToken("MATRIX", 1);
    playSecretFanfare([329.63, 440, 523.25]);
    runMatrixEffect();
    showToast(claimed ? "Entered the Matrix · +1 token" : "Entered the Matrix");
    return {
      ok: true,
      claimed,
      message: claimed ? "Secret unlocked: +1 token added." : "Matrix replay triggered.",
    };
  }
  if (code === "BARRELROLL" || code === "DO A BARREL ROLL") {
    playSecretFanfare([587.33, 783.99]);
    runBarrelRoll();
    showToast("Nice flip");
    return { ok: true, claimed: false, message: "Barrel roll." };
  }
  if (code === "KONAMI") {
    triggerKonamiSecret();
    return { ok: true, claimed: false, message: "Konami secret triggered." };
  }
  if (code === "NIGHTFALL") {
    const claimed = claimSecretToken("NIGHTFALL", 1);
    playSecretFanfare([293.66, 369.99, 440, 587.33]);
    showToast(claimed ? "Nightfall secret · +1 token" : "Nightfall secret");
    return {
      ok: true,
      claimed,
      message: claimed ? "Secret unlocked: +1 token added." : "Nightfall secret already claimed.",
    };
  }
  return null;
}

function handleSecretCode(rawText) {
  const code = rawText.trim().toUpperCase();
  if (code === DEV_CODE) {
    devMode = true;
    devUltra = true;
    try {
      localStorage.setItem(DEV_KEY, "1");
      localStorage.setItem(DEV_ULTRA_KEY, "1");
    } catch {}
    ensureUsers();
    syncUserToState();
    showCarlGPT(false);
    populateModelSelect();
    renderHistory();
    input.value = "";
    autosize();
    addSystemNotice("Dev Mode unlocked. CarlGPT, Users & Profiles, Dev Console (Ctrl+Shift+D), and unlimited Ultra models are enabled. Click ✕ on the switcher anytime to hide CarlGPT.");
    showToast("Dev Mode unlocked");
    devLog("DEV", "Dev Mode unlocked");
    return true;
  }
  if (code === CARL_CODE) {
    showCarlGPT(true);
    input.value = "";
    autosize();
    addSystemNotice("CarlGPT unlocked. Click ✕ on the switcher anytime to hide it.");
    showToast("CarlGPT unlocked");
    devLog("CODE", "CarlGPT unlocked via code");
    return true;
  }
  const hiddenRes = handleHiddenSecret(code);
  if (hiddenRes) {
    input.value = "";
    autosize();
    return true;
  }
  const tokenRes = redeemTokenCode(code);
  if (tokenRes) {
    input.value = "";
    autosize();
    addSystemNotice(tokenRes.message);
    showToast(tokenRes.ok ? "Token added" : "Already redeemed");
    return true;
  }
  return false;
}

async function send(text, opts = {}) {
  text = (text || "").trim();
  if ((!text && pendingImages.length === 0) || busy) return { ok: false };
  if (needsProfile()) {
    openAuthModal("signup");
    showToast("Create a profile or log in to chat");
    return { ok: false };
  }

  // Check Dev slash commands and secret unlock / token codes before calling AI
  if (!opts.fromVoice && pendingImages.length === 0 && handleDevSlashCommand(text)) return { ok: false };
  if (!opts.fromVoice && pendingImages.length === 0 && handleSecretCode(text)) return { ok: false };

  const chosenModel = activeModelName || MODE_UI[currentMode].defaultModel;
  const modelCfg = MODELS[chosenModel] || MODELS["JaceGPT.FEM 1.0"];
  if (modelCfg.mode === "carl" && !hasCarlAccess()) {
    addSystemNotice("CarlGPT is Dev Only. Enter an unlock code in chat to access CarlGPT.");
    return { ok: false };
  }

  const curUser = activeUser();
  let spentToken = false;
  let voiceSessionCharge = opts.voiceSessionStarted || null;

  if (modelCfg.devOnly && !devMode) {
    showToast(`${chosenModel} requires Dev Mode`);
    return { ok: false };
  }
  if (modelCfg.voice) {
    if (!hasActiveVoiceSession()) {
      const sess = startOrExtendVoiceSession(false);
      if (!sess.ok) return { ok: false };
      voiceSessionCharge = sess;
    }
  } else {
    if (modelCfg.ultra && !canUseUltra()) {
      openUltraModal(chosenModel);
      return { ok: false };
    }
    spentToken = Boolean(modelCfg.ultra && !hasUnlimitedUltra());
    if (spentToken) {
      tokens = Math.max(0, tokens - 1);
      if (curUser) curUser.tokensSpent = (curUser.tokensSpent || 0) + 1;
      saveTokens();
    }
  }
  if (curUser) {
    curUser.messagesSent = (curUser.messagesSent || 0) + 1;
    saveUsers();
  }

  busy = true;
  activeAbort = new AbortController();
  playSound("send");
  const images = pendingImages.slice();
  pendingImages = [];
  renderPendingImages();
  updateSend();

  if (!current()) {
    const c = { id: Date.now().toString(36), title: (text || "Picture chat").slice(0, 40), messages: [] };
    chats.unshift(c);
    currentId = c.id;
    titleEl.textContent = c.title;
  }
  const chat = current();
  chat.messages.push({ role: "user", text, ...(images.length ? { images } : {}) });
  save();
  renderHistory();
  addMessage("user", text, images);
  input.value = "";
  autosize();

  const body = addMessage("assistant", "", [], chosenModel);
  const assistantEl = body.closest(".msg");
  let reply = "";
  const reqStart = performance.now();
  const targetApiModel = (devMode && devConfig.apiOverride) || modelCfg.apiModel;
  let actualApiModel = targetApiModel;
  devTelemetry.requests += 1;
  try {
    const profileContextParts = [];
    if (curUser && curUser.shareBio !== false) {
      if (curUser.name && curUser.name !== "Dev User") profileContextParts.push(`The user's name is ${curUser.name}.`);
      if (curUser.bio && curUser.bio.trim()) profileContextParts.push(`User profile bio: ${curUser.bio.trim().slice(0, 240)}`);
    }
    const mergedCustom = [profileContextParts.join(" "), (settings.customInstructions || "").trim()]
      .filter(Boolean)
      .join(" ");
    const aiSettings = {
      femboyMode: settings.femboyMode !== false,
      customInstructions: mergedCustom,
      replyLength: settings.replyLength || "balanced",
      temperature: Number(settings.temperature ?? 1.0),
      deepThink: Boolean(modelCfg.ultra && settings.ultraDeepThink),
      hdImages: Boolean(modelCfg.ultra && settings.ultraHdImages),
      imageStyle: settings.ultraImageStyle || "auto",
      devPromptOverride:
        devMode && devConfig.promptOverrideOn && devConfig.promptOverride.trim()
          ? devConfig.promptOverride.trim().slice(0, 4000)
          : "",
      devApiModelOverride: devMode && devConfig.apiOverride ? devConfig.apiOverride : "",
    };
    if (window.JACEGBT_API === "DIRECT_GEMINI") {
      const historyLimit = modelCfg.ultra ? 80 : 40;
      const contents = chat.messages.slice(-historyLimit).map((m) => {
        const parts = [];
        if (Array.isArray(m.images)) {
          for (const img of m.images) {
            parts.push({ inlineData: { mimeType: img.mimeType, data: img.data } });
          }
        }
        parts.push({ text: String(m.text || (parts.length ? "Describe this picture." : "")) });
        return {
          role: m.role === "assistant" ? "model" : "user",
          parts,
        };
      });
      const systemInstruction = {
        parts: [{ text: getEffectiveSystemPrompt(modelCfg) }],
      };
      const generationConfig = { temperature: aiSettings.temperature };
      const callGemini = (mName) =>
        fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${mName}:streamGenerateContent?alt=sse`,
          {
            method: "POST",
            signal: activeAbort.signal,
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": window.getJaceKey(),
            },
            body: JSON.stringify({ systemInstruction, contents, generationConfig }),
          }
        );
      let res = await callGemini(targetApiModel);
      if (!res.ok && (res.status === 429 || res.status === 503) && targetApiModel !== "gemini-3.5-flash-lite") {
        devLog("FALLBACK", `${targetApiModel} HTTP ${res.status}`, "Falling back to gemini-3.5-flash-lite", true);
        actualApiModel = "gemini-3.5-flash-lite";
        res = await callGemini("gemini-3.5-flash-lite");
      }
      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error?.message || `Error ${res.status}`);
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let idx;
        while ((idx = buffer.indexOf("\n")) !== -1) {
          const line = buffer.slice(0, idx).trim();
          buffer = buffer.slice(idx + 1);
          if (!line.startsWith("data:")) continue;
          try {
            const json = JSON.parse(line.slice(5));
            const parts = json.candidates?.[0]?.content?.parts || [];
            const chunkText = parts.filter((p) => !p.thought).map((p) => p.text || "").join("");
            if (chunkText) {
              reply += chunkText;
              updateBodyMarkdown(body, reply);
              messagesEl.scrollTop = messagesEl.scrollHeight;
            }
          } catch {}
        }
      }
    } else {
      const res = await fetch((window.JACEGBT_API || "") + "/api/chat", {
        method: "POST",
        signal: activeAbort.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: chat.messages, model: chosenModel, settings: aiSettings }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || `Error ${res.status}`);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        updateBodyMarkdown(body, reply);
        messagesEl.scrollTop = messagesEl.scrollHeight;
      }
    }
    if (!reply) throw new Error("No response received. Try again.");
    const elapsedMs = Math.round(performance.now() - reqStart);
    devTelemetry.lastLatencyMs = elapsedMs;
    devTelemetry.lastApiModel = actualApiModel;
    devTelemetry.lastStatus = "OK";
    devLog("API", `${chosenModel} · ${elapsedMs}ms`, `api=${actualApiModel} · ${reply.length} chars`);
    chat.messages.push({ role: "assistant", text: reply, model: chosenModel });
    save();
    refreshRegenButtons();
    playSound("done");
    if (!opts.fromVoice) {
      if (modelCfg.voice) {
        voiceSpeak(reply);
      } else if (settings.autoRead) {
        const speakBtn = assistantEl?.querySelector(".act-speak");
        speakText(reply, speakBtn);
      }
    }
    return { ok: true, reply };
  } catch (e) {
    const elapsedMs = Math.round(performance.now() - reqStart);
    devTelemetry.lastLatencyMs = elapsedMs;
    const refundCharge = () => {
      if (spentToken) {
        tokens += 1;
        if (curUser) curUser.tokensSpent = Math.max(0, (curUser.tokensSpent || 0) - 1);
        saveTokens();
      } else if (voiceSessionCharge && voiceSessionCharge.charged) {
        tokens += 1;
        setVoiceSessionEnd(voiceSessionCharge.prevEnd || 0);
        if (curUser) curUser.tokensSpent = Math.max(0, (curUser.tokensSpent || 0) - 1);
        saveTokens();
      }
    };
    if (e && e.name === "AbortError") {
      devTelemetry.lastStatus = "ABORT";
      devLog("ABORT", `${chosenModel} stopped · ${elapsedMs}ms`, `${reply.length} chars partial`);
      if (reply) {
        chat.messages.push({ role: "assistant", text: reply, model: chosenModel });
        save();
        refreshRegenButtons();
        return { ok: true, reply };
      } else {
        refundCharge();
        if (curUser) {
          curUser.messagesSent = Math.max(0, (curUser.messagesSent || 0) - 1);
          saveUsers();
        }
        body.innerHTML = '<p class="error">Stopped generating.</p>';
        chat.messages.pop();
        save();
        return { ok: false };
      }
    } else {
      devTelemetry.lastStatus = "ERR";
      devLog("ERROR", `${chosenModel} failed · ${elapsedMs}ms`, e?.message || "Unknown error", true);
      refundCharge();
      if (curUser) {
        curUser.messagesSent = Math.max(0, (curUser.messagesSent || 0) - 1);
        saveUsers();
      }
      body.innerHTML = `<p class="error">${escapeHTML(e.message)}</p>`;
      chat.messages.pop(); // let the user retry
      save();
      return { ok: false };
    }
  } finally {
    busy = false;
    activeAbort = null;
    syncTokenUI();
    populateModelSelect();
    updateDevHud();
    if (devModal && !devModal.hidden) renderDevInspector();
    updateSend();
    if (!opts.fromVoice) input.focus();
  }
}

function autosize() {
  input.style.height = "auto";
  input.style.height = Math.min(input.scrollHeight, 200) + "px";
  updateSend();
}
function updateSend() {
  if (busy) {
    sendBtn.disabled = false;
    sendBtn.classList.add("stopping");
    sendBtn.innerHTML = STOP_ICON;
    sendBtn.title = "Stop generating";
    sendBtn.setAttribute("aria-label", "Stop generating");
  } else {
    sendBtn.classList.remove("stopping");
    sendBtn.innerHTML = SEND_ICON;
    sendBtn.title = "Send";
    sendBtn.setAttribute("aria-label", "Send");
    sendBtn.disabled = !input.value.trim() && pendingImages.length === 0;
  }
}

// ---------- Events ----------
if (modelSelect) {
  modelSelect.addEventListener("change", () => {
    const picked = modelSelect.value;
    const cfg = MODELS[picked];
    if (cfg && cfg.devOnly && !devMode) {
      modelSelect.value = activeModelName;
      showToast(`${picked} requires Dev Mode`);
      return;
    }
    if (cfg && cfg.ultra && !canUseUltra() && !(cfg.voice && hasActiveVoiceSession())) {
      modelSelect.value = activeModelName;
      openUltraModal(picked);
      return;
    }
    activeModelName = picked;
    try {
      localStorage.setItem(MODEL_KEY, activeModelName);
    } catch {}
    updateSpecialtyBadge();
    syncUltraBar();
    updateDevHud();
    if (cfg && cfg.voice) openVoiceModal(false);
  });
}

modeBtns.forEach((btn) => {
  btn.addEventListener("click", () => setMode(btn.dataset.mode));
});

if (chatSearchEl) {
  chatSearchEl.addEventListener("input", renderHistory);
}

if (devUltraToggle) {
  devUltraToggle.addEventListener("change", () => {
    devUltra = devUltraToggle.checked;
    try {
      localStorage.setItem(DEV_ULTRA_KEY, devUltra ? "1" : "0");
    } catch {}
    syncTokenUI();
    populateModelSelect();
  });
}

if (devAddTokenBtn) {
  devAddTokenBtn.addEventListener("click", () => {
    tokens += 1;
    saveTokens();
    showToast(`+1 token (balance: ${tokens})`);
  });
}

if (devResetTokensBtn) {
  devResetTokensBtn.addEventListener("click", () => {
    tokens = 0;
    redeemedCodes = [];
    saveTokens();
    showToast("Tokens and codes reset");
  });
}

if (openSignupBtn) openSignupBtn.addEventListener("click", () => openAuthModal("signup"));
if (openLoginBtn) openLoginBtn.addEventListener("click", () => openAuthModal("login"));
if (topAuthBtn) topAuthBtn.addEventListener("click", () => openAuthModal("signup"));
if (closeAuthModalBtn) closeAuthModalBtn.addEventListener("click", closeAuthModal);
if (authModal) {
  authModal.addEventListener("click", (e) => {
    if (e.target === authModal) closeAuthModal();
  });
}
authTabBtns.forEach((btn) => {
  btn.addEventListener("click", () => setAuthTab(btn.dataset.authTab));
});

if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = (signupNameEl?.value || "").trim();
    const email = (signupEmailEl?.value || "").trim().toLowerCase();
    const pw = signupPasswordEl?.value || "";
    const pw2 = signupPassword2El?.value || "";
    if (!name) return setAuthFeedback("Please enter your name.", true);
    if (!isValidEmail(email)) return setAuthFeedback("Please enter a valid email address.", true);
    if (pw.length < 6) return setAuthFeedback("Password must be at least 6 characters.", true);
    if (pw !== pw2) return setAuthFeedback("Passwords do not match.", true);
    if (users.some((u) => (u.email || "").toLowerCase() === email)) {
      return setAuthFeedback("An account with this email already exists. Try logging in.", true);
    }

    const wasGuest = !isSignedIn();
    if (!wasGuest) syncStateToUser();

    const passwordHash = await hashPassword(pw);
    const baseHandle = "@" + (name.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 16) || "user");
    const newUser = {
      id: "u_" + Date.now().toString(36),
      name,
      handle: baseHandle,
      email,
      passwordHash,
      bio: "",
      avatarColor: AVATAR_PALETTE[users.length % AVATAR_PALETTE.length],
      avatarImg: "",
      shareBio: true,
      plan: "free",
      carlAccess: carlUnlocked,
      tokens: wasGuest ? tokens : 0,
      redeemedCodes: wasGuest ? redeemedCodes.slice() : [],
      chats: wasGuest ? chats.slice() : [],
      messagesSent: wasGuest
        ? chats.reduce((n, c) => n + (c.messages || []).filter((m) => m.role === "user").length, 0)
        : 0,
      tokensSpent: 0,
      createdAt: Date.now(),
    };
    users.push(newUser);
    activeUserId = newUser.id;
    saveUsers();
    syncUserToState();
    signupForm.reset();
    closeAuthModal();
    syncAccessUI();
    renderHistory();
    showToast(`Welcome, ${name}`);
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = (loginEmailEl?.value || "").trim().toLowerCase();
    const pw = loginPasswordEl?.value || "";
    if (!isValidEmail(email)) return setAuthFeedback("Please enter a valid email address.", true);
    const found = users.find((u) => (u.email || "").toLowerCase() === email);
    if (!found) return setAuthFeedback("No account found with that email.", true);
    if (found.passwordHash) {
      const ok = await verifyPassword(pw, found.passwordHash);
      if (!ok) return setAuthFeedback("Incorrect password.", true);
    } else if (pw.length < 1) {
      return setAuthFeedback("Please enter your password.", true);
    }

    if (isSignedIn()) syncStateToUser();
    activeUserId = found.id;
    saveUsers();
    syncUserToState();
    loginForm.reset();
    closeAuthModal();
    syncAccessUI();
    setMode(hasCarlAccess() ? currentMode : "jace");
    newChat();
    showToast(`Signed in as ${found.name}`);
  });
}

if (devUsersBtn) devUsersBtn.addEventListener("click", () => openUserModal("directory"));
if (userCardEl) userCardEl.addEventListener("click", () => openUserModal("profile"));
if (closeUserModalBtn) closeUserModalBtn.addEventListener("click", closeUserModal);
if (userModal) {
  userModal.addEventListener("click", (e) => {
    if (e.target === userModal) closeUserModal();
  });
}
userTabBtns.forEach((btn) => {
  btn.addEventListener("click", () => setUserModalTab(btn.dataset.userTab));
});

if (uploadAvatarBtn && userAvatarInput) {
  uploadAvatarBtn.addEventListener("click", () => userAvatarInput.click());
  userAvatarInput.addEventListener("change", async () => {
    const file = userAvatarInput.files?.[0];
    userAvatarInput.value = "";
    if (!file || !file.type.startsWith("image/")) return;
    try {
      const img = await compressImage(file);
      const u = activeUser();
      if (!u) return;
      u.avatarImg = `data:${img.mimeType};base64,${img.data}`;
      saveUsers();
      renderUserCard();
      renderUserModal();
      showToast("Profile photo updated");
    } catch {}
  });
}
if (clearAvatarBtn) {
  clearAvatarBtn.addEventListener("click", () => {
    const u = activeUser();
    if (!u) return;
    u.avatarImg = "";
    saveUsers();
    renderUserCard();
    renderUserModal();
    showToast("Profile photo removed");
  });
}
if (avatarSwatchesEl) {
  avatarSwatchesEl.addEventListener("click", (e) => {
    const sw = e.target.closest(".swatch");
    const u = activeUser();
    if (!sw || !u) return;
    u.avatarColor = sw.dataset.color || "#4a443e";
    u.avatarImg = "";
    saveUsers();
    renderUserCard();
    renderUserModal();
  });
}
if (userNameInput) {
  userNameInput.addEventListener("input", () => {
    const u = activeUser();
    if (!u) return;
    u.name = userNameInput.value.trim() || "User";
    saveUsers();
    renderUserCard();
    renderAvatarInto(profileAvatarPreviewEl, u);
  });
}
if (userHandleInput) {
  userHandleInput.addEventListener("input", () => {
    const u = activeUser();
    if (!u) return;
    let h = userHandleInput.value.trim().replace(/\s+/g, "");
    if (h && !h.startsWith("@")) h = "@" + h;
    u.handle = h || "@user";
    saveUsers();
    renderUserCard();
  });
}
if (userEmailInput) {
  userEmailInput.addEventListener("change", () => {
    const u = activeUser();
    if (!u) return;
    const next = userEmailInput.value.trim().toLowerCase();
    if (next && !isValidEmail(next)) {
      userEmailInput.value = u.email || "";
      showToast("Invalid email address");
      return;
    }
    if (next && users.some((other) => other.id !== u.id && (other.email || "").toLowerCase() === next)) {
      userEmailInput.value = u.email || "";
      showToast("Email already in use");
      return;
    }
    u.email = next;
    saveUsers();
    renderUserCard();
    if (devMode) renderUserDirectory();
    showToast("Email updated");
  });
}
if (userBioInput) {
  userBioInput.addEventListener("input", () => {
    const u = activeUser();
    if (!u) return;
    u.bio = userBioInput.value;
    saveUsers();
  });
}
if (profilesBtn) profilesBtn.addEventListener("click", () => openUserModal("directory"));
if (guestSignupFromProfileBtn) {
  guestSignupFromProfileBtn.addEventListener("click", () => {
    closeUserModal();
    openAuthModal("signup");
  });
}
if (profileSearchInput) {
  profileSearchInput.addEventListener("input", renderUserDirectory);
}
if (userPublicCheck) {
  userPublicCheck.addEventListener("change", () => {
    const u = activeUser();
    if (!u) return;
    u.isPublic = userPublicCheck.checked;
    saveUsers();
    renderUserDirectory();
    showToast(u.isPublic ? "Profile is now public" : "Profile set to private");
  });
}
if (copyProfileLinkBtn) {
  copyProfileLinkBtn.addEventListener("click", () => {
    const u = activeUser();
    if (!u) return;
    const url = buildPublicProfileUrl(u);
    navigator.clipboard.writeText(url).catch(() => {});
    showToast("Public profile link copied");
  });
}
if (previewPublicBtn) {
  previewPublicBtn.addEventListener("click", () => {
    const u = activeUser();
    if (!u) return;
    openPublicProfileModal(u, false);
  });
}
if (closePublicProfileModalBtn) closePublicProfileModalBtn.addEventListener("click", closePublicProfileModal);
if (publicProfileModal) {
  publicProfileModal.addEventListener("click", (e) => {
    if (e.target === publicProfileModal) closePublicProfileModal();
  });
}
if (pubCopyLinkBtn) {
  pubCopyLinkBtn.addEventListener("click", () => {
    if (!viewingPublicProfile) return;
    const url = buildPublicProfileUrl(viewingPublicProfile);
    navigator.clipboard.writeText(url).catch(() => {});
    showToast("Public profile link copied");
  });
}
if (pubSaveBtn) {
  pubSaveBtn.addEventListener("click", () => {
    if (!viewingPublicProfile) return;
    const key = (viewingPublicProfile.handle || "").toLowerCase();
    if (!savedPublicProfiles.some((p) => (p.handle || "").toLowerCase() === key)) {
      savedPublicProfiles.unshift(toSafePublicProfile(viewingPublicProfile));
      savePublicDirectory();
      renderUserDirectory();
    }
    pubSaveBtn.hidden = true;
    showToast(`Saved ${viewingPublicProfile.name} to directory`);
  });
}

if (userShareBioEl) {
  userShareBioEl.addEventListener("change", () => {
    const u = activeUser();
    if (!u) return;
    u.shareBio = userShareBioEl.checked;
    saveUsers();
  });
}
if (hideCarlBtn) hideCarlBtn.addEventListener("click", hideCarlGPT);
if (devCarlToggle) {
  devCarlToggle.addEventListener("change", () => {
    if (devCarlToggle.checked) {
      showCarlGPT(true);
      showToast("CarlGPT shown");
    } else {
      hideCarlGPT();
    }
  });
}
if (userPlanSelect) {
  userPlanSelect.addEventListener("change", () => {
    const u = activeUser();
    if (!u || !devMode) return;
    u.plan = userPlanSelect.value;
    saveUsers();
    syncAccessUI();
    setMode(hasCarlAccess() ? currentMode : "jace");
    renderUserModal();
    showToast(`Plan set to ${u.plan}`);
  });
}
if (userCarlCheck) {
  userCarlCheck.addEventListener("change", () => {
    const u = activeUser();
    if (!u || !devMode) return;
    if (userCarlCheck.checked) showCarlGPT(false);
    else hideCarlGPT();
  });
}
const setActiveUserTokens = (val) => {
  tokens = Math.max(0, Math.min(9999, parseInt(val, 10) || 0));
  saveTokens();
};
if (userTokMinus) userTokMinus.addEventListener("click", () => setActiveUserTokens(tokens - 1));
if (userTokPlus) userTokPlus.addEventListener("click", () => setActiveUserTokens(tokens + 1));
if (userTokPlus5) userTokPlus5.addEventListener("click", () => setActiveUserTokens(tokens + 5));
if (userTokInput) userTokInput.addEventListener("change", () => setActiveUserTokens(userTokInput.value));

if (switchAccountBtn) {
  switchAccountBtn.addEventListener("click", () => {
    if (devMode) {
      setUserModalTab("directory");
    } else {
      closeUserModal();
      openAuthModal("login");
    }
  });
}
if (signOutBtn) {
  signOutBtn.addEventListener("click", signOut);
}

if (createUserForm) {
  createUserForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (newUserNameEl?.value || "").trim();
    if (!name) return;
    let handle = (newUserHandleEl?.value || "").trim().replace(/\s+/g, "");
    if (!handle) handle = "@" + name.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 16) || "@user";
    if (!handle.startsWith("@")) handle = "@" + handle;
    const email = (newUserEmailEl?.value || "").trim().toLowerCase();
    if (email && !isValidEmail(email)) {
      showToast("Invalid email address");
      return;
    }
    if (email && users.some((u) => (u.email || "").toLowerCase() === email)) {
      showToast("Email already in use");
      return;
    }
    const plan = newUserPlanEl?.value || "free";
    const startTok = Math.max(0, parseInt(newUserTokensEl?.value || "0", 10) || 0);
    const newUser = {
      id: "u_" + Date.now().toString(36),
      name,
      handle,
      email,
      passwordHash: "",
      bio: "",
      avatarColor: AVATAR_PALETTE[users.length % AVATAR_PALETTE.length],
      avatarImg: "",
      shareBio: true,
      plan,
      carlAccess: plan === "dev",
      tokens: startTok,
      redeemedCodes: [],
      chats: [],
      messagesSent: 0,
      tokensSpent: 0,
      createdAt: Date.now(),
    };
    users.push(newUser);
    saveUsers();
    if (newUserNameEl) newUserNameEl.value = "";
    if (newUserHandleEl) newUserHandleEl.value = "";
    if (newUserEmailEl) newUserEmailEl.value = "";
    renderUserModal();
    showToast(`Created ${name}`);
  });
}

if (devHudToggle) {
  devHudToggle.addEventListener("change", () => {
    devHudEnabled = devHudToggle.checked;
    saveDevConfig();
    updateDevHud();
    showToast(devHudEnabled ? "Dev HUD on" : "Dev HUD off");
  });
}
if (devConsoleBtn) devConsoleBtn.addEventListener("click", () => openDevModal("inspector"));
if (devHudConsoleBtn) devHudConsoleBtn.addEventListener("click", () => openDevModal("inspector"));
if (closeDevModalBtn) closeDevModalBtn.addEventListener("click", closeDevModal);
if (devModal) {
  devModal.addEventListener("click", (e) => {
    if (e.target === devModal) closeDevModal();
  });
}
devTabBtns.forEach((btn) => {
  btn.addEventListener("click", () => setDevTab(btn.dataset.devTab));
});

if (devApiOverrideEl) {
  devApiOverrideEl.addEventListener("change", () => {
    devConfig.apiOverride = devApiOverrideEl.value;
    saveDevConfig();
    renderDevInspector();
    updateDevHud();
    devLog("DEV", "API model override", devConfig.apiOverride || "auto");
    showToast(devConfig.apiOverride ? `API: ${devConfig.apiOverride}` : "API model: Auto");
  });
}
if (devCopyPromptBtn) {
  devCopyPromptBtn.addEventListener("click", () => {
    const text = devPromptPreviewEl?.textContent || "";
    navigator.clipboard.writeText(text).catch(() => {});
    showToast("System prompt copied");
  });
}
if (devPromptOverrideCheck) {
  devPromptOverrideCheck.addEventListener("change", () => {
    devConfig.promptOverrideOn = devPromptOverrideCheck.checked;
    saveDevConfig();
    renderDevInspector();
    updateDevHud();
    showToast(devConfig.promptOverrideOn ? "Prompt override active" : "Prompt override off");
  });
}
if (devPromptOverrideInput) {
  devPromptOverrideInput.addEventListener("input", () => {
    devConfig.promptOverride = devPromptOverrideInput.value;
    saveDevConfig();
    if (devPromptPreviewEl) {
      devPromptPreviewEl.textContent = getEffectiveSystemPrompt(MODELS[activeModelName] || MODELS["JaceGPT.FEM 1.0"]);
    }
    updateDevHud();
  });
}

if (devCodeForm) {
  devCodeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = (devNewCodeNameEl?.value || "").trim().toUpperCase().replace(/\s+/g, "");
    const amt = Math.max(1, Math.min(500, parseInt(devNewCodeAmtEl?.value || "1", 10) || 1));
    if (!code) return;
    if (code === DEV_CODE || code === CARL_CODE || Object.prototype.hasOwnProperty.call(TOKEN_CODES, code)) {
      showToast("Code already exists as a built-in code");
      return;
    }
    customDevCodes[code] = amt;
    saveDevConfig();
    if (devNewCodeNameEl) devNewCodeNameEl.value = "";
    renderDevCodes();
    devLog("DEV", `Created code ${code}`, `+${amt} token(s)`);
    showToast(`Added code ${code} (+${amt})`);
  });
}

if (devCopyLogsBtn) {
  devCopyLogsBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(JSON.stringify(devLogs, null, 2)).catch(() => {});
    showToast("Logs copied as JSON");
  });
}
if (devClearLogsBtn) {
  devClearLogsBtn.addEventListener("click", () => {
    devLogs.length = 0;
    renderDevLogs();
    showToast("Logs cleared");
  });
}

if (devToggleCarlBtn) {
  devToggleCarlBtn.addEventListener("click", () => {
    if (hasCarlAccess()) {
      hideCarlGPT();
    } else {
      showCarlGPT(true);
      showToast("CarlGPT shown");
    }
    devLog("DEV", "Toggled CarlGPT", `carl=${hasCarlAccess()}`);
  });
}
if (devPlus10Btn) {
  devPlus10Btn.addEventListener("click", () => {
    tokens = Math.min(9999, tokens + 10);
    saveTokens();
    updateDevHud();
    devLog("DEV", "Added +10 tokens", `balance=${tokens}`);
    showToast("+10 tokens added");
  });
}
if (devPlus100Btn) {
  devPlus100Btn.addEventListener("click", () => {
    tokens = Math.min(9999, tokens + 100);
    saveTokens();
    updateDevHud();
    devLog("DEV", "Added +100 tokens", `balance=${tokens}`);
    showToast("+100 tokens added");
  });
}
if (devResetDailyBtn) {
  devResetDailyBtn.addEventListener("click", () => {
    setLastDailyClaim(0);
    if (ultraModal && !ultraModal.hidden) renderTokenVault();
    devLog("DEV", "Reset daily token cooldown");
    showToast("Daily token claim ready");
  });
}
if (devSeedChatBtn) {
  devSeedChatBtn.addEventListener("click", () => {
    const demoModel = activeModelName || "JaceGPT.FEM 2.0 Ultra";
    const c = {
      id: "demo_" + Date.now().toString(36),
      title: "Dev sandbox test chat",
      messages: [
        { role: "user", text: "Show me a quick JavaScript snippet and a bullet list to test UI rendering." },
        {
          role: "assistant",
          model: demoModel,
          text:
            "### Sandbox Render Check\n\n- **Typography** & spacing look clean\n- **Code copy** button works below\n- **Ultra badge** and Markdown export ready\n\n```js\nconst greet = (name) => `Hello, ${name}!`;\nconsole.log(greet('Dev'));\n```",
        },
      ],
    };
    chats.unshift(c);
    save();
    openChat(c.id);
    closeDevModal();
    devLog("DEV", "Seeded demo chat", c.id);
    showToast("Demo chat seeded");
  });
}
if (devExportAllBtn) {
  devExportAllBtn.addEventListener("click", () => {
    const dump = {
      exportedAt: new Date().toISOString(),
      activeUserId,
      settings,
      devConfig,
      customDevCodes,
      users,
      chats,
      tokens,
      redeemedCodes,
    };
    const blob = new Blob([JSON.stringify(dump, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "jacegpt-dev-backup.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    devLog("DEV", "Exported full state backup");
    showToast("Exported full backup");
  });
}
if (devWipeAllBtn) {
  devWipeAllBtn.addEventListener("click", () => {
    if (!confirm("Wipe ALL local JaceGPT data (users, chats, tokens, settings) and reload?")) return;
    try {
      const toRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith("jacegbt.")) toRemove.push(k);
      }
      toRemove.forEach((k) => localStorage.removeItem(k));
    } catch {}
    location.reload();
  });
}

if (exitDevBtn) {
  exitDevBtn.addEventListener("click", () => {
    const u = activeUser();
    syncStateToUser();
    devMode = false;
    carlUnlocked = false;
    closeUserModal();
    closeDevModal();
    closeVoiceModal();
    try {
      localStorage.removeItem(DEV_KEY);
      localStorage.removeItem(CARL_KEY);
    } catch {}
    if (!u || !u.email) {
      activeUserId = "";
      saveUsers();
      loadGuestState();
    } else {
      syncUserToState();
    }
    syncAccessUI();
    setMode(hasCarlAccess() ? currentMode : "jace");
    newChat();
    addSystemNotice("Dev Mode turned off.");
    showToast("Dev Mode turned off");
  });
}

if (devVoiceBtn) devVoiceBtn.addEventListener("click", () => openVoiceModal(false));
if (voiceCallBtn) voiceCallBtn.addEventListener("click", () => openVoiceModal(false));
if (ultraVoiceBtn) ultraVoiceBtn.addEventListener("click", () => openVoiceModal(false));
if (closeVoiceModalBtn) closeVoiceModalBtn.addEventListener("click", closeVoiceModal);
if (voiceEndBtn) voiceEndBtn.addEventListener("click", closeVoiceModal);
if (voiceModal) {
  voiceModal.addEventListener("click", (e) => {
    if (e.target === voiceModal) closeVoiceModal();
  });
}
if (voiceMicBtn) voiceMicBtn.addEventListener("click", startVoiceListening);
if (voiceStopSpeakBtn) {
  voiceStopSpeakBtn.addEventListener("click", () => {
    stopVoiceSpeech();
    setVoiceStageState("", "Muted — tap Start talking when ready.");
  });
}
if (voiceExtendBtn) {
  voiceExtendBtn.addEventListener("click", () => {
    startOrExtendVoiceSession(true);
    populateModelSelect();
  });
}
if (voiceFallbackForm) {
  voiceFallbackForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const txt = (voiceTextInput?.value || "").trim();
    if (!txt) return;
    if (voiceTextInput) voiceTextInput.value = "";
    sendVoiceTurn(txt);
  });
}

if (ultraDeepThinkBtn) {
  ultraDeepThinkBtn.addEventListener("click", () => {
    settings.ultraDeepThink = !settings.ultraDeepThink;
    saveSettings();
    showToast(settings.ultraDeepThink ? "Deep Think enabled" : "Deep Think off");
  });
}
if (ultraHdBtn) {
  ultraHdBtn.addEventListener("click", () => {
    settings.ultraHdImages = !settings.ultraHdImages;
    saveSettings();
    showToast(settings.ultraHdImages ? "HD Pics enabled (1024×768)" : "HD Pics off");
  });
}
if (ultraStyleSelect) {
  ultraStyleSelect.addEventListener("change", () => {
    settings.ultraImageStyle = ultraStyleSelect.value || "auto";
    saveSettings();
  });
}

if (ultraBtn) ultraBtn.addEventListener("click", () => openUltraModal(null, "overview"));
if (tokenBadgeEl) tokenBadgeEl.addEventListener("click", () => openUltraModal(null, "vault"));
if (closeUltraModalBtn) closeUltraModalBtn.addEventListener("click", closeUltraModal);
if (ultraModal) {
  ultraModal.addEventListener("click", (e) => {
    if (e.target === ultraModal) closeUltraModal();
  });
}
ultraTabBtns.forEach((btn) => {
  btn.addEventListener("click", () => setUltraTab(btn.dataset.ultraTab));
});
if (claimDailyBtn) claimDailyBtn.addEventListener("click", claimDailyToken);

if (redeemForm) {
  redeemForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = (redeemInput?.value || "").trim();
    if (!raw) return;
    const upper = raw.toUpperCase();
    if (upper === DEV_CODE || upper === CARL_CODE) {
      handleSecretCode(upper);
      if (redeemInput) redeemInput.value = "";
      closeUltraModal();
      return;
    }
    const hiddenRes = handleHiddenSecret(upper);
    if (hiddenRes) {
      if (redeemInput) redeemInput.value = "";
      closeUltraModal();
      return;
    }
    const res = redeemTokenCode(raw);
    if (redeemFeedbackEl) {
      redeemFeedbackEl.hidden = false;
      if (res) {
        redeemFeedbackEl.textContent = res.message;
        redeemFeedbackEl.classList.toggle("err", !res.ok);
        if (res.ok && redeemInput) redeemInput.value = "";
      } else {
        redeemFeedbackEl.textContent = "Invalid code. Double-check and try again.";
        redeemFeedbackEl.classList.add("err");
      }
    }
  });
}

// Settings modal events
if (settingsBtn) settingsBtn.addEventListener("click", openSettingsModal);
if (topSettingsBtn) topSettingsBtn.addEventListener("click", openSettingsModal);
if (closeSettingsModalBtn) closeSettingsModalBtn.addEventListener("click", closeSettingsModal);
if (settingsModal) {
  settingsModal.addEventListener("click", (e) => {
    if (e.target === settingsModal) closeSettingsModal();
  });
}
if (setThemeEl) {
  setThemeEl.addEventListener("change", () => {
    const picked = setThemeEl.value;
    if (ULTRA_THEMES.has(picked) && !canUseUltra()) {
      setThemeEl.value = settings.theme;
      closeSettingsModal();
      openUltraModal(null, "vault");
      showToast("Ultra theme requires Ultra or a token");
      return;
    }
    settings.theme = picked;
    saveSettings();
  });
}
if (setFontSizeEl) setFontSizeEl.addEventListener("change", () => { settings.fontSize = setFontSizeEl.value; saveSettings(); });
if (setCompactEl) setCompactEl.addEventListener("change", () => { settings.compact = setCompactEl.checked; saveSettings(); });
if (setReduceMotionEl) setReduceMotionEl.addEventListener("change", () => { settings.reduceMotion = setReduceMotionEl.checked; saveSettings(); });
if (setFemboyModeEl) {
  setFemboyModeEl.addEventListener("change", () => {
    settings.femboyMode = setFemboyModeEl.checked;
    saveSettings();
    showToast(settings.femboyMode ? "Femboy mode on" : "Femboy mode off");
  });
}
if (setCustomPromptEl) setCustomPromptEl.addEventListener("input", () => { settings.customInstructions = setCustomPromptEl.value; saveSettings(); });
if (setReplyLengthEl) setReplyLengthEl.addEventListener("change", () => { settings.replyLength = setReplyLengthEl.value; saveSettings(); });
if (setTempEl) {
  setTempEl.addEventListener("input", () => {
    settings.temperature = parseFloat(setTempEl.value) || 1.0;
    if (setTempValEl) setTempValEl.textContent = settings.temperature.toFixed(1);
    saveSettings();
  });
}
if (setEnterSendEl) setEnterSendEl.addEventListener("change", () => { settings.enterToSend = setEnterSendEl.checked; saveSettings(); });
if (setSuggestionsEl) setSuggestionsEl.addEventListener("change", () => { settings.showSuggestions = setSuggestionsEl.checked; saveSettings(); });
if (setSoundEl) {
  setSoundEl.addEventListener("change", () => {
    settings.soundEffects = setSoundEl.checked;
    saveSettings();
    if (settings.soundEffects) playSound("done");
  });
}
if (setAutoReadEl) {
  setAutoReadEl.addEventListener("change", () => {
    settings.autoRead = setAutoReadEl.checked;
    if (!settings.autoRead) stopSpeaking();
    saveSettings();
  });
}
if (exportChatsBtn) {
  exportChatsBtn.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(chats, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "jacegpt-chats.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Exported chats");
  });
}
if (resetSettingsBtn) {
  resetSettingsBtn.addEventListener("click", () => {
    settings = { ...DEFAULT_SETTINGS };
    saveSettings();
    syncSettingsForm();
    showToast("Settings reset");
  });
}
if (clearChatsBtn) {
  clearChatsBtn.addEventListener("click", () => {
    if (!confirm("Delete all saved chats? This cannot be undone.")) return;
    chats = [];
    save();
    newChat();
    closeSettingsModal();
    showToast("Chats cleared");
  });
}

if (devPanelToggleBtn && devPanelBodyEl) {
  devPanelToggleBtn.addEventListener("click", () => {
    const collapsed = !devPanelBodyEl.hidden;
    devPanelBodyEl.hidden = collapsed;
    devPanelToggleBtn.setAttribute("aria-expanded", String(!collapsed));
  });
}
if (sidebarVoiceBtn) sidebarVoiceBtn.addEventListener("click", () => openVoiceModal(false));
setTabBtns.forEach((btn) => {
  btn.addEventListener("click", () => setSettingsTab(btn.dataset.setTab));
});

if (cmdPaletteBtn) cmdPaletteBtn.addEventListener("click", openCmdPalette);
if (cmdModal) {
  cmdModal.addEventListener("click", (e) => {
    if (e.target === cmdModal) closeCmdPalette();
  });
}
if (cmdInputEl) {
  cmdInputEl.addEventListener("input", () => {
    cmdSel = 0;
    renderCmdList();
  });
  cmdInputEl.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cmdItems.length) {
        cmdSel = (cmdSel + 1) % cmdItems.length;
        renderCmdList();
        cmdListEl?.querySelector(".cmd-item.selected")?.scrollIntoView({ block: "nearest" });
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdItems.length) {
        cmdSel = (cmdSel - 1 + cmdItems.length) % cmdItems.length;
        renderCmdList();
        cmdListEl?.querySelector(".cmd-item.selected")?.scrollIntoView({ block: "nearest" });
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      const picked = cmdItems[cmdSel];
      if (picked) {
        closeCmdPalette();
        picked.run();
      }
    }
  });
}

if (closeSecretOverlayBtn) closeSecretOverlayBtn.addEventListener("click", closeSecretMedia);
if (secretDoneBtn) secretDoneBtn.addEventListener("click", closeSecretMedia);
if (secretOverlayEl) {
  secretOverlayEl.addEventListener("click", (e) => {
    if (e.target === secretOverlayEl) closeSecretMedia();
  });
}
if (secretCanvasEl) secretCanvasEl.addEventListener("click", stopMatrixEffect);

const KONAMI_SEQ = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
let konamiPos = 0;

document.addEventListener("keydown", (e) => {
  const tag = (e.target && e.target.tagName) || "";
  if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (k === KONAMI_SEQ[konamiPos]) {
      konamiPos += 1;
      if (konamiPos === KONAMI_SEQ.length) {
        konamiPos = 0;
        triggerKonamiSecret();
      }
    } else {
      konamiPos = k === KONAMI_SEQ[0] ? 1 : 0;
    }
  }
  if (e.key === "Escape") {
    if (secretCanvasEl && !secretCanvasEl.hidden) stopMatrixEffect();
    if (secretOverlayEl && !secretOverlayEl.hidden) closeSecretMedia();
    if (cmdModal && !cmdModal.hidden) closeCmdPalette();
    if (voiceModal && !voiceModal.hidden) closeVoiceModal();
    if (publicProfileModal && !publicProfileModal.hidden) closePublicProfileModal();
    if (ultraModal && !ultraModal.hidden) closeUltraModal();
    if (settingsModal && !settingsModal.hidden) closeSettingsModal();
    if (userModal && !userModal.hidden) closeUserModal();
    if (authModal && !authModal.hidden) closeAuthModal();
    if (devModal && !devModal.hidden) closeDevModal();
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "p") {
    e.preventDefault();
    if (cmdModal && cmdModal.hidden) openCmdPalette();
    else closeCmdPalette();
  } else if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "d") {
    if (devMode) {
      e.preventDefault();
      if (devModal && devModal.hidden) openDevModal("inspector");
      else closeDevModal();
    }
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    newChat();
  } else if ((e.ctrlKey || e.metaKey) && e.key === ",") {
    e.preventDefault();
    if (settingsModal && settingsModal.hidden) openSettingsModal();
    else closeSettingsModal();
  }
});

$("#composer").addEventListener("submit", (e) => {
  e.preventDefault();
  if (busy && activeAbort) {
    activeAbort.abort();
    return;
  }
  send(input.value);
});
input.addEventListener("input", autosize);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    if (settings.enterToSend && !e.shiftKey) {
      e.preventDefault();
      if (!busy) send(input.value);
    } else if (!settings.enterToSend && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      if (!busy) send(input.value);
    }
  }
});
imgBtn.addEventListener("click", () => imgInput.click());
imgInput.addEventListener("change", () => {
  addFiles(imgInput.files);
  imgInput.value = "";
});
input.addEventListener("paste", (e) => {
  const files = [];
  for (const item of e.clipboardData?.items || []) {
    if (item.type.startsWith("image/")) {
      const f = item.getAsFile();
      if (f) files.push(f);
    }
  }
  if (files.length) addFiles(files);
});
document.body.addEventListener("dragover", (e) => e.preventDefault());
document.body.addEventListener("drop", (e) => {
  e.preventDefault();
  if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files);
});

$("#newChat").onclick = newChat;
$("#menuBtn").onclick = () => document.body.classList.toggle("sidebar-hidden");
messagesEl.addEventListener("click", (e) => {
  if (!e.target.classList.contains("copy")) return;
  navigator.clipboard.writeText(e.target.closest(".code-block").querySelector("code").textContent);
  e.target.textContent = "Copied!";
  setTimeout(() => (e.target.textContent = "Copy"), 1500);
});

// ---------- Site Like & Dislike Meter ----------
const SITE_LIKES_KEY = "jacegbt_site_likes_v1";
const siteLikeBtn = $("#siteLikeBtn");
const siteDislikeBtn = $("#siteDislikeBtn");
const siteLikeCountEl = $("#siteLikeCount");
const siteDislikeCountEl = $("#siteDislikeCount");
const siteLikeFillEl = $("#siteLikeFill");
const siteDislikeFillEl = $("#siteDislikeFill");
const siteLikeGoalEl = $("#siteLikeGoal");
const siteLikeTotalEl = $("#siteLikeTotal");
const siteLikePctEl = $("#siteLikePct");

let siteLikes = { likes: 0, dislikes: 0, vote: null };
try {
  const saved = JSON.parse(localStorage.getItem(SITE_LIKES_KEY) || "null");
  if (saved && typeof saved === "object") {
    siteLikes = {
      likes: Math.max(0, parseInt(saved.likes ?? saved.count, 10) || 0),
      dislikes: Math.max(0, parseInt(saved.dislikes, 10) || 0),
      vote: saved.vote === "like" || saved.vote === "dislike" ? saved.vote : saved.liked ? "like" : null,
    };
  }
} catch {}

function saveSiteLikes() {
  try {
    localStorage.setItem(SITE_LIKES_KEY, JSON.stringify(siteLikes));
  } catch {}
}

function renderSiteLikes() {
  const likes = Math.max(0, siteLikes.likes);
  const dislikes = Math.max(0, siteLikes.dislikes);
  const total = likes + dislikes;
  const likePct = total > 0 ? Math.round((likes / total) * 100) : 0;
  const dislikePct = total > 0 ? 100 - likePct : 0;

  if (siteLikeBtn) {
    siteLikeBtn.classList.toggle("liked", siteLikes.vote === "like");
    siteLikeBtn.setAttribute("aria-pressed", String(siteLikes.vote === "like"));
  }
  if (siteDislikeBtn) {
    siteDislikeBtn.classList.toggle("disliked", siteLikes.vote === "dislike");
    siteDislikeBtn.setAttribute("aria-pressed", String(siteLikes.vote === "dislike"));
  }
  if (siteLikeCountEl) siteLikeCountEl.textContent = likes.toLocaleString();
  if (siteDislikeCountEl) siteDislikeCountEl.textContent = dislikes.toLocaleString();
  if (siteLikeFillEl) siteLikeFillEl.style.width = `${likePct}%`;
  if (siteDislikeFillEl) siteDislikeFillEl.style.width = `${dislikePct}%`;
  if (siteLikePctEl) siteLikePctEl.textContent = total > 0 ? `${likePct}%` : "—";
  if (siteLikeGoalEl) {
    siteLikeGoalEl.textContent =
      siteLikes.vote === "like"
        ? "You liked JaceGPT"
        : siteLikes.vote === "dislike"
          ? "You disliked JaceGPT"
          : "Rate JaceGPT";
  }
  if (siteLikeTotalEl) siteLikeTotalEl.textContent = `${total.toLocaleString()} ${total === 1 ? "vote" : "votes"}`;
}

async function syncSiteLikesFromServer() {
  if (window.JACEGBT_API === "DIRECT_GEMINI") return;
  try {
    const r = await fetch("/api/likes");
    if (!r.ok) return;
    const data = await r.json();
    if (typeof data?.likes === "number") {
      siteLikes.likes = Math.max(siteLikes.vote === "like" ? 1 : 0, Math.floor(data.likes));
      siteLikes.dislikes = Math.max(siteLikes.vote === "dislike" ? 1 : 0, Math.floor(data.dislikes || 0));
      saveSiteLikes();
      renderSiteLikes();
    }
  } catch {}
}

async function castSiteVote(kind) {
  let likesDelta = 0;
  let dislikesDelta = 0;
  if (siteLikes.vote === kind) {
    if (kind === "like") likesDelta = -1;
    else dislikesDelta = -1;
    siteLikes.vote = null;
  } else {
    if (siteLikes.vote === "like") likesDelta -= 1;
    if (siteLikes.vote === "dislike") dislikesDelta -= 1;
    if (kind === "like") likesDelta += 1;
    else dislikesDelta += 1;
    siteLikes.vote = kind;
  }
  siteLikes.likes = Math.max(0, siteLikes.likes + likesDelta);
  siteLikes.dislikes = Math.max(0, siteLikes.dislikes + dislikesDelta);
  saveSiteLikes();
  renderSiteLikes();

  if (siteLikes.vote === "like") {
    playSound("done");
    showToast("Liked JaceGPT");
  } else if (siteLikes.vote === "dislike") {
    showToast("Disliked JaceGPT");
  } else {
    showToast("Vote removed");
  }

  if (window.JACEGBT_API !== "DIRECT_GEMINI") {
    try {
      const r = await fetch("/api/likes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ likesDelta, dislikesDelta }),
      });
      if (r.ok) {
        const data = await r.json();
        if (typeof data?.likes === "number") {
          siteLikes.likes = Math.max(0, Math.floor(data.likes));
          siteLikes.dislikes = Math.max(0, Math.floor(data.dislikes || 0));
          saveSiteLikes();
          renderSiteLikes();
        }
      }
    } catch {}
  }
}

if (siteLikeBtn) siteLikeBtn.addEventListener("click", () => castSiteVote("like"));
if (siteDislikeBtn) siteDislikeBtn.addEventListener("click", () => castSiteVote("dislike"));

// ---------- Live Online Counter ----------
const ONLINE_TABS_KEY = "jacegbt_online_tabs_v1";
const presenceTabId = `tab_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
let serverOnlineCount = null;

function renderOnlineCount(count) {
  const n = Math.max(1, parseInt(count, 10) || 1);
  if (onlineCountTextEl) onlineCountTextEl.textContent = `${n.toLocaleString()} online`;
  if (onlinePillEl) onlinePillEl.title = `${n.toLocaleString()} ${n === 1 ? "person" : "people"} currently online`;
}

function readLocalTabs() {
  try {
    const raw = JSON.parse(localStorage.getItem(ONLINE_TABS_KEY) || "{}");
    return raw && typeof raw === "object" ? raw : {};
  } catch {
    return {};
  }
}

function updateLocalPresence(leave = false) {
  const now = Date.now();
  const tabs = readLocalTabs();
  for (const [k, ts] of Object.entries(tabs)) {
    if (now - Number(ts) > 15000) delete tabs[k];
  }
  if (leave) delete tabs[presenceTabId];
  else tabs[presenceTabId] = now;
  try {
    localStorage.setItem(ONLINE_TABS_KEY, JSON.stringify(tabs));
  } catch {}
  const localCount = Math.max(1, Object.keys(tabs).length);
  renderOnlineCount(serverOnlineCount != null ? Math.max(serverOnlineCount, localCount) : localCount);
}

async function pingServerPresence(leave = false) {
  if (window.JACEGBT_API === "DIRECT_GEMINI") return;
  const payload = JSON.stringify({ id: presenceTabId, leave });
  if (leave && navigator.sendBeacon) {
    try {
      navigator.sendBeacon("/api/presence", new Blob([payload], { type: "application/json" }));
    } catch {}
    return;
  }
  try {
    const r = await fetch("/api/presence", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
    });
    if (!r.ok) return;
    const data = await r.json();
    if (typeof data?.online === "number") {
      serverOnlineCount = Math.max(1, Math.floor(data.online));
      updateLocalPresence(false);
    }
  } catch {}
}

let presenceChannel = null;
try {
  if (typeof BroadcastChannel !== "undefined") {
    presenceChannel = new BroadcastChannel("jacegbt_presence_v1");
    presenceChannel.onmessage = () => updateLocalPresence(false);
  }
} catch {}

window.addEventListener("storage", (e) => {
  if (e.key === ONLINE_TABS_KEY) updateLocalPresence(false);
});
window.addEventListener("pagehide", () => {
  updateLocalPresence(true);
  if (presenceChannel) {
    try {
      presenceChannel.postMessage({ type: "leave", id: presenceTabId });
    } catch {}
  }
  pingServerPresence(true);
});

function startOnlinePresence() {
  updateLocalPresence(false);
  if (presenceChannel) {
    try {
      presenceChannel.postMessage({ type: "join", id: presenceTabId });
    } catch {}
  }
  pingServerPresence(false);
  setInterval(() => {
    updateLocalPresence(false);
    pingServerPresence(false);
  }, 6000);
}

if (window.innerWidth <= 760) document.body.classList.add("sidebar-hidden");
applySettings();
syncAccessUI();
renderSiteLikes();
syncSiteLikesFromServer();
startOnlinePresence();
newChat();
setMode(currentMode);

let openedSharedProfile = false;
try {
  const sharedParam = new URLSearchParams(location.search).get("profile");
  if (sharedParam) {
    const shared = decodePublicProfileParam(sharedParam);
    if (shared) {
      openPublicProfileModal(shared, true);
      openedSharedProfile = true;
    }
  }
} catch {}

if (needsProfile() && !openedSharedProfile) {
  openAuthModal("signup");
}
