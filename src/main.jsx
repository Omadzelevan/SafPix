import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronRight,
  CircleUserRound,
  Clock3,
  Database,
  ExternalLink,
  Eye,
  EyeOff,
  FileWarning,
  Filter,
  Globe2,
  Languages,
  LayoutDashboard,
  Link2,
  Loader2,
  LockKeyhole,
  LogIn,
  LogOut,
  Menu,
  Network,
  RefreshCcw,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  WalletCards,
  X,
  Zap,
} from "lucide-react";
import "./styles.css";

const translations = {
  en: {
    badgeText: "AI trust scoring + Solana proof layer",
    h1: "Find safer websites before you click",
    heroSub:
      "SafPix scans reputation, domain risk, phishing patterns, and community proof to rank trusted websites for everyday browsing.",
    searchPlaceholder: 'Try "buy shoes online", "wallet support", or paste a URL...',
    searchBtn: "Analyze",
    quickScan: "Quick scan",
    deepScan: "Deep scan",
    category: "Category",
    allResults: "All",
    safeOnly: "Safe",
    riskyOnly: "Risky",
    cat1: "E-Commerce",
    cat2: "News",
    cat3: "Tech",
    cat4: "Education",
    cat5: "Entertainment",
    cat6: "Services",
    navSearch: "Search",
    navResults: "Results",
    navHow: "How it works",
    login: "Log In",
    register: "Sign Up",
    logout: "Log Out",
    email: "Email",
    password: "Password",
    name: "Full Name",
    loginBtn: "Log In to SafPix",
    registerBtn: "Create Account",
    demoLogin: "Use Demo Account",
    totalSearches: "Total scans",
    sitesFound: "Sites checked",
    scamsBlocked: "Threats blocked",
    savedSites: "Saved sites",
    recentSearches: "Recent scans",
    trustScore: "Trust score",
    found: "found",
    verifiedSolana: "Anchored on Solana",
    safe: "Safe",
    popular: "Popular",
    warning: "Risky",
    blockchain: "Proof",
    openSite: "Open site",
    details: "Details",
    save: "Save",
    saved: "Saved",
    report: "Report",
    noResults: "No results match this filter",
    noResultsHint: "Change the filter or run a new scan.",
    noHistory: "No scans yet. Run a search to build your dashboard.",
    noSaved: "No saved sites yet. Save a trusted result from search.",
    welcomeBack: "Welcome back",
    loggedIn: "Logged in successfully.",
    registered: "Account created.",
    loggedOut: "Logged out.",
    savedToast: "Saved to dashboard.",
    removedToast: "Removed from saved sites.",
    reportToast: "Report queued for demo review.",
    fillFields: "Please fill all fields.",
    invalidEmail: "Enter a valid email address.",
    shortPassword: "Password must be at least 8 characters.",
    emailExists: "This email is already registered.",
    wrongCredentials: "Wrong email or password.",
    aiThinking: "Analyzing trust signals...",
    errorTitle: "Scan failed",
    errorBody: "The demo analyzer could not finish. Your query is still here, so try again.",
    retry: "Retry",
    dashboard: "Dashboard",
    backHome: "Back to Search",
    signalTitle: "Trust signals",
    reputation: "Reputation",
    domain: "Domain age",
    phishing: "Phishing risk",
    community: "Community proof",
    chain: "Solana proof",
    why: "Why this ranking?",
    reason1: "Reputation and known-brand match",
    reason2: "Domain pattern and impersonation risk",
    reason3: "Simulated community reports and Solana proof record",
    liveProof: "Live demo proof",
    proofText: "Every scan generates a deterministic proof id for the demo dashboard.",
    reportSite: "Report suspicious site",
    reportReason: "Reason",
    reportPlaceholder: "Describe the issue...",
    submitReport: "Submit report",
    close: "Close",
    showPassword: "Show password",
    hidePassword: "Hide password",
    demoNote: "Demo mode",
    demoCopy: "Works without external APIs, so the hackathon presentation stays reliable.",
  },
  ka: {
    badgeText: "AI სანდოობის ქულა + Solana proof layer",
    h1: "იპოვე უსაფრთხო ვებსაიტი დაჭერამდე",
    heroSub:
      "SafPix ამოწმებს რეპუტაციას, დომენის რისკს, ფიშინგის ნიშნებს და community proof-ს, რათა ყოველდღიური browsing უფრო უსაფრთხო იყოს.",
    searchPlaceholder: 'სცადე "ფეხსაცმლის ყიდვა", "wallet support" ან ჩასვი URL...',
    searchBtn: "ანალიზი",
    quickScan: "სწრაფი სკანი",
    deepScan: "ღრმა სკანი",
    category: "კატეგორია",
    allResults: "ყველა",
    safeOnly: "უსაფრთხო",
    riskyOnly: "რისკიანი",
    cat1: "ელ-კომერცია",
    cat2: "სიახლეები",
    cat3: "ტექნიკა",
    cat4: "განათლება",
    cat5: "გართობა",
    cat6: "სერვისები",
    navSearch: "ძიება",
    navResults: "შედეგები",
    navHow: "როგორ მუშაობს",
    login: "შესვლა",
    register: "რეგისტრაცია",
    logout: "გამოსვლა",
    email: "ელ-ფოსტა",
    password: "პაროლი",
    name: "სახელი და გვარი",
    loginBtn: "SafPix-ში შესვლა",
    registerBtn: "ანგარიშის შექმნა",
    demoLogin: "დემო ანგარიშით შესვლა",
    totalSearches: "სულ სკანი",
    sitesFound: "შემოწმებული საიტები",
    scamsBlocked: "დაბლოკილი საფრთხე",
    savedSites: "შენახული საიტები",
    recentSearches: "ბოლო სკანები",
    trustScore: "სანდოობა",
    found: "იპოვა",
    verifiedSolana: "Solana-ზე დაფიქსირებული",
    safe: "უსაფრთხო",
    popular: "პოპულარული",
    warning: "რისკიანი",
    blockchain: "Proof",
    openSite: "გახსნა",
    details: "დეტალები",
    save: "შენახვა",
    saved: "შენახულია",
    report: "რეპორტი",
    noResults: "ამ ფილტრზე შედეგი არ არის",
    noResultsHint: "შეცვალე ფილტრი ან ახალი სკანი გაუშვი.",
    noHistory: "სკანი ჯერ არ არის. დაიწყე ძიება dashboard-ის შესავსებად.",
    noSaved: "შენახული საიტები ჯერ არ გაქვს. შეინახე სანდო შედეგი.",
    welcomeBack: "კეთილი დაბრუნება",
    loggedIn: "წარმატებით შეხვედი.",
    registered: "ანგარიში შეიქმნა.",
    loggedOut: "გამოხვედი.",
    savedToast: "Dashboard-ში შეინახა.",
    removedToast: "შენახულებიდან წაიშალა.",
    reportToast: "რეპორტი demo review-ში დაემატა.",
    fillFields: "შეავსე ყველა ველი.",
    invalidEmail: "შეიყვანე სწორი ელ-ფოსტა.",
    shortPassword: "პაროლი მინიმუმ 8 სიმბოლო უნდა იყოს.",
    emailExists: "ეს ელ-ფოსტა უკვე რეგისტრირებულია.",
    wrongCredentials: "არასწორი ელ-ფოსტა ან პაროლი.",
    aiThinking: "სანდოობის სიგნალების ანალიზი...",
    errorTitle: "სკანი ვერ დასრულდა",
    errorBody: "დემო ანალიზატორმა ვერ დაასრულა. ტექსტი შენახულია, სცადე თავიდან.",
    retry: "თავიდან",
    dashboard: "პანელი",
    backHome: "უკან ძიებაში",
    signalTitle: "სანდოობის სიგნალები",
    reputation: "რეპუტაცია",
    domain: "დომენი",
    phishing: "ფიშინგის რისკი",
    community: "Community proof",
    chain: "Solana proof",
    why: "რატომ ეს რეიტინგი?",
    reason1: "რეპუტაცია და ცნობილი ბრენდის შესაბამისობა",
    reason2: "დომენის სტრუქტურა და იმპერსონაციის რისკი",
    reason3: "სიმულირებული community reports და Solana proof record",
    liveProof: "Live demo proof",
    proofText: "ყოველი სკანი ქმნის deterministic proof id-ს demo dashboard-ისთვის.",
    reportSite: "საეჭვო საიტის რეპორტი",
    reportReason: "მიზეზი",
    reportPlaceholder: "აღწერე პრობლემა...",
    submitReport: "რეპორტის გაგზავნა",
    close: "დახურვა",
    showPassword: "პაროლის ჩვენება",
    hidePassword: "პაროლის დამალვა",
    demoNote: "Demo რეჟიმი",
    demoCopy: "გარე API-ების გარეშე მუშაობს, ამიტომ ჰაკათონის პრეზენტაცია სტაბილურია.",
  },
};

