"use client";

import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  BookOpen,
  Activity,
  FileText,
  Calendar,
  Heart,
  Wallet,
  Award,
  Map,
  MessageSquare,
  Bot,
  Bell,
  Sun,
  Moon,
  Search,
  Plus,
  Trash2,
  User,
  Shield,
  Send,
  Download,
  AlertTriangle,
  Clock,
  Menu,
  X,
  CheckSquare,
  CloudSun
} from "lucide-react";

// Mock Initial Data for LocalStorage
const INITIAL_FITNESS_LOGS = [
  { id: 1, date: "2026-07-10", run: 14.5, pushups: 48, situps: 52, pullups: 12, score: 82 },
  { id: 2, date: "2026-07-15", run: 13.8, pushups: 55, situps: 56, pullups: 14, score: 89 },
];

const INITIAL_EXPENSES = [
  { id: 1, name: "Konsumsi Kantin", amount: 150000, date: "2026-07-18" },
  { id: 2, name: "Iuran Satuan", amount: 50000, date: "2026-07-19" },
];

const INITIAL_FORUM_POSTS = [
  {
    id: 1,
    author: "Lettu Inf Budianto",
    role: "Pelatih",
    content: "Mohon izin mengingatkan, besok pagi pukul 06.00 WIB akan dilaksanakan samapta berkala di Lapangan Udara Satuan.",
    date: "2026-07-20 09:30",
    replies: [
      { author: "Sertu Danang", content: "Siap, laksanakan komandan!", date: "2026-07-20 09:35" }
    ]
  },
  {
    id: 2,
    author: "Kopda Saputra",
    role: "Personel",
    content: "Ada yang tahu jadwal piket terbaru untuk Kompi B minggu ini? Di papan pengumuman belum terupdate.",
    date: "2026-07-20 11:15",
    replies: []
  }
];