const categories = ["E-Commerce", "News", "Tech", "Education", "Entertainment", "Services"];
const filters = ["all", "safe", "risky"];

const categorySeeds = {
  "E-Commerce": [
    ["Amazon", "amazon.com", "Marketplace with buyer protection, verified sellers, refunds, and mature account security.", 94, ["safe", "popular"], "SHOP", [95, 92, 14, 91]],
    ["eBay", "ebay.com", "Marketplace with public seller reputation, escrow-like buyer protection, and long domain history.", 89, ["safe", "popular"], "BID", [88, 95, 21, 86]],
    ["Temu Deals Mirror", "temu-discount-fast.example", "Suspicious discount domain with brand impersonation and urgency patterns.", 43, ["warning"], "RISK", [32, 18, 82, 24]],
  ],
  News: [
    ["Reuters", "reuters.com", "Established global newsroom with consistent attribution and high source transparency.", 96, ["safe", "popular"], "NEWS", [98, 96, 8, 92]],
    ["BBC News", "bbc.com/news", "Major newsroom with strong editorial standards and clear ownership.", 92, ["safe"], "BBC", [94, 95, 12, 86]],
    ["Breaking Viral Feed", "viral-breaking.example", "Clickbait pattern with weak authorship, unclear ownership, and poor citation signals.", 48, ["warning"], "HOT", [39, 31, 74, 35]],
  ],
  Tech: [
    ["GitHub", "github.com", "Developer platform with verified organizations, security tooling, and transparent activity history.", 95, ["safe", "popular"], "DEV", [96, 95, 10, 92]],
    ["Stack Overflow", "stackoverflow.com", "Moderated technical knowledge base with reputation systems and public history.", 91, ["safe"], "QA", [92, 94, 13, 88]],
    ["Driver Update Center", "free-driver-update.example", "Malware-like download promises, vague ownership, and urgent install language.", 38, ["warning"], "EXE", [25, 22, 88, 20]],
  ],
  Education: [
    ["Coursera", "coursera.org", "Known education platform with institutional partners and transparent course listings.", 91, ["safe", "popular"], "EDU", [90, 91, 11, 88]],
    ["Khan Academy", "khanacademy.org", "Nonprofit learning platform with strong public reputation and safe content patterns.", 94, ["safe"], "KA", [95, 94, 8, 91]],
    ["Certificate Generator Pro", "instant-certificate.example", "Unclear accreditation and unrealistic certificate promises.", 46, ["warning"], "CERT", [31, 28, 71, 38]],
  ],
  Entertainment: [
    ["IMDb", "imdb.com", "Trusted entertainment database with longstanding public reputation and clear brand identity.", 90, ["safe", "popular"], "IMDb", [91, 95, 16, 86]],
    ["Spotify", "spotify.com", "Verified streaming brand with secure account flow and strong domain reputation.", 92, ["safe"], "AUD", [93, 94, 12, 88]],
    ["Free Movie Vault", "free-movies-hd.example", "Piracy-like language, intrusive-ad pattern, and credential phishing risk.", 41, ["warning"], "PLAY", [28, 25, 85, 26]],
  ],
  Services: [
    ["Google Maps", "maps.google.com", "Verified service with strong domain trust, safe auth flows, and brand consistency.", 93, ["safe", "popular"], "MAP", [95, 96, 10, 86]],
    ["Trustpilot", "trustpilot.com", "Review platform useful for cross-checking public reputation and complaints.", 86, ["safe"], "REV", [84, 90, 18, 82]],
    ["Support Refund Portal", "refund-now-support.example", "Impersonates support flows and asks for sensitive information.", 36, ["warning"], "HELP", [22, 19, 91, 18]],
  ],
};

const demoUser = {
  id: "demo",
  name: "SafPix Demo",
  email: "demo@safpix.app",
  password: "safpix-demo",
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function proofId(query, url) {
  const source = `${query}:${url}`;
  let hash = 0;
  for (let i = 0; i < source.length; i += 1) {
    hash = (hash << 5) - hash + source.charCodeAt(i);
    hash |= 0;
  }
  return `SOL-${Math.abs(hash).toString(16).toUpperCase().padStart(8, "0").slice(0, 8)}`;
}

function createDemoResults(query, category, scanMode) {
  const seed = categorySeeds[category] || categorySeeds["E-Commerce"];
  const normalized = query.toLowerCase();
  const riskWords = ["free crypto", "airdrop", "password", "wallet", "refund", "prize", "claim", "support", "login"];
  const queryLooksRisky = riskWords.some((word) => normalized.includes(word));

  const sites = seed.map(([name, url, description, score, tags, mark, signals], index) => {
    const riskyPenalty = queryLooksRisky && index === 2 ? 7 : 0;
    const deepBoost = scanMode === "deep" && !tags.includes("warning") ? 2 : 0;
    const finalScore = Math.max(21, Math.min(98, score + deepBoost - riskyPenalty));
    const signalNames = ["reputation", "domain", "phishing", "community"];

    return {
      id: `${category}-${url}`,
      rank: index + 1,
      name,
      url,
      description:
        index === 2 && queryLooksRisky
          ? `${description} Query contains sensitive-risk language, so SafPix increases the warning weight.`
          : description,
      score: finalScore,
      tags: [...tags, "blockchain"],
      mark,
      proof: proofId(query, url),
      checkedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      signals: signalNames.map((signal, signalIndex) => ({
        key: signal,
        value:
          signal === "phishing"
            ? Math.min(99, Math.max(2, signals[signalIndex] + (queryLooksRisky && index === 2 ? 8 : 0)))
            : Math.min(99, Math.max(2, signals[signalIndex] + (scanMode === "deep" && index !== 2 ? 2 : 0))),
      })),
    };
  });

  return {
    sites,
    scamsBlocked: sites.filter((site) => site.tags.includes("warning")).length + (queryLooksRisky ? 1 : 0),
    proof: proofId(query, category),
  };
}

function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("safpix_lang") || "en");
  const [page, setPage] = useState("home");
  const [authMode, setAuthMode] = useState("login");
  const [isModalOpen, setModalOpen] = useState(false);
  const [users, setUsers] = useState(() => {
    const stored = loadJson("safpix_users", []);
    return stored.some((user) => user.email === demoUser.email) ? stored : [demoUser, ...stored];
  });
  const [currentUser, setCurrentUser] = useState(() => loadJson("safpix_current_user", null));
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [formError, setFormError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("E-Commerce");
  const [scanMode, setScanMode] = useState("quick");
  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [lastQuery, setLastQuery] = useState("wallet support");
  const [results, setResults] = useState(() => createDemoResults("wallet support", "Services", "quick"));
  const [history, setHistory] = useState(() => loadJson("safpix_history", []));
  const [savedSites, setSavedSites] = useState(() => loadJson("safpix_saved_sites", []));
  const [reports, setReports] = useState(() => loadJson("safpix_reports", []));
  const [selectedSite, setSelectedSite] = useState(null);
  const [reportSite, setReportSite] = useState(null);
  const [reportText, setReportText] = useState("");
  const [isSearching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [toast, setToast] = useState(null);
  const modalCloseRef = useRef(null);
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("safpix_lang", lang);
  }, [lang]);

  useEffect(() => saveJson("safpix_users", users), [users]);
  useEffect(() => saveJson("safpix_history", history), [history]);
  useEffect(() => saveJson("safpix_saved_sites", savedSites), [savedSites]);
  useEffect(() => saveJson("safpix_reports", reports), [reports]);

  useEffect(() => {
    if (currentUser) saveJson("safpix_current_user", currentUser);
    else localStorage.removeItem("safpix_current_user");
  }, [currentUser]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const hasDialog = isModalOpen || selectedSite || reportSite;
    if (!hasDialog) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setModalOpen(false);
        setSelectedSite(null);
        setReportSite(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    modalCloseRef.current?.focus();
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModalOpen, selectedSite, reportSite]);

  const filteredResults = useMemo(() => {
    if (activeFilter === "safe") return results.sites.filter((site) => !site.tags.includes("warning"));
    if (activeFilter === "risky") return results.sites.filter((site) => site.tags.includes("warning"));
    return results.sites;
  }, [activeFilter, results.sites]);

  const totals = useMemo(() => {
    return history.reduce(
      (acc, item) => ({
        searches: acc.searches + 1,
        sites: acc.sites + item.sitesFound,
        scams: acc.scams + item.scamsBlocked,
      }),
      { searches: 0, sites: 0, scams: 0 },
    );
  }, [history]);

  const topResult = results.sites[0];

  const openModal = (mode) => {
    setAuthMode(mode);
    setFormError("");
    setForm({ name: "", email: "", password: "" });
    setShowPassword(false);
    setModalOpen(true);
  };

  const showToast = (message, type = "success") => setToast({ message, type });

  const loginUser = (user, message = t.loggedIn) => {
    setCurrentUser({ id: user.id, name: user.name, email: user.email });
    setModalOpen(false);
    showToast(message);
  };

  const submitAuth = (event) => {
    event.preventDefault();
    setFormError("");
    const email = form.email.trim();
    const password = form.password;
    const name = form.name.trim();

    if (!email || !password || (authMode === "register" && !name)) {
      setFormError(t.fillFields);
      return;
    }
    if (!isValidEmail(email)) {
      setFormError(t.invalidEmail);
      return;
    }
    if (password.length < 8) {
      setFormError(t.shortPassword);
      return;
    }

    if (authMode === "login") {
      const user = users.find((candidate) => candidate.email === email && candidate.password === password);
      if (!user) {
        setFormError(t.wrongCredentials);
        return;
      }
      loginUser(user);
      return;
    }

    if (users.some((candidate) => candidate.email === email)) {
      setFormError(t.emailExists);
      return;
    }
    const newUser = { id: String(Date.now()), name, email, password };
    setUsers((next) => [newUser, ...next]);
    loginUser(newUser, t.registered);
  };

  const logout = () => {
    setCurrentUser(null);
    setPage("home");
    showToast(t.loggedOut);
  };

  const runSearch = async (event, overrideQuery = query, overrideCategory = selectedCategory, overrideMode = scanMode) => {
    event?.preventDefault();
    const cleanQuery = overrideQuery.trim();
    if (!cleanQuery || isSearching) return;

    setSearchError("");
    setSearching(true);
    await new Promise((resolve) => window.setTimeout(resolve, overrideMode === "deep" ? 1100 : 720));

    try {
      const nextResults = createDemoResults(cleanQuery, overrideCategory, overrideMode);
      setResults(nextResults);
      setLastQuery(cleanQuery);
      setActiveFilter("all");
      setHistory((items) => [
        {
          id: crypto.randomUUID(),
          query: cleanQuery,
          category: overrideCategory,
          mode: overrideMode,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          sitesFound: nextResults.sites.length,
          scamsBlocked: nextResults.scamsBlocked,
          proof: nextResults.proof,
        },
        ...items,
      ]);
    } catch {
      setSearchError(t.errorBody);
    } finally {
      setSearching(false);
    }
  };

  const chooseCategory = (category) => {
    setSelectedCategory(category);
    if (query.trim()) runSearch(null, query, category, scanMode);
  };

  const toggleSaved = (site) => {
    const exists = savedSites.some((saved) => saved.url === site.url);
    if (exists) {
      setSavedSites((items) => items.filter((saved) => saved.url !== site.url));
      showToast(t.removedToast);
      return;
    }
    setSavedSites((items) => [{ ...site, savedAt: new Date().toLocaleDateString() }, ...items]);
    showToast(t.savedToast);
  };

  const submitReport = (event) => {
    event.preventDefault();
    if (!reportSite) return;
    setReports((items) => [
      {
        id: crypto.randomUUID(),
        site: reportSite.name,
        url: reportSite.url,
        reason: reportText.trim() || t.reportSite,
        time: new Date().toLocaleString(),
      },
      ...items,
    ]);
    setReportText("");
    setReportSite(null);
    showToast(t.reportToast);
  };

  return (
    <>
      <div className="bg-mesh" aria-hidden="true" />
      <div className="app-shell">
        <Header
          t={t}
          lang={lang}
          setLang={setLang}
          currentUser={currentUser}
          page={page}
          setPage={setPage}
          openModal={openModal}
          logout={logout}
        />

        {page === "home" ? (
          <main>
            <section className="hero-grid" id="search">
              <div className="hero-copy">
                <div className="hero-badge">
                  <Sparkles size={16} aria-hidden="true" />
                  {t.badgeText}
                </div>
                <h1>{t.h1}</h1>
                <p>{t.heroSub}</p>
                <div className="demo-note">
                  <Zap size={17} aria-hidden="true" />
                  <span>
                    <strong>{t.demoNote}</strong> - {t.demoCopy}
                  </span>
                </div>
              </div>

              <SearchWorkspace
                t={t}
                query={query}
                setQuery={setQuery}
                selectedCategory={selectedCategory}
                chooseCategory={chooseCategory}
                scanMode={scanMode}
                setScanMode={setScanMode}
                runSearch={runSearch}
                isSearching={isSearching}
                topResult={topResult}
              />
            </section>

            <Stats t={t} totals={totals} savedCount={savedSites.length} />

            <section className="content-grid" id="results">
              <div className="results-panel" aria-live="polite" aria-busy={isSearching}>
                {isSearching ? (
                  <LoadingState t={t} />
                ) : searchError ? (
                  <ErrorState t={t} onRetry={runSearch} />
                ) : (
                  <Results
                    t={t}
                    results={filteredResults}
                    allResults={results.sites}
                    lastQuery={lastQuery}
                    activeFilter={activeFilter}
                    setActiveFilter={setActiveFilter}
                    savedSites={savedSites}
                    toggleSaved={toggleSaved}
                    onDetails={setSelectedSite}
                    onReport={setReportSite}
                  />
                )}
              </div>

              <TrustPanel t={t} results={results} lastQuery={lastQuery} reports={reports} />
            </section>

            <HowItWorks t={t} />
          </main>
        ) : (
          <Dashboard
            t={t}
            currentUser={currentUser}
            totals={totals}
            history={history}
            savedSites={savedSites}
            reports={reports}
            onBack={() => setPage("home")}
            onLogin={() => openModal("login")}
            toggleSaved={toggleSaved}
            onDetails={setSelectedSite}
          />
        )}
      </div>

      {isModalOpen && (
        <AuthModal
          t={t}
          lang={lang}
          authMode={authMode}
          setAuthMode={setAuthMode}
          form={form}
          setForm={setForm}
          formError={formError}
          setFormError={setFormError}
          submitAuth={submitAuth}
          loginUser={loginUser}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          close={() => setModalOpen(false)}
          modalCloseRef={modalCloseRef}
        />
      )}

      {selectedSite && (
        <SiteDetailsModal t={t} site={selectedSite} close={() => setSelectedSite(null)} modalCloseRef={modalCloseRef} />
      )}

      {reportSite && (
        <ReportModal
          t={t}
          site={reportSite}
          reportText={reportText}
          setReportText={setReportText}
          submitReport={submitReport}
          close={() => setReportSite(null)}
          modalCloseRef={modalCloseRef}
        />
      )}

      {toast && <div className={`toast ${toast.type}`}>{toast.message}</div>}
    </>
  );
}