export default function ArmyHubPortal() {
  // Theme & Layout States
  const [darkMode, setDarkMode] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [userRole, setUserRole] = useState("Personel"); // Admin, Komandan, Pelatih, Personel, Tenaga Kesehatan
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Jadwal Latihan Menembak Senjata Ringan besok pukul 07:30", unread: true, time: "5 menit lalu" },
    { id: 2, text: "Medical Check-Up berkala Anda tersisa 3 hari lagi", unread: true, time: "2 jam lalu" },
    { id: 3, text: "Dokumen SOP Patroli Bersama v2 telah diunggah ke Pusat Dokumen", unread: false, time: "1 hari lalu" }
  ]);

  // Modul States
  const [fitnessLogs, setFitnessLogs] = useState(INITIAL_FITNESS_LOGS);
  const [newRun, setNewRun] = useState("");
  const [newPushups, setNewPushups] = useState("");
  const [newSitups, setNewSitups] = useState("");
  const [newPullups, setNewPullups] = useState("");

  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [newExpenseName, setNewExpenseName] = useState("");
  const [newExpenseAmount, setNewExpenseAmount] = useState("");
  const [salaryRank, setSalaryRank] = useState("Sertu");
  const [salaryFamily, setSalaryFamily] = useState(2); // jumlah anak/tanggungan

  // Pusat Pembelajaran / Quiz State
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [certName, setCertName] = useState("");
  const [showCertificate, setShowCertificate] = useState(false);

  // Document Management States
  const [docSearch, setDocSearch] = useState("");
  const [selectedDocCategory, setSelectedDocCategory] = useState("Semua");

  // Map State
  const [selectedMapBuilding, setSelectedMapBuilding] = useState<string | null>(null);

  // Forum State
  const [forumPosts, setForumPosts] = useState(INITIAL_FORUM_POSTS);
  const [newPostContent, setNewPostContent] = useState("");
  const [replyContents, setReplyContents] = useState<Record<number, string>>({});

  // AI Assistant State
  const [aiInput, setAiInput] = useState("");
  const [aiChat, setAiChat] = useState([
    { role: "assistant", text: "Siap! Saya AI Assistant ArmyHub. Tanyakan tentang SOP, regulasi latihan, syarat kenaikan pangkat, atau ringkasan dokumen militer." }
  ]);

  // Load / Save LocalStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedFitness = localStorage.getItem("army_fitness");
      if (storedFitness) setFitnessLogs(JSON.parse(storedFitness));

      const storedExpenses = localStorage.getItem("army_expenses");
      if (storedExpenses) setExpenses(JSON.parse(storedExpenses));

      const storedForum = localStorage.getItem("army_forum");
      if (storedForum) setForumPosts(JSON.parse(storedForum));

      const storedTheme = localStorage.getItem("army_theme");
      if (storedTheme) {
        setDarkMode(storedTheme === "dark");
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("army_fitness", JSON.stringify(fitnessLogs));
  }, [fitnessLogs]);

  useEffect(() => {
    localStorage.setItem("army_expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem("army_forum", JSON.stringify(forumPosts));
  }, [forumPosts]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("army_theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("army_theme", "light");
    }
  }, [darkMode]);

  // Ranks configuration for Salary Calculator
  const RANKS_DATA: Record<string, { base: number; allowance: number }> = {
    Prada: { base: 1800000, allowance: 800000 },
    Pratu: { base: 1900000, allowance: 850000 },
    Sertu: { base: 2600000, allowance: 1200000 },
    Serka: { base: 2800000, allowance: 1300000 },
    Letda: { base: 3200000, allowance: 1800000 },
    Lettu: { base: 3500000, allowance: 2000000 },
    Mayor: { base: 4200000, allowance: 2500000 },
    Kolonel: { base: 5400000, allowance: 3800000 },
    Jenderal: { base: 6500000, allowance: 5500000 },
  };

  // SOP / PDF Mock Documents
  const MOCK_DOCUMENTS = [
    { id: 1, title: "SOP Patroli Wilayah Perbatasan", category: "SOP", size: "2.4 MB", date: "2026-05-12" },
    { id: 2, title: "Undang-Undang Disiplin Militer No. 26", category: "Regulasi", size: "4.1 MB", date: "2026-02-28" },
    { id: 3, title: "Buku Saku Pembinaan Jasmani Militer", category: "Buku Saku", size: "1.8 MB", date: "2026-06-15" },
    { id: 4, title: "SOP Pengamanan Instalasi Vital Satuan", category: "SOP", size: "3.2 MB", date: "2026-07-01" },
    { id: 5, title: "Surat Telegram Pemberitahuan Samapta Berkala", category: "Surat Dinas", size: "850 KB", date: "2026-07-18" },
  ];

  // Quiz Questions
  const QUIZ_QUESTIONS = [
    {
      id: 1,
      q: "Berapa jarak standar minimal tes lari Samapta A bagi prajurit TNI?",
      options: ["2.400 Meter", "3.200 Meter", "4.000 Meter", "12 Menit Bebas"],
      answer: 1 // 3.200 Meter (or standard 12 min run, TNI uses 3200m or 12 min depending on division - 3200m is now standard for many Samapta tests)
    },
    {
      id: 2,
      q: "Manakah di bawah ini yang merupakan tindakan pertama dalam pertolongan korban patah tulang?",
      options: ["Meluruskan paksa tulang", "Memasang bidai/spalk pembatas gerak", "Mengoleskan balsam hangat", "Langsung memijat area cedera"],
      answer: 1
    },
    {
      id: 3,
      q: "Menurut SOP Patroli, berapa jumlah minimal personel dalam satu regu patroli jalan kaki?",
      options: ["3 Orang", "5 Orang", "10 Orang", "12 Orang"],
      answer: 2
    },
    {
      id: 4,
      q: "Dokumen militer berkode Rahasia (R) harus disimpan di dalam...",
      options: ["Meja kerja biasa tanpa kunci", "Lemari besi terkunci dengan sistem audit log/akses terbatas", "Google Drive pribadi", "Flashdisk umum"],
      answer: 1
    },
    {
      id: 5,
      q: "Berapa lama masa berlaku pemeriksaan kesehatan berkala (Medical Check-Up) prajurit?",
      options: ["3 Bulan", "6 Bulan", "1 Tahun", "2 Tahun"],
      answer: 2
    }
  ];

  // Map buildings details
  const MAP_BUILDINGS: Record<string, { title: string; desc: string; pic: string; status: string }> = {
    kantor: { title: "Gedung Makodim / Kantor Utama", desc: "Pusat komando satuan, administrasi staf, dan ruang komandan.", pic: "Mayor Inf Hariyanto", status: "Aktif - Jam Operasional 07:00-16:00" },
    klinik: { title: "Pos Kesehatan Satuan (Klinik)", desc: "Klinik internal untuk penanganan medis awal, konsultasi dokter militer, dan MCU.", pic: "Lettu Ckm dr. Rian", status: "24 Jam Siaga UGD" },
    gudang: { title: "Gudang Logistik & Material", desc: "Tempat penyimpanan logistik satuan, perlengkapan dinas, tenda, dan ransum.", pic: "Peltu Warsito", status: "Akses Terbatas - Butuh Izin Staf Log" },
    aula: { title: "Aula Serbaguna Jenderal Sudirman", desc: "Gedung pertemuan utama untuk pengarahan komandan, upacara indoor, dan acara sosial.", pic: "Sertu Budi", status: "Tersedia untuk Reservasi" },
    lapangan: { title: "Lapangan Upacara & Samapta", desc: "Area terbuka untuk apel satuan, latihan fisik, lari 3.200 meter, dan olahraga volley/bola.", pic: "Serka Doni", status: "Terbuka - Digunakan tiap pagi/sore" },
    kantin: { title: "Koperasi & Kantin Satuan", desc: "Kantin makan, mini market kebutuhan harian prajurit, dan tempat istirahat.", pic: "Ibu Indah", status: "Buka 07:00 - 18:00" }
  };

  // Add Fitness Log
  const handleAddFitness = (e: React.FormEvent) => {
    e.preventDefault();
    const runNum = parseFloat(newRun);
    const pushupsNum = parseInt(newPushups);
    const situpsNum = parseInt(newSitups);
    const pullupsNum = parseInt(newPullups);

    if (isNaN(runNum) || isNaN(pushupsNum) || isNaN(situpsNum) || isNaN(pullupsNum)) return;

    // Calculate mock score
    // 12 min or 3200m score logic (lower run time = higher score, more reps = higher score)
    const runScore = Math.max(0, Math.min(100, Math.round(100 - (runNum - 12) * 8)));
    const pushupScore = Math.min(100, pushupsNum * 1.8);
    const situpScore = Math.min(100, situpsNum * 1.8);
    const pullupScore = Math.min(100, pullupsNum * 7);
    const totalScore = Math.round((runScore + pushupScore + situpScore + pullupScore) / 4);

    const newLog = {
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
      run: runNum,
      pushups: pushupsNum,
      situps: situpsNum,
      pullups: pullupsNum,
      score: totalScore
    };

    setFitnessLogs([...fitnessLogs, newLog]);
    setNewRun("");
    setNewPushups("");
    setNewSitups("");
    setNewPullups("");
  };

  // Delete Fitness Log
  const handleDeleteFitness = (id: number) => {
    setFitnessLogs(fitnessLogs.filter(log => log.id !== id));
  };

  // Add Expense
  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(newExpenseAmount);
    if (!newExpenseName || isNaN(amt)) return;

    const newExp = {
      id: Date.now(),
      name: newExpenseName,
      amount: amt,
      date: new Date().toISOString().split("T")[0]
    };

    setExpenses([...expenses, newExp]);
    setNewExpenseName("");
    setNewExpenseAmount("");
  };

  // Delete Expense
  const handleDeleteExpense = (id: number) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  // Calculate Salary
  const getSalaryDetails = () => {
    const rankInfo = RANKS_DATA[salaryRank] || { base: 2000000, allowance: 1000000 };
    const childAllowance = salaryFamily * 150000;
    const totalSalary = rankInfo.base + rankInfo.allowance + childAllowance;
    return {
      base: rankInfo.base,
      allowance: rankInfo.allowance,
      child: childAllowance,
      total: totalSalary
    };
  };

  // Quiz submission
  const handleQuizAnswer = (qId: number, optIdx: number) => {
    setQuizAnswers({ ...quizAnswers, [qId]: optIdx });
  };

  const handleQuizSubmit = () => {
    let score = 0;
    QUIZ_QUESTIONS.forEach(q => {
      if (quizAnswers[q.id] === q.answer) {
        score += 20; // 5 questions, 20 points each
      }
    });
    setQuizScore(score);
    setQuizSubmitted(true);
  };

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setQuizScore(null);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setShowCertificate(false);
  };

  // Forum interactions
  const handleAddForumPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    const newPost = {
      id: Date.now(),
      author: userRole === "Komandan" ? "Letkol Inf Suhartono (Dandim)" : userRole === "Pelatih" ? "Mayor Inf Hariyanto" : "Pratu Riski",
      role: userRole,
      content: newPostContent,
      date: new Date().toISOString().slice(0, 16).replace("T", " "),
      replies: []
    };

    setForumPosts([newPost, ...forumPosts]);
    setNewPostContent("");
  };

  const handleAddReply = (postId: number) => {
    const replyTxt = replyContents[postId];
    if (!replyTxt || !replyTxt.trim()) return;

    const updated = forumPosts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          replies: [
            ...post.replies,
            {
              author: userRole === "Komandan" ? "Letkol Inf Suhartono (Dandim)" : userRole === "Pelatih" ? "Mayor Inf Hariyanto" : "Pratu Riski",
              content: replyTxt,
              date: new Date().toISOString().slice(0, 16).replace("T", " ")
            }
          ]
        };
      }
      return post;
    });

    setForumPosts(updated);
    setReplyContents({ ...replyContents, [postId]: "" });
  };

  // Local AI assistant response simulation
  const handleAISend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    const userMessage = { role: "user", text: aiInput };
    setAiChat(prev => [...prev, userMessage]);
    setAiInput("");

    // Simulate thinking
    setTimeout(() => {
      let responseText = "";
      const textLower = userMessage.text.toLowerCase();

      if (textLower.includes("sop") || textLower.includes("prosedur") || textLower.includes("patroli")) {
        responseText = "Berdasarkan SOP No. 12/Patroli/2026: Setiap regu patroli wilayah wajib membawa ransum operasional 3 hari, peta topografi sektor, radio transceiver VHF berenkripsi, serta melakukan checkpoint laporan via satelit setiap 4 jam sekali ke pos komando pusat.";
      } else if (textLower.includes("pangkat") || textLower.includes("naik pangkat") || textLower.includes("karier")) {
        responseText = "Persyaratan Kenaikan Pangkat Reguler (KP) bagi personel bintara/tamtama meliputi: 1) Masa Dinas Perwira/Bintara/Tamtama memenuhi standar minimal, 2) Nilai samapta jasmani minimal 70, 3) Rekomendasi bebas catatan pelanggaran hukum dari POM dan Ankum, 4) Lulus seleksi administrasi dan kesehatan berkala.";
      } else if (textLower.includes("samapta") || textLower.includes("fisik") || textLower.includes("lari") || textLower.includes("push-up")) {
        responseText = "Untuk memaksimalkan nilai Tes Samapta B (Push-up, Sit-up, Pull-up selama 1 menit): Lakukan latihan interval 3 kali seminggu. Lari jarak jauh 5 km untuk melatih stamina kardio aerobik lari 3.200 meter, lalu kombinasikan dengan calisthenics harian berpola piramida.";
      } else if (textLower.includes("kesehatan") || textLower.includes("vaksin") || textLower.includes("mcu")) {
        responseText = "Jadwal pemeriksaan kesehatan berkala (MCU) wajib diikuti setiap satu tahun sekali. Vaksin booster difteri dan hepatitis terbaru dijadwalkan pada hari Jumat minggu pertama setiap bulan di Poskes Kodim.";
      } else {
        responseText = "Siap! Laporan diterima. Saya dapat membantu mencari dokumen SOP, menerangkan regulasi cuti tahunan prajurit, menjelaskan skema tes kesamaptaan jasmani, atau menghitung tunjangan pensiun. Silakan masukkan kata kunci yang lebih spesifik.";
      }

      setAiChat(prev => [...prev, { role: "assistant", text: responseText }]);
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
      
      {/* SIDEBAR */}
      <aside className={`fixed md:sticky top-0 left-0 h-screen z-50 w-72 bg-gradient-to-b from-[#162717] to-[#0b130c] text-white flex flex-col justify-between border-r border-[#223f24] transition-transform duration-300 transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
        <div>
          {/* Logo Brand */}
          <div className="p-6 border-b border-[#223f24] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-army-lime to-army-green flex items-center justify-center shadow-lg shadow-army-lime/10">
                <Shield className="w-6 h-6 text-[#122213]" />
              </div>
              <div>
                <h1 className="font-extrabold text-xl tracking-wider text-army-lime font-outfit">ARMYHUB</h1>
                <p className="text-[10px] text-army-light/80 tracking-widest uppercase">Portal Digital Prajurit</p>
              </div>
            </div>
            <button id="close-sidebar-btn" className="md:hidden p-1 text-army-light hover:text-white" onClick={() => setSidebarOpen(false)}>
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="p-4 space-y-1">
            {[
              { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
              { id: "pembelajaran", label: "Pusat Pembelajaran", icon: BookOpen },
              { id: "kebugaran", label: "Tes Kebugaran", icon: Activity },
              { id: "dokumen", label: "Manajemen Dokumen", icon: FileText },
              { id: "jadwal", label: "Jadwal & Piket", icon: Calendar },
              { id: "kesehatan", label: "Kesehatan", icon: Heart },
              { id: "keuangan", label: "Keuangan Pribadi", icon: Wallet },
              { id: "karier", label: "Pengembangan Karier", icon: Award },
              { id: "peta", label: "Peta Lokasi Internal", icon: Map },
              { id: "forum", label: "Forum Internal", icon: MessageSquare },
            ].map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (window.innerWidth < 768) setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium tracking-wide transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-army-green to-army-olive/80 text-army-lime border-l-4 border-army-lime shadow-md shadow-army-green/10"
                      : "text-army-light hover:bg-[#1e3420] hover:text-white"
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Sidebar */}
        <div className="p-4 border-t border-[#223f24] space-y-3">
          {/* Quick AI Assistant Trigger */}
          <button
            id="nav-link-ai"
            onClick={() => {
              setActiveTab("ai-assistant");
              if (window.innerWidth < 768) setSidebarOpen(false);
            }}
            className={`w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-bold uppercase tracking-wider border transition-all ${
              activeTab === "ai-assistant"
                ? "bg-army-lime text-black border-army-lime shadow-lg shadow-army-lime/20"
                : "border-army-green/50 text-army-lime hover:bg-army-lime hover:text-black"
            }`}
          >
            <Bot className="w-4 h-4" />
            AI Assistant
          </button>

          {/* User Badge */}
          <div className="flex items-center gap-3 p-2 bg-[#101d11] rounded-lg border border-[#223f24]/50">
            <div className="w-9 h-9 rounded-full bg-army-green flex items-center justify-center text-army-lime text-sm font-bold">
              {userRole.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold truncate text-white">Sertu Danang S.</p>
              <p className="text-[10px] text-army-light/80 truncate">Role: <span className="text-army-lime font-mono">{userRole}</span></p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <main className="flex-1 flex flex-col min-h-screen overflow-y-auto">
        
        {/* HEADER */}
        <header className="sticky top-0 z-40 bg-[var(--card)] border-b border-[var(--border)] px-6 py-4 flex items-center justify-between shadow-sm transition-colors duration-300">
          <div className="flex items-center gap-3">
            <button id="menu-toggle-btn" className="md:hidden p-2 rounded-lg hover:bg-[var(--muted)] text-[var(--foreground)]" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h2 className="text-lg font-bold tracking-tight text-[var(--foreground)] uppercase font-outfit">
                {activeTab === "ai-assistant" ? "AI Assistant Militer" : activeTab.replace("-", " ")}
              </h2>
              <p className="text-xs text-[var(--muted-foreground)] hidden sm:block">Portal Manajemen Utama Komando Distrik</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Role switcher simulation */}
            <div className="flex items-center gap-2 bg-[var(--muted)] px-3 py-1.5 rounded-lg border border-[var(--border)]">
              <User className="w-4 h-4 text-army-green" />
              <select
                id="role-select"
                value={userRole}
                onChange={(e) => setUserRole(e.target.value)}
                className="bg-transparent text-xs font-semibold focus:outline-none cursor-pointer text-[var(--foreground)]"
              >
                <option value="Personel" className="bg-[var(--card)]">Prajurit (Personel)</option>
                <option value="Pelatih" className="bg-[var(--card)]">Pelatih</option>
                <option value="Komandan" className="bg-[var(--card)]">Komandan</option>
                <option value="Tenaga Kesehatan" className="bg-[var(--card)]">Tenaga Medis</option>
                <option value="Admin" className="bg-[var(--card)]">Administrator</option>
              </select>
            </div>

            {/* Dark Mode toggle */}
            <button
              id="theme-toggle-btn"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-[var(--muted)] hover:bg-[var(--border)] text-[var(--foreground)] transition-colors"
              title="Ganti Tema"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-950" />}
            </button>

            {/* Notification Center */}
            <div className="relative">
              <button
                id="notif-center-btn"
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-lg bg-[var(--muted)] hover:bg-[var(--border)] text-[var(--foreground)] relative transition-colors"
              >
                <Bell className="w-4 h-4" />
                {notifications.some(n => n.unread) && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-600 rounded-full animate-ping" />
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 rounded-xl bg-[var(--card)] border border-[var(--border)] shadow-xl overflow-hidden z-50 glass-panel">
                  <div className="p-4 border-b border-[var(--border)] bg-army-green/10 flex justify-between items-center">
                    <span className="text-sm font-bold text-[var(--foreground)]">Notifikasi Satuan</span>
                    <button
                      className="text-xs text-army-green hover:underline font-bold"
                      onClick={() => setNotifications(notifications.map(n => ({ ...n, unread: false })))}
                    >
                      Tandai semua dibaca
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-[var(--border)]">
                    {notifications.map(n => (
                      <div key={n.id} className={`p-4 hover:bg-[var(--muted)] transition-colors ${n.unread ? "bg-army-green/5" : ""}`}>
                        <div className="flex gap-2">
                          <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.unread ? "bg-army-lime" : "bg-transparent"}`} />
                          <div>
                            <p className="text-xs text-[var(--foreground)] leading-relaxed">{n.text}</p>
                            <span className="text-[10px] text-[var(--muted-foreground)] block mt-1">{n.time}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* CONTENT VIEWPORT */}
        <div className="flex-1 p-6 space-y-6">

          {/* 1. DASHBOARD */}
          {activeTab === "dashboard" && (
            <div className="space-y-6 animate-fade-in">
              {/* Header Hero Banner */}
              <div className="p-8 rounded-2xl bg-gradient-to-br from-[#1c3a1e] to-[#0c180d] text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl border border-army-green/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-army-lime/5 rounded-full blur-3xl" />
                <div className="space-y-2 z-10">
                  <span className="px-3 py-1 bg-army-lime/20 border border-army-lime/30 text-army-lime rounded-full text-xs font-semibold tracking-wider uppercase">
                    Komando Satuan Aktif
                  </span>
                  <h3 className="text-2xl md:text-3xl font-extrabold font-outfit tracking-wide">Selamat Datang, Prajurit!</h3>
                  <p className="text-sm text-army-light">Semua administrasi, modul pembelajaran, dan samapta kebugaran terpantau aman dan terenkripsi.</p>
                </div>
                <div className="flex gap-3 z-10">
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-center backdrop-blur-sm">
                    <p className="text-[10px] text-army-light uppercase tracking-wider">Samapta Terakhir</p>
                    <p className="text-2xl font-black text-army-lime">89 <span className="text-xs text-white">/100</span></p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-center backdrop-blur-sm">
                    <p className="text-[10px] text-army-light uppercase tracking-wider">Jaga Piket</p>
                    <p className="text-2xl font-black text-army-lime">Kamis</p>
                  </div>
                </div>
              </div>

              {/* Grid 3 Kolom Utama */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Kolom 1: Jadwal & Pengumuman */}
                <div className="space-y-6 lg:col-span-2">
                  {/* Jadwal Kegiatan Harian */}
                  <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                    <div className="flex justify-between items-center border-b border-[var(--border)] pb-3">
                      <h4 className="font-bold flex items-center gap-2 text-army-green dark:text-army-lime">
                        <Clock className="w-5 h-5" />
                        Jadwal Kegiatan Hari Ini
                      </h4>
                      <span className="text-xs font-mono text-[var(--muted-foreground)]">Senin, 20 Juli 2026</span>
                    </div>
                    <div className="space-y-3">
                      {[
                        { time: "05:00 - 05:45", act: "Apel Pagi & Pengecekan Personel", loc: "Lapangan Utama", color: "border-l-4 border-amber-500" },
                        { time: "06:00 - 07:30", act: "Latihan Fisik Mandiri / Samapta A", loc: "Lapangan Upacara", color: "border-l-4 border-army-lime" },
                        { time: "08:00 - 11:30", act: "Pusat Pembelajaran: Pembekalan SOP V2", loc: "Aula Sudirman", color: "border-l-4 border-blue-500" },
                        { time: "13:30 - 15:30", act: "Pemeliharaan Senjata & Logistik Sektor", loc: "Gudang Logistik", color: "border-l-4 border-purple-500" },
                        { time: "16:00 - 16:30", act: "Apel Sore", loc: "Lapangan Utama", color: "border-l-4 border-amber-500" }
                      ].map((j, idx) => (
                        <div key={idx} className={`p-3 bg-[var(--muted)] rounded-lg flex justify-between items-center ${j.color}`}>
                          <div>
                            <p className="text-sm font-bold text-[var(--foreground)]">{j.act}</p>
                            <p className="text-xs text-[var(--muted-foreground)]">{j.loc}</p>
                          </div>
                          <span className="text-xs font-semibold bg-[var(--card)] px-2 py-1 rounded border border-[var(--border)] text-[var(--foreground)]">{j.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Berita Resmi & Pengumuman Satuan */}
                  <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                    <h4 className="font-bold flex items-center gap-2 text-army-green dark:text-army-lime">
                      <AlertTriangle className="w-5 h-5" />
                      Pengumuman Resmi Satuan
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 space-y-2">
                        <span className="px-2 py-0.5 bg-red-500 text-white rounded text-[10px] font-bold uppercase">Penting</span>
                        <p className="text-sm font-bold text-[var(--foreground)]">Pemeriksaan Berkala Kesehatan Semester II</p>
                        <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">
                          Diberitahukan kepada seluruh personel untuk melengkapi berkas administrasi kesehatan sebelum tanggal 25 Juli 2026.
                        </p>
                      </div>
                      <div className="p-4 rounded-xl border border-army-green/20 bg-army-green/5 space-y-2">
                        <span className="px-2 py-0.5 bg-army-green text-white rounded text-[10px] font-bold uppercase">Informasi</span>
                        <p className="text-sm font-bold text-[var(--foreground)]">Pengunggahan Dokumen SOP Terbaru</p>
                        <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">
                          SOP Pembinaan Wilayah Perbatasan v3.1 kini telah tersedia di Pusat Dokumen untuk didownload.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Kolom 2: Cuaca & Kalender Kegiatan */}
                <div className="space-y-6">
                  {/* Informasi Cuaca Base */}
                  <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                    <h4 className="font-bold flex items-center gap-2 text-army-green dark:text-army-lime">
                      <CloudSun className="w-5 h-5" />
                      Cuaca Satuan Hari Ini
                    </h4>
                    <div className="flex items-center justify-between p-4 bg-gradient-to-tr from-army-green/10 to-army-lime/5 rounded-xl border border-army-green/10">
                      <div>
                        <p className="text-3xl font-extrabold text-[var(--foreground)]">29°C</p>
                        <p className="text-sm font-bold text-army-green dark:text-army-lime">Cerah Berawan</p>
                        <p className="text-xs text-[var(--muted-foreground)]">Kelembaban: 72% | Angin: 12 km/h</p>
                      </div>
                      <CloudSun className="w-16 h-16 text-yellow-500 animate-pulse" />
                    </div>
                    <div className="p-3 bg-[var(--muted)] rounded-lg text-xs leading-relaxed text-[var(--muted-foreground)]">
                      💡 **Rekomendasi Pelatih:** Kondisi sangat ideal untuk latihan lari luar ruangan (Samapta A) sore ini pukul 16:30.
                    </div>
                  </div>

                  {/* Kalender Kegiatan Ringkas */}
                  <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                    <h4 className="font-bold flex items-center gap-2 text-army-green dark:text-army-lime">
                      <Calendar className="w-5 h-5" />
                      Kalender Terdekat
                    </h4>
                    <div className="space-y-3">
                      {[
                        { day: "22", month: "JUL", title: "Ujian Teori SOP", type: "Pembelajaran" },
                        { day: "25", month: "JUL", title: "Apel Kehormatan Satuan", type: "Upacara" },
                        { day: "28", month: "JUL", title: "MCU Rutin Triwulan III", type: "Kesehatan" },
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-2.5 rounded-lg hover:bg-[var(--muted)] transition-colors">
                          <div className="w-12 h-12 bg-army-green/10 text-army-green dark:text-army-lime dark:bg-army-green/20 rounded-xl flex flex-col items-center justify-center font-mono">
                            <span className="text-xs font-bold leading-none">{item.day}</span>
                            <span className="text-[10px] uppercase font-black tracking-wide">{item.month}</span>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-[var(--foreground)]">{item.title}</p>
                            <span className="text-[10px] bg-[var(--muted)] px-2 py-0.5 rounded border border-[var(--border)] text-[var(--muted-foreground)]">{item.type}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* 2. PUSAT PEMBELAJARAN */}
          {activeTab === "pembelajaran" && (
            <div className="space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Modul Pembelajaran */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                    <h3 className="text-xl font-bold font-outfit text-army-green dark:text-army-lime">Daftar Modul Pelatihan</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { title: "Dasar Pertolongan Medis (P3K)", type: "Video & E-Book", length: "45 Menit", level: "Dasar" },
                        { title: "Protokol Komunikasi Radio Taktis", type: "E-Book & SOP", length: "30 Menit", level: "Menengah" },
                        { title: "Navigasi Darat & Analisis Peta", type: "Video & Kuis", length: "60 Menit", level: "Lanjutan" },
                        { title: "Tata Tertib Disiplin Militer", type: "SOP & Regulasi", length: "40 Menit", level: "Dasar" },
                      ].map((m, idx) => (
                        <div key={idx} className="p-4 rounded-xl border border-[var(--border)] bg-[var(--muted)] hover:border-army-green/30 transition-all flex flex-col justify-between space-y-3">
                          <div>
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-[10px] bg-army-green/15 text-army-green dark:text-army-lime px-2.5 py-0.5 rounded-full font-bold">{m.level}</span>
                              <span className="text-xs text-[var(--muted-foreground)] font-mono">{m.length}</span>
                            </div>
                            <h4 className="text-sm font-bold text-[var(--foreground)]">{m.title}</h4>
                            <p className="text-xs text-[var(--muted-foreground)] mt-1">{m.type}</p>
                          </div>
                          <button className="w-full text-center py-2 bg-army-green hover:bg-army-olive text-white rounded-lg text-xs font-semibold transition-all">
                            Mulai Belajar
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Simulator Video */}
                  <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                    <h3 className="text-xl font-bold font-outfit text-army-green dark:text-army-lime">Video Pembelajaran Simulator</h3>
                    <div className="relative aspect-video rounded-xl bg-black overflow-hidden flex items-center justify-center group border border-army-green/30">
                      <div className="absolute inset-0 bg-cover bg-center opacity-60" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=600')" }}></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6 text-white">
                        <span className="text-xs font-mono text-army-lime mb-1">DURASI: 14:22</span>
                        <h4 className="font-extrabold text-lg">Teknik Navigasi & Membaca Kompas Prisma</h4>
                        <p className="text-xs text-slate-300">Modul Resmi Pusat Pendidikan TNI AD</p>
                      </div>
                      <button className="relative z-10 w-16 h-16 rounded-full bg-army-lime hover:scale-105 active:scale-95 text-[#122213] flex items-center justify-center font-bold shadow-lg shadow-army-lime/30 transition-all">
                        ▶
                      </button>
                    </div>
                  </div>
                </div>

                {/* Kuis & Sertifikat */}
                <div className="space-y-6">
                  <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                    <h3 className="text-xl font-bold font-outfit text-army-green dark:text-army-lime flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      Kuis Sertifikasi
                    </h3>
                    <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">
                      Selesaikan kuis 5 pertanyaan seputar SOP dan taktis militer dasar untuk mendapatkan Sertifikat Digital Satuan.
                    </p>

                    {!quizStarted ? (
                      <button
                        id="start-quiz-btn"
                        onClick={handleStartQuiz}
                        className="w-full py-3 bg-army-green hover:bg-army-olive text-white dark:bg-army-lime dark:text-black font-bold rounded-xl text-sm transition-all"
                      >
                        Mulai Ujian Kuis
                      </button>
                    ) : (
                      <div className="space-y-5">
                        {QUIZ_QUESTIONS.map((q, qIdx) => (
                          <div key={q.id} className="p-3 rounded-lg border border-[var(--border)] bg-[var(--muted)] space-y-2">
                            <p className="text-xs font-bold text-[var(--foreground)]">{qIdx + 1}. {q.q}</p>
                            <div className="space-y-1.5">
                              {q.options.map((opt, optIdx) => (
                                <label key={optIdx} className="flex items-center gap-2 text-xs p-1.5 rounded hover:bg-army-green/10 cursor-pointer text-[var(--foreground)]">
                                  <input
                                    type="radio"
                                    name={`q-${q.id}`}
                                    checked={quizAnswers[q.id] === optIdx}
                                    onChange={() => handleQuizAnswer(q.id, optIdx)}
                                    disabled={quizSubmitted}
                                    className="accent-army-green"
                                  />
                                  <span>{opt}</span>
                                </label>
                              ))}
                            </div>
                          </div>
                        ))}

                        {!quizSubmitted ? (
                          <button
                            id="submit-quiz-btn"
                            onClick={handleQuizSubmit}
                            className="w-full py-2.5 bg-army-green hover:bg-army-olive text-white font-bold rounded-xl text-xs"
                          >
                            Kirim Jawaban
                          </button>
                        ) : (
                          <div className="space-y-3">
                            <div className="p-3 rounded-lg bg-army-green/10 text-center border border-army-green/20">
                              <p className="text-xs text-[var(--foreground)]">Skor Anda:</p>
                              <p className="text-3xl font-black text-army-green dark:text-army-lime">{quizScore} / 100</p>
                              {quizScore !== null && quizScore >= 80 ? (
                                <p className="text-[10px] text-green-600 font-bold uppercase mt-1">Lulus Kualifikasi!</p>
                              ) : (
                                <p className="text-[10px] text-red-500 font-bold uppercase mt-1">Belum Lulus (Min. 80)</p>
                              )}
                            </div>

                            {quizScore !== null && quizScore >= 80 && (
                              <div className="space-y-2">
                                <input
                                  type="text"
                                  placeholder="Masukkan Nama Lengkap Anda"
                                  value={certName}
                                  onChange={(e) => setCertName(e.target.value)}
                                  className="w-full px-3 py-2 text-xs rounded-lg border border-[var(--border)] bg-[var(--card)] focus:outline-none focus:ring-1 focus:ring-army-green"
                                />
                                <button
                                  id="view-cert-btn"
                                  onClick={() => setShowCertificate(true)}
                                  disabled={!certName}
                                  className="w-full py-2 bg-gradient-to-r from-army-green to-army-olive text-white font-bold rounded-xl text-xs disabled:opacity-50"
                                >
                                  Tampilkan Sertifikat
                                </button>
                              </div>
                            )}

                            <button onClick={handleStartQuiz} className="w-full py-2 border border-army-green text-army-green hover:bg-army-green/10 rounded-xl text-xs font-semibold">
                              Ulangi Ujian
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

              </div>

              {/* MODAL SERTIFIKAT DENGAN STYLE MILITER PREMIUM */}
              {showCertificate && (
                <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
                  <div className="relative w-full max-w-2xl bg-stone-100 dark:bg-stone-900 border-8 border-double border-army-green p-8 text-center text-stone-800 dark:text-stone-100 rounded-lg shadow-2xl flex flex-col justify-between min-h-[400px]">
                    <button className="absolute top-2 right-2 text-stone-500 hover:text-black dark:hover:text-white" onClick={() => setShowCertificate(false)}>
                      <X className="w-6 h-6" />
                    </button>
                    
                    <div className="space-y-2">
                      <h4 className="font-extrabold text-2xl tracking-widest uppercase font-mono text-army-green">SERTIFIKAT KELULUSAN</h4>
                      <p className="text-xs uppercase tracking-widest text-stone-500">Kualifikasi Pengetahuan Militer Terpadu</p>
                      <div className="w-24 h-1 bg-army-green mx-auto my-3" />
                    </div>

                    <div className="my-8 space-y-4">
                      <p className="text-sm italic">Sertifikat ini secara resmi diberikan kepada:</p>
                      <p className="text-3xl font-extrabold tracking-wide font-outfit text-stone-950 dark:text-white underline">{certName}</p>
                      <p className="text-sm leading-relaxed max-w-md mx-auto">
                        Telah berhasil menyelesaikan Ujian Teori SOP dan Pembekalan Disiplin Militer Mandiri dengan hasil memuaskan dan dinyatakan <strong>LULUS KUALIFIKASI</strong>.
                      </p>
                    </div>

                    <div className="flex justify-between items-end border-t border-stone-300 dark:border-stone-700 pt-6">
                      <div className="text-left font-mono text-[10px] text-stone-500">
                        <p>ID SERTIFIKAT: AH-2026-{Math.floor(Math.random() * 90000) + 10000}</p>
                        <p>TANGGAL: 20 JULI 2026</p>
                      </div>
                      <div className="text-center font-mono">
                        <div className="w-32 border-b border-stone-800 dark:border-stone-200 mx-auto my-1" />
                        <p className="text-[9px] uppercase tracking-wider font-bold">KOMANDO LATIHAN SATUAN</p>
                        <p className="text-[8px] text-stone-500">ARMYHUB DIGITAL VERIFIED</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 3. TES KEBUGARAN */}
          {activeTab === "kebugaran" && (
            <div className="space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Logger Input */}
                <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                  <h3 className="text-xl font-bold font-outfit text-army-green dark:text-army-lime">Input Hasil Latihan</h3>
                  
                  <form onSubmit={handleAddFitness} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold block text-[var(--foreground)]">Waktu Lari 3.200m (Menit)</label>
                      <input
                        type="number"
                        step="0.01"
                        placeholder="Contoh: 14.25"
                        value={newRun}
                        onChange={(e) => setNewRun(e.target.value)}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-army-green"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold block text-[var(--foreground)]">Jumlah Push-Up (1 Menit)</label>
                      <input
                        type="number"
                        placeholder="Contoh: 50"
                        value={newPushups}
                        onChange={(e) => setNewPushups(e.target.value)}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-army-green"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold block text-[var(--foreground)]">Jumlah Sit-Up (1 Menit)</label>
                      <input
                        type="number"
                        placeholder="Contoh: 55"
                        value={newSitups}
                        onChange={(e) => setNewSitups(e.target.value)}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-army-green"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold block text-[var(--foreground)]">Jumlah Pull-Up (1 Menit)</label>
                      <input
                        type="number"
                        placeholder="Contoh: 12"
                        value={newPullups}
                        onChange={(e) => setNewPullups(e.target.value)}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-army-green"
                        required
                      />
                    </div>
                    <button type="submit" className="w-full py-2.5 bg-army-green hover:bg-army-olive text-white font-bold rounded-xl text-sm transition-all shadow-md">
                      Simpan & Hitung Nilai
                    </button>
                  </form>

                  <div className="p-3.5 bg-army-green/10 rounded-lg text-xs leading-relaxed text-[var(--foreground)] border border-army-green/20">
                    ℹ️ **Standard Penilaian:** Nilai kelulusan Samapta Jasmani rata-rata minimal adalah **70**. Latihan rutin dapat meningkatkan stamina kardio.
                  </div>
                </div>

                {/* Riwayat & Grafik */}
                <div className="lg:col-span-2 space-y-6">
                  
                  {/* Grafik Sederhana SVG */}
                  <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-xl font-bold font-outfit text-army-green dark:text-army-lime">Grafik Perkembangan Samapta</h3>
                      <span className="text-xs bg-army-green/10 text-army-green dark:text-army-lime px-2 py-0.5 rounded font-semibold">Skor 100 Skala</span>
                    </div>
                    
                    {/* SVG Chart */}
                    <div className="h-56 w-full bg-[var(--muted)] rounded-xl p-4 relative flex flex-col justify-between border border-[var(--border)]">
                      <div className="flex-1 flex items-end justify-between px-8 relative">
                        {/* Grid lines */}
                        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">
                          <div className="border-b border-[var(--foreground)] w-full" />
                          <div className="border-b border-[var(--foreground)] w-full" />
                          <div className="border-b border-[var(--foreground)] w-full" />
                        </div>

                        {/* Bars / Points */}
                        {fitnessLogs.map((log, index) => {
                          const heightPct = `${log.score}%`;
                          return (
                            <div key={log.id} className="flex flex-col items-center gap-2 group z-10">
                              <div className="text-[10px] font-bold text-army-green dark:text-army-lime bg-[var(--card)] px-1.5 py-0.5 rounded shadow-sm border border-[var(--border)] opacity-0 group-hover:opacity-100 transition-opacity">
                                Skor: {log.score}
                              </div>
                              <div
                                style={{ height: heightPct }}
                                className="w-16 bg-gradient-to-t from-army-green to-army-lime hover:to-army-light rounded-t-lg transition-all duration-500 shadow-md shadow-army-green/20 relative"
                              >
                                <span className="absolute inset-x-0 bottom-2 text-[10px] font-black text-center text-black">
                                  {log.score}
                                </span>
                              </div>
                              <span className="text-[10px] font-mono text-[var(--muted-foreground)]">{log.date}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Riwayat Data */}
                  <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                    <h3 className="text-xl font-bold font-outfit text-army-green dark:text-army-lime">Riwayat Samapta Fisik</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-[var(--border)] text-[var(--muted-foreground)] uppercase font-mono">
                            <th className="py-2.5">Tanggal</th>
                            <th className="py-2.5">Lari 3200m</th>
                            <th className="py-2.5">Push-Up</th>
                            <th className="py-2.5">Sit-Up</th>
                            <th className="py-2.5">Pull-Up</th>
                            <th className="py-2.5">Nilai Total</th>
                            <th className="py-2.5 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border)]">
                          {fitnessLogs.map(log => (
                            <tr key={log.id} className="hover:bg-[var(--muted)] transition-colors">
                              <td className="py-3 font-semibold text-[var(--foreground)]">{log.date}</td>
                              <td className="py-3 text-[var(--foreground)]">{log.run} menit</td>
                              <td className="py-3 text-[var(--foreground)]">{log.pushups}x</td>
                              <td className="py-3 text-[var(--foreground)]">{log.situps}x</td>
                              <td className="py-3 text-[var(--foreground)]">{log.pullups}x</td>
                              <td className="py-3">
                                <span className={`px-2 py-0.5 rounded font-bold ${log.score >= 80 ? "bg-green-500/15 text-green-700" : log.score >= 70 ? "bg-amber-500/15 text-amber-700" : "bg-red-500/15 text-red-700"}`}>
                                  {log.score}
                                </span>
                              </td>
                              <td className="py-3 text-right">
                                <button onClick={() => handleDeleteFitness(log.id)} className="text-red-500 hover:text-red-700 p-1">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          )}

          {/* 4. MANAJEMEN DOKUMEN */}
          {activeTab === "dokumen" && (
            <div className="space-y-6 animate-fade-in">
              <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-6">
                
                {/* Search and Category Filters */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="relative w-full max-w-md">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-[var(--muted-foreground)]" />
                    <input
                      type="text"
                      placeholder="Cari surat dinas, SOP, atau buku saku..."
                      value={docSearch}
                      onChange={(e) => setDocSearch(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-army-green"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["Semua", "SOP", "Regulasi", "Buku Saku", "Surat Dinas"].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedDocCategory(cat)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                          selectedDocCategory === cat
                            ? "bg-army-green text-white border-army-green"
                            : "bg-[var(--card)] text-[var(--foreground)] border-[var(--border)] hover:bg-[var(--muted)]"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Documents List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {MOCK_DOCUMENTS.filter(doc => {
                    const matchesCat = selectedDocCategory === "Semua" || doc.category === selectedDocCategory;
                    const matchesSearch = doc.title.toLowerCase().includes(docSearch.toLowerCase());
                    return matchesCat && matchesSearch;
                  }).map(doc => (
                    <div key={doc.id} className="p-4 rounded-xl border border-[var(--border)] bg-[var(--muted)] flex items-center justify-between hover:border-army-green/30 transition-all">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-army-green/10 text-army-green flex items-center justify-center">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-[var(--foreground)]">{doc.title}</h4>
                          <div className="flex items-center gap-2 text-[10px] text-[var(--muted-foreground)] mt-1">
                            <span className="font-mono bg-[var(--card)] px-1.5 py-0.5 rounded border border-[var(--border)]">{doc.category}</span>
                            <span>•</span>
                            <span>{doc.size}</span>
                            <span>•</span>
                            <span>{doc.date}</span>
                          </div>
                        </div>
                      </div>
                      <button className="p-2 hover:bg-army-green/15 text-army-green rounded-lg transition-colors" title="Download Dokumen">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Mock Upload Simulation */}
                {userRole === "Admin" && (
                  <div className="p-4 rounded-xl border border-dashed border-army-green/40 bg-army-green/5 text-center space-y-2">
                    <p className="text-xs font-bold text-[var(--foreground)]">Panel Unggah Administrator</p>
                    <p className="text-[10px] text-[var(--muted-foreground)]">Format yang didukung: PDF, DOCX (Max 15MB)</p>
                    <button className="px-4 py-2 bg-army-green text-white hover:bg-army-olive rounded-lg text-xs font-bold transition-all inline-flex items-center gap-2">
                      <Plus className="w-4 h-4" />
                      Pilih Dokumen Baru
                    </button>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* 5. JADWAL DAN PIKET */}
          {activeTab === "jadwal" && (
            <div className="space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Piket Hari Ini */}
                <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                  <h3 className="text-xl font-bold font-outfit text-army-green dark:text-army-lime">Daftar Piket Hari Ini</h3>
                  
                  <div className="space-y-3">
                    {[
                      { shift: "Piket Perwira Pengawas", name: "Kapten Inf Joko S.", status: "Siaga" },
                      { shift: "Piket Bintara Jaga Pos 1", name: "Serda Rahmat", status: "Aktif" },
                      { shift: "Piket Tamtama Jaga Pos 2", name: "Kopda Fajar", status: "Aktif" },
                      { shift: "Piket Kesehatan Kesatriaan", name: "Sertu Ckm (K) Amelia", status: "Siaga" }
                    ].map((p, idx) => (
                      <div key={idx} className="p-3 bg-[var(--muted)] rounded-lg flex justify-between items-center">
                        <div>
                          <p className="text-xs text-[var(--muted-foreground)]">{p.shift}</p>
                          <p className="text-sm font-bold text-[var(--foreground)]">{p.name}</p>
                        </div>
                        <span className="text-[10px] font-bold bg-green-500/15 text-green-700 px-2 py-0.5 rounded-full uppercase tracking-wider">{p.status}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Jadwal Latihan Mingguan */}
                <div className="lg:col-span-2 p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                  <h3 className="text-xl font-bold font-outfit text-army-green dark:text-army-lime">Kalender Jadwal Satuan</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { date: "Senin, 20 Juli", time: "06:00", title: "Latihan Samapta Mandiri Sektor A", type: "Fisik" },
                      { date: "Rabu, 22 Juli", time: "08:00", title: "Latihan Menembak Senapan Ringan", type: "Senjata" },
                      { date: "Jumat, 24 Juli", time: "13:30", title: "Pembekalan Teori Navigasi Darat", type: "Pembelajaran" },
                      { date: "Sabtu, 25 Juli", time: "07:00", title: "Kerja Bakti Pembersihan Sektor Kompi B", type: "Umum" }
                    ].map((j, idx) => (
                      <div key={idx} className="p-4 rounded-xl border border-[var(--border)] bg-[var(--muted)] space-y-2">
                        <div className="flex justify-between text-[10px] text-army-green dark:text-army-lime font-bold">
                          <span>{j.date}</span>
                          <span>{j.time} WIB</span>
                        </div>
                        <p className="text-sm font-bold text-[var(--foreground)]">{j.title}</p>
                        <span className="text-[10px] bg-[var(--card)] border border-[var(--border)] px-2 py-0.5 rounded text-[var(--muted-foreground)]">{j.type}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* 6. KESEHATAN */}
          {activeTab === "kesehatan" && (
            <div className="space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Catatan Kesehatan */}
                <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                  <h3 className="text-xl font-bold font-outfit text-army-green dark:text-army-lime">Data MCU Anda</h3>
                  
                  <div className="space-y-3">
                    <div className="p-4 bg-army-green/10 border border-army-green/20 rounded-xl">
                      <p className="text-xs text-[var(--muted-foreground)]">Status MCU Terakhir</p>
                      <p className="text-lg font-bold text-[var(--foreground)]">Sangat Sehat (Kategori I)</p>
                      <p className="text-[10px] text-[var(--muted-foreground)] mt-1">Tanggal Pemeriksaan: 15 Maret 2026</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs border-b border-[var(--border)] py-1">
                        <span className="text-[var(--muted-foreground)]">Tinggi / Berat Badan</span>
                        <span className="font-bold text-[var(--foreground)]">175 cm / 72 kg</span>
                      </div>
                      <div className="flex justify-between text-xs border-b border-[var(--border)] py-1">
                        <span className="text-[var(--muted-foreground)]">Tekanan Darah</span>
                        <span className="font-bold text-[var(--foreground)]">120/80 mmHg</span>
                      </div>
                      <div className="flex justify-between text-xs border-b border-[var(--border)] py-1">
                        <span className="text-[var(--muted-foreground)]">Golongan Darah</span>
                        <span className="font-bold text-[var(--foreground)]">O +</span>
                      </div>
                      <div className="flex justify-between text-xs border-b border-[var(--border)] py-1">
                        <span className="text-[var(--muted-foreground)]">Riwayat Alergi</span>
                        <span className="font-bold text-[var(--foreground)]">Tidak Ada</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vaksinasi */}
                <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                  <h3 className="text-xl font-bold font-outfit text-army-green dark:text-army-lime">Riwayat Vaksin</h3>
                  
                  <div className="space-y-2">
                    {[
                      { name: "Vaksin Booster Influenza", date: "10 Januari 2026", status: "Selesai" },
                      { name: "Vaksin Hepatitis B Dosis 3", date: "15 November 2025", status: "Selesai" },
                      { name: "Vaksin Tetanus Toksoid (TT)", date: "05 Juni 2025", status: "Selesai" }
                    ].map((v, idx) => (
                      <div key={idx} className="p-3 bg-[var(--muted)] rounded-lg flex justify-between items-center">
                        <div>
                          <p className="text-xs font-bold text-[var(--foreground)]">{v.name}</p>
                          <p className="text-[10px] text-[var(--muted-foreground)]">{v.date}</p>
                        </div>
                        <span className="text-[10px] bg-green-500/10 text-green-600 px-2 py-0.5 rounded font-bold">{v.status}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tips Kesehatan Prajurit */}
                <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                  <h3 className="text-xl font-bold font-outfit text-army-green dark:text-army-lime">Tips Kesehatan</h3>
                  
                  <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--muted)] space-y-2">
                    <p className="text-xs font-bold text-[var(--foreground)]">Pentingnya Hidrasi Selama Latihan Fisik</p>
                    <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">
                      Konsumsi air mineral minimal 3-4 liter per hari saat melaksanakan latihan jasmani di bawah terik matahari untuk mencegah dehidrasi tingkat sedang hingga berat.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* 7. KEUANGAN PRIBADI */}
          {activeTab === "keuangan" && (
            <div className="space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Kalkulator Gaji */}
                <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                  <h3 className="text-xl font-bold font-outfit text-army-green dark:text-army-lime">Kalkulator Gaji & Tunjangan</h3>
                  
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold block text-[var(--foreground)]">Pangkat Militer</label>
                      <select
                        value={salaryRank}
                        onChange={(e) => setSalaryRank(e.target.value)}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-army-green"
                      >
                        <option value="Prada">Prajurit Dua (Prada)</option>
                        <option value="Pratu">Prajurit Satu (Pratu)</option>
                        <option value="Sertu">Sersan Satu (Sertu)</option>
                        <option value="Serka">Sersan Kepala (Serka)</option>
                        <option value="Letda">Letnan Dua (Letda)</option>
                        <option value="Lettu">Letnan Satu (Lettu)</option>
                        <option value="Mayor">Mayor</option>
                        <option value="Kolonel">Kolonel</option>
                        <option value="Jenderal">Jenderal</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold block text-[var(--foreground)]">Jumlah Anak/Tanggungan</label>
                      <input
                        type="number"
                        min="0"
                        max="5"
                        value={salaryFamily}
                        onChange={(e) => setSalaryFamily(parseInt(e.target.value) || 0)}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)] focus:outline-none"
                      />
                    </div>

                    <div className="p-4 bg-army-green/10 border border-army-green/20 rounded-xl space-y-2 mt-4">
                      <p className="text-xs font-bold text-[var(--foreground)]">Rincian Estimasi Pendapatan:</p>
                      <div className="flex justify-between text-xs text-[var(--foreground)]">
                        <span>Gaji Pokok:</span>
                        <span className="font-mono">Rp {getSalaryDetails().base.toLocaleString("id-ID")}</span>
                      </div>
                      <div className="flex justify-between text-xs text-[var(--foreground)]">
                        <span>Tunjangan Kinerja:</span>
                        <span className="font-mono">Rp {getSalaryDetails().allowance.toLocaleString("id-ID")}</span>
                      </div>
                      <div className="flex justify-between text-xs text-[var(--foreground)]">
                        <span>Tunjangan Keluarga:</span>
                        <span className="font-mono">Rp {getSalaryDetails().child.toLocaleString("id-ID")}</span>
                      </div>
                      <div className="border-t border-[var(--border)] pt-2 flex justify-between text-sm font-black text-army-green dark:text-army-lime">
                        <span>Total Pendapatan:</span>
                        <span className="font-mono">Rp {getSalaryDetails().total.toLocaleString("id-ID")}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Catatan Pengeluaran */}
                <div className="lg:col-span-2 p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold font-outfit text-army-green dark:text-army-lime">Buku Catatan Pengeluaran</h3>
                    <span className="text-xs font-mono text-[var(--muted-foreground)]">Rupiah (IDR)</span>
                  </div>

                  <form onSubmit={handleAddExpense} className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input
                      type="text"
                      placeholder="Nama Pengeluaran (Kantin, dll)"
                      value={newExpenseName}
                      onChange={(e) => setNewExpenseName(e.target.value)}
                      className="px-3 py-2 text-xs rounded-lg border border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)] focus:outline-none"
                      required
                    />
                    <input
                      type="number"
                      placeholder="Jumlah (Rp)"
                      value={newExpenseAmount}
                      onChange={(e) => setNewExpenseAmount(e.target.value)}
                      className="px-3 py-2 text-xs rounded-lg border border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)] focus:outline-none"
                      required
                    />
                    <button type="submit" className="bg-army-green hover:bg-army-olive text-white font-bold rounded-lg text-xs transition-all">
                      Tambah Catatan
                    </button>
                  </form>

                  <div className="overflow-x-auto mt-4">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--border)] text-[var(--muted-foreground)] uppercase font-mono">
                          <th className="py-2">Tanggal</th>
                          <th className="py-2">Deskripsi</th>
                          <th className="py-2">Jumlah</th>
                          <th className="py-2 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border)]">
                        {expenses.map(exp => (
                          <tr key={exp.id}>
                            <td className="py-2 text-[var(--foreground)]">{exp.date}</td>
                            <td className="py-2 text-[var(--foreground)]">{exp.name}</td>
                            <td className="py-2 font-mono text-[var(--foreground)]">Rp {exp.amount.toLocaleString("id-ID")}</td>
                            <td className="py-2 text-right">
                              <button onClick={() => handleDeleteExpense(exp.id)} className="text-red-500 hover:text-red-700">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* 8. PENGEMBANGAN KARIER */}
          {activeTab === "karier" && (
            <div className="space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Rencana Promosi */}
                <div className="lg:col-span-2 p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                  <h3 className="text-xl font-bold font-outfit text-army-green dark:text-army-lime">Checklist Administrasi Kenaikan Pangkat</h3>
                  <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">
                    Pastikan seluruh poin kualifikasi di bawah telah dipenuhi sebelum pengusulan UKP (Usulan Kenaikan Pangkat) diserahkan ke Staf Personel.
                  </p>

                  <div className="space-y-3 mt-4">
                    {[
                      { label: "Masa Dinas Perwira/Bintara/Tamtama (MDP/MDB/MDT) memenuhi syarat", done: true },
                      { label: "Nilai Ujian Kesamaptaan Jasmani rata-rata minimal 70", done: true },
                      { label: "Bebas dari segala perkara pidana / tata tertib militer (Surat POM)", done: true },
                      { label: "Lulus Penilaian Kesehatan MCU berkala berkategori I atau II", done: false },
                      { label: "Sertifikasi kursus/pembekalan internal terunggah", done: false }
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-[var(--muted)] rounded-lg">
                        <CheckSquare className={`w-5 h-5 ${item.done ? "text-army-green dark:text-army-lime" : "text-[var(--muted-foreground)]"}`} />
                        <span className={`text-xs ${item.done ? "line-through text-[var(--muted-foreground)]" : "text-[var(--foreground)]"}`}>{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Riwayat Pendidikan */}
                <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                  <h3 className="text-xl font-bold font-outfit text-army-green dark:text-army-lime">Riwayat Pendidikan Militer</h3>
                  
                  <div className="space-y-3">
                    {[
                      { name: "Pendidikan Pertama Bintara (Dikmaba)", year: "2021", loc: "Secaba Rindam" },
                      { name: "Pendidikan Kejuruan Inf (Dikjurba Inf)", year: "2022", loc: "Pusdikif" },
                      { name: "Kursus Bintara Pembina Desa (Susbabinsa)", year: "2024", loc: "Kodam" }
                    ].map((edu, idx) => (
                      <div key={idx} className="p-3 bg-[var(--muted)] rounded-lg">
                        <p className="text-xs font-bold text-[var(--foreground)]">{edu.name}</p>
                        <p className="text-[10px] text-[var(--muted-foreground)]">{edu.loc} • {edu.year}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* 9. PETA LOKASI INTERNAL */}
          {activeTab === "peta" && (
            <div className="space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* SVG Map Section */}
                <div className="lg:col-span-2 p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                  <h3 className="text-xl font-bold font-outfit text-army-green dark:text-army-lime">Peta Tata Letak Pangkalan</h3>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Klik bangunan di peta interaktif di bawah untuk melihat nama gedung, penanggung jawab (PIC), dan status ruangan.
                  </p>

                  <div className="aspect-square sm:aspect-video rounded-xl bg-gradient-to-tr from-[#122213] to-[#1c351f] p-4 flex items-center justify-center border border-army-green/20 relative">
                    <svg viewBox="0 0 800 450" className="w-full h-full max-h-[400px]">
                      {/* Lapangan */}
                      <rect x="50" y="50" width="300" height="200" rx="10" fill="#2d5a27" stroke="#a3e635" strokeWidth="2" className="cursor-pointer hover:fill-emerald-800 transition-colors" onClick={() => setSelectedMapBuilding("lapangan")} />
                      <text x="200" y="160" fill="#fff" textAnchor="middle" className="text-xs font-bold pointer-events-none select-none font-mono">LAPANGAN UPACARA</text>

                      {/* Kantor */}
                      <rect x="400" y="50" width="150" height="100" rx="10" fill="#1b321c" stroke="#a3e635" strokeWidth="2" className="cursor-pointer hover:fill-emerald-800 transition-colors" onClick={() => setSelectedMapBuilding("kantor")} />
                      <text x="475" y="105" fill="#fff" textAnchor="middle" className="text-xs font-bold pointer-events-none select-none font-mono">KANTOR UTAMA</text>

                      {/* Klinik */}
                      <rect x="600" y="50" width="150" height="100" rx="10" fill="#1b321c" stroke="#a3e635" strokeWidth="2" className="cursor-pointer hover:fill-emerald-800 transition-colors" onClick={() => setSelectedMapBuilding("klinik")} />
                      <text x="675" y="105" fill="#fff" textAnchor="middle" className="text-xs font-bold pointer-events-none select-none font-mono">KLINIK POSKES</text>

                      {/* Aula */}
                      <rect x="400" y="200" width="180" height="120" rx="10" fill="#1b321c" stroke="#a3e635" strokeWidth="2" className="cursor-pointer hover:fill-emerald-800 transition-colors" onClick={() => setSelectedMapBuilding("aula")} />
                      <text x="490" y="265" fill="#fff" textAnchor="middle" className="text-xs font-bold pointer-events-none select-none font-mono">AULA SUDIRMAN</text>

                      {/* Gudang */}
                      <rect x="620" y="200" width="130" height="120" rx="10" fill="#1b321c" stroke="#a3e635" strokeWidth="2" className="cursor-pointer hover:fill-emerald-800 transition-colors" onClick={() => setSelectedMapBuilding("gudang")} />
                      <text x="685" y="265" fill="#fff" textAnchor="middle" className="text-xs font-bold pointer-events-none select-none font-mono">GUDANG LOG</text>

                      {/* Kantin */}
                      <rect x="50" y="300" width="200" height="100" rx="10" fill="#2e5530" stroke="#a3e635" strokeWidth="2" className="cursor-pointer hover:fill-emerald-800 transition-colors" onClick={() => setSelectedMapBuilding("kantin")} />
                      <text x="150" y="355" fill="#fff" textAnchor="middle" className="text-xs font-bold pointer-events-none select-none font-mono">KANTIN & KOPERASI</text>
                    </svg>
                  </div>
                </div>

                {/* Building Details */}
                <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                  <h3 className="text-xl font-bold font-outfit text-army-green dark:text-army-lime">Detail Lokasi</h3>
                  
                  {selectedMapBuilding && MAP_BUILDINGS[selectedMapBuilding] ? (
                    <div className="space-y-4 animate-fade-in">
                      <div className="p-4 bg-army-green/10 border border-army-green/20 rounded-xl space-y-2">
                        <h4 className="font-extrabold text-army-green dark:text-army-lime">{MAP_BUILDINGS[selectedMapBuilding].title}</h4>
                        <p className="text-xs text-[var(--foreground)] leading-relaxed">{MAP_BUILDINGS[selectedMapBuilding].desc}</p>
                      </div>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between border-b border-[var(--border)] py-1.5">
                          <span className="text-[var(--muted-foreground)]">Penanggung Jawab:</span>
                          <span className="font-bold text-[var(--foreground)]">{MAP_BUILDINGS[selectedMapBuilding].pic}</span>
                        </div>
                        <div className="flex justify-between border-b border-[var(--border)] py-1.5">
                          <span className="text-[var(--muted-foreground)]">Status Operasional:</span>
                          <span className="font-bold text-[var(--foreground)]">{MAP_BUILDINGS[selectedMapBuilding].status}</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-[var(--muted-foreground)] italic text-center py-12">
                      Silakan klik salah satu lokasi pada peta untuk melihat detail informasi.
                    </p>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* 10. FORUM INTERNAL */}
          {activeTab === "forum" && (
            <div className="space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Form Posting Baru */}
                <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                  <h3 className="text-xl font-bold font-outfit text-army-green dark:text-army-lime">Kirim Diskusi Baru</h3>
                  <form onSubmit={handleAddForumPost} className="space-y-3">
                    <textarea
                      placeholder="Tulis pesan pengumuman atau diskusi internal satuan di sini..."
                      value={newPostContent}
                      onChange={(e) => setNewPostContent(e.target.value)}
                      className="w-full h-32 p-3 text-xs rounded-lg border border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)] focus:outline-none"
                      required
                    />
                    <button type="submit" className="w-full py-2 bg-army-green hover:bg-army-olive text-white font-bold rounded-lg text-xs transition-all">
                      Kirim ke Forum
                    </button>
                  </form>
                </div>

                {/* Daftar Diskusi */}
                <div className="lg:col-span-2 space-y-4">
                  {forumPosts.map(post => (
                    <div key={post.id} className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-sm space-y-4">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-army-green text-army-lime flex items-center justify-center font-bold text-xs">
                            {post.author.charAt(0)}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[var(--foreground)]">{post.author}</p>
                            <span className="text-[9px] bg-army-green/10 text-army-green px-1.5 py-0.5 rounded font-bold">{post.role}</span>
                          </div>
                        </div>
                        <span className="text-[10px] text-[var(--muted-foreground)] font-mono">{post.date}</span>
                      </div>

                      <p className="text-xs text-[var(--foreground)] leading-relaxed">{post.content}</p>

                      {/* Replies */}
                      {post.replies.length > 0 && (
                        <div className="pl-6 border-l-2 border-army-green/30 space-y-3">
                          {post.replies.map((rep, rIdx) => (
                            <div key={rIdx} className="p-3 bg-[var(--muted)] rounded-lg space-y-1">
                              <div className="flex justify-between items-center">
                                <span className="text-[10px] font-bold text-[var(--foreground)]">{rep.author}</span>
                                <span className="text-[9px] text-[var(--muted-foreground)] font-mono">{rep.date}</span>
                              </div>
                              <p className="text-xs text-[var(--foreground)]">{rep.content}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Reply form */}
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Balas diskusi..."
                          value={replyContents[post.id] || ""}
                          onChange={(e) => setReplyContents({ ...replyContents, [post.id]: e.target.value })}
                          className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)] focus:outline-none"
                        />
                        <button onClick={() => handleAddReply(post.id)} className="px-3 py-1.5 bg-army-green text-white rounded-lg text-xs font-semibold">
                          Balas
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          )}

          {/* 11. AI ASSISTANT */}
          {activeTab === "ai-assistant" && (
            <div className="max-w-3xl mx-auto rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-xl overflow-hidden flex flex-col h-[550px] animate-fade-in">
              <div className="p-4 bg-army-green/10 border-b border-[var(--border)] flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-army-green text-army-lime flex items-center justify-center">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[var(--foreground)]">Asisten AI ArmyHub</h4>
                  <p className="text-[10px] text-[var(--muted-foreground)]">Siap menjawab regulasi, SOP, pembekalan, dan administrasi</p>
                </div>
              </div>

              {/* Chat messages */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[var(--muted)]">
                {aiChat.map((msg, index) => (
                  <div key={index} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[80%] p-3 rounded-xl text-xs leading-relaxed shadow-sm ${
                      msg.role === "user"
                        ? "bg-army-green text-white rounded-br-none"
                        : "bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] rounded-bl-none"
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input bar */}
              <form onSubmit={handleAISend} className="p-3 border-t border-[var(--border)] flex gap-2">
                <input
                  type="text"
                  placeholder="Tanyakan SOP patroli, syarat naik pangkat, atau menu kesamaptaan..."
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs rounded-lg border border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)] focus:outline-none"
                />
                <button type="submit" className="p-2.5 bg-army-green hover:bg-army-olive text-white rounded-lg transition-colors">
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

        </div>
      </main>

    </div>
  );
}