function Header({ t, lang, setLang, currentUser, page, setPage, openModal, logout }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = [
    ["search", t.navSearch],
    ["results", t.navResults],
    ["how", t.navHow],
  ];

  return (
    <header className="topbar">
      <button className="brand-button" type="button" onClick={() => setPage("home")} aria-label="SafPix home">
        <span className="brand-mark">
          <ShieldCheck size={19} aria-hidden="true" />
        </span>
        <span className="brand-name">
          <span>Saf</span>
          <strong>Pix</strong>
        </span>
      </button>

      <button className="icon-button mobile-menu" type="button" onClick={() => setMobileOpen((open) => !open)} aria-label="Menu">
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <div className={`nav-actions ${mobileOpen ? "open" : ""}`}>
        {page === "home" && (
          <nav className="nav-links" aria-label="Primary">
            {navItems.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setMobileOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
        )}

        <div className="lang-toggle" aria-label="Language">
          <Languages size={16} aria-hidden="true" />
          <button type="button" className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>
            EN
          </button>
          <button type="button" className={lang === "ka" ? "active" : ""} onClick={() => setLang("ka")}>
            ქარ
          </button>
        </div>

        {currentUser ? (
          <div className="user-menu">
            <button className="button button-ghost" type="button" onClick={() => setPage("dashboard")}>
              <LayoutDashboard size={16} aria-hidden="true" />
              {t.dashboard}
            </button>
            <span className="avatar" aria-hidden="true">
              {currentUser.name.charAt(0).toUpperCase()}
            </span>
            <button className="button button-ghost" type="button" onClick={logout}>
              <LogOut size={16} aria-hidden="true" />
              {t.logout}
            </button>
          </div>
        ) : (
          <div className="auth-actions">
            <button className="button button-ghost" type="button" onClick={() => openModal("login")}>
              <LogIn size={16} aria-hidden="true" />
              {t.login}
            </button>
            <button className="button button-primary" type="button" onClick={() => openModal("register")}>
              <CircleUserRound size={16} aria-hidden="true" />
              {t.register}
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

function SearchWorkspace({
  t,
  query,
  setQuery,
  selectedCategory,
  chooseCategory,
  scanMode,
  setScanMode,
  runSearch,
  isSearching,
  topResult,
}) {
  return (
    <section className="scan-console" aria-label="SafPix analyzer">
      <div className="console-header">
        <div>
          <span>{t.liveProof}</span>
          <strong>{topResult?.proof}</strong>
        </div>
        <div className="signal-light">
          <Activity size={15} aria-hidden="true" />
          Live
        </div>
      </div>

      <form className="search-panel" onSubmit={runSearch}>
        <label htmlFor="search">{t.navSearch}</label>
        <div className="search-bar">
          <Search size={20} aria-hidden="true" />
          <input
            id="search"
            type="search"
            inputMode="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.searchPlaceholder}
            autoComplete="off"
            spellCheck={false}
          />
          <button className="search-button" type="submit" disabled={!query.trim() || isSearching} aria-busy={isSearching}>
            {isSearching ? <Loader2 className="spin" size={17} aria-hidden="true" /> : <ShieldCheck size={17} aria-hidden="true" />}
            {isSearching ? t.aiThinking : t.searchBtn}
          </button>
        </div>

        <fieldset className="mode-switch">
          <legend>{t.liveProof}</legend>
          <button type="button" className={scanMode === "quick" ? "active" : ""} onClick={() => setScanMode("quick")}>
            <Zap size={15} aria-hidden="true" />
            {t.quickScan}
          </button>
          <button type="button" className={scanMode === "deep" ? "active" : ""} onClick={() => setScanMode("deep")}>
            <Network size={15} aria-hidden="true" />
            {t.deepScan}
          </button>
        </fieldset>
      </form>

      <div className="category-block">
        <div className="section-kicker">
          <Filter size={15} aria-hidden="true" />
          {t.category}
        </div>
        <div className="chips" aria-label={t.category}>
          {categories.map((category, index) => (
            <button
              key={category}
              type="button"
              className={selectedCategory === category ? "chip active" : "chip"}
              onClick={() => chooseCategory(category)}
            >
              {t[`cat${index + 1}`]}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats({ t, totals, savedCount }) {
  const items = [
    [ShieldCheck, totals.sites || "12K+", t.sitesFound],
    [ShieldAlert, totals.scams || "99.2%", t.scamsBlocked],
    [BookmarkCheck, savedCount, t.savedSites],
    [Clock3, "0.3s", "Demo response"],
  ];

  return (
    <section className="stats-row" aria-label="SafPix metrics">
      {items.map(([Icon, value, label]) => (
        <div className="stat" key={label}>
          <Icon size={20} aria-hidden="true" />
          <div>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        </div>
      ))}
    </section>
  );
}

function Results({ t, results, allResults, lastQuery, activeFilter, setActiveFilter, savedSites, toggleSaved, onDetails, onReport }) {
  return (
    <>
      <div className="results-header">
        <div>
          <div className="results-label">
            AI {t.found} <strong>{allResults.length} results</strong>
          </div>
          <p>
            <Globe2 size={15} aria-hidden="true" />
            "{lastQuery}"
          </p>
        </div>
        <div className="solana-pill">
          <Database size={15} aria-hidden="true" />
          {t.verifiedSolana}
        </div>
      </div>

      <div className="filter-tabs" role="tablist" aria-label="Result filters">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={activeFilter === filter}
            className={activeFilter === filter ? "active" : ""}
            onClick={() => setActiveFilter(filter)}
          >
            {filter === "all" ? t.allResults : filter === "safe" ? t.safeOnly : t.riskyOnly}
          </button>
        ))}
      </div>

      {results.length === 0 ? (
        <EmptyState icon={Filter} title={t.noResults} body={t.noResultsHint} />
      ) : (
        <div className="results-list">
          {results.map((site) => (
            <ResultCard
              key={site.url}
              t={t}
              site={site}
              isSaved={savedSites.some((saved) => saved.url === site.url)}
              toggleSaved={toggleSaved}
              onDetails={onDetails}
              onReport={onReport}
            />
          ))}
        </div>
      )}
    </>
  );
}

function ResultCard({ t, site, isSaved, toggleSaved, onDetails, onReport }) {
  const risky = site.tags.includes("warning");
  const safeScore = Math.max(0, Math.min(100, site.score));

  return (
    <article className={`result-card ${site.rank === 1 ? "top" : ""} ${risky ? "danger" : ""}`}>
      <div className="card-main">
        <div className="card-head">
          <div className={risky ? "card-mark risk" : "card-mark"}>
            {risky ? <AlertTriangle size={21} aria-hidden="true" /> : <ShieldCheck size={21} aria-hidden="true" />}
          </div>
          <div className="card-identity">
            <div className="card-title-row">
              <span className="card-rank">#{site.rank}</span>
              <h2>{site.name}</h2>
              <span className={risky ? "risk-label" : "safe-label"}>{risky ? t.warning : t.safe}</span>
            </div>
            <a href={`https://${site.url.replace(/^https?:\/\//, "")}`} target="_blank" rel="noreferrer">
              <Link2 size={14} aria-hidden="true" />
              {site.url}
            </a>
          </div>
          <div className="score-box" aria-label={`${t.trustScore}: ${site.score}`}>
            <svg viewBox="0 0 42 42" aria-hidden="true">
              <circle cx="21" cy="21" r="17" />
              <circle
                className={risky ? "score-risk" : "score-safe"}
                cx="21"
                cy="21"
                r="17"
                pathLength="100"
                strokeDasharray={`${safeScore} 100`}
              />
            </svg>
            <span className="score-content">
              <strong>{site.score}</strong>
              <em>{t.trustScore}</em>
            </span>
          </div>
        </div>

        <p className="card-description">{site.description}</p>
        <SignalBars site={site} t={t} />

        <div className="card-foot">
          <div className="card-tags">
            {!risky && <span className="tag safe">✓ {t.safe}</span>}
            <span className="tag chain">
              <Database size={12} aria-hidden="true" />
              {site.proof}
            </span>
            {site.tags.includes("popular") && <span className="tag popular">↑ {t.popular}</span>}
            {risky && <span className="tag warning">! {t.warning}</span>}
          </div>
          <div className="card-actions">
            <a className="card-action" href={`https://${site.url.replace(/^https?:\/\//, "")}`} target="_blank" rel="noreferrer">
              <ExternalLink size={16} aria-hidden="true" />
              {t.openSite}
            </a>
            <button className="card-action" type="button" onClick={() => onDetails(site)}>
              <BarChart3 size={16} aria-hidden="true" />
              {t.details}
            </button>
            <button className={isSaved ? "card-action saved" : "card-action"} type="button" onClick={() => toggleSaved(site)}>
              {isSaved ? <BookmarkCheck size={16} aria-hidden="true" /> : <Bookmark size={16} aria-hidden="true" />}
              {isSaved ? t.saved : t.save}
            </button>
            <button className="card-action report" type="button" onClick={() => onReport(site)}>
              <FileWarning size={16} aria-hidden="true" />
              {t.report}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function SignalBars({ site, t }) {
  const labels = {
    reputation: t.reputation,
    domain: t.domain,
    phishing: t.phishing,
    community: t.community,
  };

  return (
    <div className="mini-signals" aria-label="Trust signals">
      {site.signals.map((signal) => {
        const value = signal.key === "phishing" ? 100 - signal.value : signal.value;
        return (
          <div className="mini-signal" key={signal.key}>
            <span>
              <b>{labels[signal.key]}</b>
              <em>{value}%</em>
            </span>
            <i>
              <strong style={{ width: `${value}%` }} />
            </i>
          </div>
        );
      })}
    </div>
  );
}

function TrustPanel({ t, results, lastQuery, reports }) {
  const safeCount = results.sites.filter((site) => !site.tags.includes("warning")).length;
  const riskyCount = results.sites.length - safeCount;

  return (
    <aside className="trust-panel">
      <div className="panel-card proof-card">
        <div className="section-kicker">
          <Database size={15} aria-hidden="true" />
          {t.liveProof}
        </div>
        <strong>{results.proof}</strong>
        <p>{t.proofText}</p>
      </div>

      <div className="panel-card">
        <h2>{t.signalTitle}</h2>
        <div className="analysis-meter">
          <span style={{ width: `${Math.round((safeCount / results.sites.length) * 100)}%` }} />
        </div>
        <div className="split-stats">
          <div>
            <ShieldCheck size={18} aria-hidden="true" />
            <strong>{safeCount}</strong>
            <span>{t.safeOnly}</span>
          </div>
          <div>
            <ShieldAlert size={18} aria-hidden="true" />
            <strong>{riskyCount}</strong>
            <span>{t.riskyOnly}</span>
          </div>
        </div>
      </div>

      <div className="panel-card">
        <h2>{t.why}</h2>
        <ul className="reason-list">
          {[t.reason1, t.reason2, t.reason3].map((reason) => (
            <li key={reason}>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="panel-card compact-proof">
        <span>{lastQuery}</span>
        <strong>{reports.length}</strong>
        <p>{t.reportSite}</p>
      </div>
    </aside>
  );
}

function HowItWorks({ t }) {
  const steps = [
    [Search, t.reason1],
    [ShieldAlert, t.reason2],
    [Database, t.reason3],
  ];

  return (
    <section className="how-section" id="how">
      <div className="section-heading">
        <span>{t.navHow}</span>
        <h2>{t.why}</h2>
      </div>
      <div className="how-grid">
        {steps.map(([Icon, text], index) => (
          <article key={text}>
            <div className="step-icon">
              <Icon size={22} aria-hidden="true" />
            </div>
            <strong>0{index + 1}</strong>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function LoadingState({ t }) {
  return (
    <div className="loading-state">
      <Loader2 className="spin" size={38} aria-hidden="true" />
      <p>{t.aiThinking}</p>
      <div className="skeleton-list" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

function EmptyState({ icon: Icon, title, body, action }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <Icon size={24} aria-hidden="true" />
      </div>
      <h2>{title}</h2>
      <p>{body}</p>
      {action}
    </div>
  );
}

function ErrorState({ t, onRetry }) {
  return (
    <div className="empty-state error-state">
      <div className="empty-icon">
        <AlertTriangle size={24} aria-hidden="true" />
      </div>
      <h2>{t.errorTitle}</h2>
      <p>{t.errorBody}</p>
      <button className="button button-outline" type="button" onClick={onRetry}>
        <RefreshCcw size={16} aria-hidden="true" />
        {t.retry}
      </button>
    </div>
  );
}

function Dashboard({ t, currentUser, totals, history, savedSites, reports, onBack, onLogin, toggleSaved, onDetails }) {
  if (!currentUser) {
    return (
      <main className="dashboard">
        <EmptyState
          icon={LockKeyhole}
          title={t.login}
          body={t.noHistory}
          action={
            <button className="button button-primary" type="button" onClick={onLogin}>
              <LogIn size={16} aria-hidden="true" />
              {t.login}
            </button>
          }
        />
      </main>
    );
  }

  return (
    <main className="dashboard">
      <div className="dash-header">
        <div>
          <h1>{t.dashboard}</h1>
          <p>
            {t.welcomeBack}, {currentUser.name}
          </p>
        </div>
        <button className="button button-outline" type="button" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" />
          {t.backHome}
        </button>
      </div>

      <section className="dash-grid" aria-label="Search statistics">
        {[
          [ShieldCheck, t.totalSearches, totals.searches],
          [Globe2, t.sitesFound, totals.sites],
          [ShieldAlert, t.scamsBlocked, totals.scams],
          [BookmarkCheck, t.savedSites, savedSites.length],
        ].map(([Icon, label, value]) => (
          <div className="dash-card" key={label}>
            <Icon size={20} aria-hidden="true" />
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </section>

      <section className="dashboard-grid">
        <div className="history-panel">
          <h2>{t.recentSearches}</h2>
          {history.length === 0 ? (
            <EmptyState icon={Search} title={t.noHistory} body={t.demoCopy} />
          ) : (
            <div className="history-list">
              {history.slice(0, 10).map((item) => (
                <div className="history-item" key={item.id}>
                  <Search size={16} aria-hidden="true" />
                  <strong>{item.query}</strong>
                  <span>{item.category} · {item.mode}</span>
                  <code>{item.proof}</code>
                  <time>{item.time}</time>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="history-panel">
          <h2>{t.savedSites}</h2>
          {savedSites.length === 0 ? (
            <EmptyState icon={Bookmark} title={t.noSaved} body={t.noResultsHint} />
          ) : (
            <div className="saved-list">
              {savedSites.map((site) => (
                <article className="saved-item" key={site.url}>
                  <ShieldCheck size={18} aria-hidden="true" />
                  <div>
                    <strong>{site.name}</strong>
                    <span>{site.url}</span>
                  </div>
                  <button className="icon-action" type="button" onClick={() => onDetails(site)} aria-label={t.details}>
                    <BarChart3 size={17} />
                  </button>
                  <button className="icon-action" type="button" onClick={() => toggleSaved(site)} aria-label={t.saved}>
                    <BookmarkCheck size={17} />
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="history-panel report-log">
        <h2>{t.reportSite}</h2>
        <p>{reports.length ? `${reports.length} ${t.report}` : t.reportToast}</p>
      </section>
    </main>
  );
}

function AuthModal({
  t,
  lang,
  authMode,
  setAuthMode,
  form,
  setForm,
  formError,
  setFormError,
  submitAuth,
  loginUser,
  showPassword,
  setShowPassword,
  close,
  modalCloseRef,
}) {
  return (
    <ModalShell close={close} label={authMode === "login" ? t.login : t.register} modalCloseRef={modalCloseRef} t={t}>
      <div className="modal-brand">
        <ShieldCheck size={26} aria-hidden="true" />
      </div>
      <h2>{authMode === "login" ? t.login : t.register}</h2>

      <div className="auth-tabs" role="tablist" aria-label="Authentication">
        <button
          type="button"
          role="tab"
          aria-selected={authMode === "login"}
          className={authMode === "login" ? "active" : ""}
          onClick={() => {
            setAuthMode("login");
            setFormError("");
          }}
        >
          {t.login}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={authMode === "register"}
          className={authMode === "register" ? "active" : ""}
          onClick={() => {
            setAuthMode("register");
            setFormError("");
          }}
        >
          {t.register}
        </button>
      </div>

      <form className="auth-form" onSubmit={submitAuth}>
        {authMode === "register" && (
          <div className="form-field">
            <label htmlFor="name">{t.name}</label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              spellCheck={false}
              value={form.name}
              onChange={(event) => setForm((next) => ({ ...next, name: event.target.value }))}
              placeholder={lang === "ka" ? "ანა მაისურაძე" : "John Doe"}
              aria-invalid={formError ? "true" : undefined}
            />
          </div>
        )}
        <div className="form-field">
          <label htmlFor="email">{t.email}</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            value={form.email}
            onChange={(event) => setForm((next) => ({ ...next, email: event.target.value }))}
            placeholder="demo@safpix.app"
            aria-invalid={formError ? "true" : undefined}
            aria-describedby={formError ? "auth-error" : undefined}
          />
        </div>
        <div className="form-field">
          <label htmlFor="password">{t.password}</label>
          <div className="password-input">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete={authMode === "login" ? "current-password" : "new-password"}
              spellCheck={false}
              value={form.password}
              onChange={(event) => setForm((next) => ({ ...next, password: event.target.value }))}
              placeholder="safpix-demo"
              aria-invalid={formError ? "true" : undefined}
              aria-describedby={formError ? "auth-error" : undefined}
            />
            <button
              type="button"
              className="icon-action"
              onClick={() => setShowPassword((show) => !show)}
              aria-label={showPassword ? t.hidePassword : t.showPassword}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>
        {formError && (
          <p className="form-error" id="auth-error">
            {formError}
          </p>
        )}
        <button className="form-submit" type="submit">
          {authMode === "login" ? t.loginBtn : t.registerBtn}
        </button>
        {authMode === "login" && (
          <button className="button button-outline full-width" type="button" onClick={() => loginUser(demoUser)}>
            <WalletCards size={16} aria-hidden="true" />
            {t.demoLogin}
          </button>
        )}
      </form>
    </ModalShell>
  );
}

function SiteDetailsModal({ t, site, close, modalCloseRef }) {
  const labels = {
    reputation: t.reputation,
    domain: t.domain,
    phishing: t.phishing,
    community: t.community,
  };

  return (
    <ModalShell close={close} label={t.details} modalCloseRef={modalCloseRef} t={t}>
      <div className="details-head">
        <div className={site.tags.includes("warning") ? "modal-brand danger-brand" : "modal-brand"}>
          {site.tags.includes("warning") ? <AlertTriangle size={26} /> : <ShieldCheck size={26} />}
        </div>
        <div>
          <h2>{site.name}</h2>
          <a href={`https://${site.url.replace(/^https?:\/\//, "")}`} target="_blank" rel="noreferrer">
            {site.url} <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="detail-score">
        <strong>{site.score}</strong>
        <span>{t.trustScore}</span>
      </div>
      <div className="signal-list">
        {site.signals.map((signal) => {
          const value = signal.key === "phishing" ? 100 - signal.value : signal.value;
          return (
            <div className="signal-row" key={signal.key}>
              <div>
                <span>{labels[signal.key]}</span>
                <strong>{value}%</strong>
              </div>
              <i>
                <b style={{ width: `${value}%` }} />
              </i>
            </div>
          );
        })}
      </div>
      <div className="proof-line">
        <Database size={16} aria-hidden="true" />
        <span>{t.chain}</span>
        <code>{site.proof}</code>
      </div>
    </ModalShell>
  );
}

function ReportModal({ t, site, reportText, setReportText, submitReport, close, modalCloseRef }) {
  return (
    <ModalShell close={close} label={t.reportSite} modalCloseRef={modalCloseRef} t={t}>
      <div className="modal-brand danger-brand">
        <FileWarning size={26} aria-hidden="true" />
      </div>
      <h2>{t.reportSite}</h2>
      <p className="modal-subtitle">{site.name} · {site.url}</p>
      <form className="auth-form" onSubmit={submitReport}>
        <div className="form-field">
          <label htmlFor="report-reason">{t.reportReason}</label>
          <textarea
            id="report-reason"
            value={reportText}
            onChange={(event) => setReportText(event.target.value)}
            placeholder={t.reportPlaceholder}
            rows={4}
          />
        </div>
        <button className="form-submit" type="submit">
          <FileWarning size={16} aria-hidden="true" />
          {t.submitReport}
        </button>
      </form>
    </ModalShell>
  );
}

function ModalShell({ children, close, label, modalCloseRef, t }) {
  return (
    <div className="modal-overlay" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && close()}>
      <section className="modal" role="dialog" aria-modal="true" aria-label={label}>
        <button className="modal-close" type="button" onClick={close} aria-label={t.close} ref={modalCloseRef}>
          <X size={18} aria-hidden="true" />
        </button>
        {children}
      </section>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
