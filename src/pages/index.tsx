import { useState, useEffect } from "react";
import Head from "next/head";
import Header from "@/components/Header";
import ThreadItem from "@/components/ThreadItem";
import CreateThreadDialog from "@/components/CreateThreadDialog";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import {
  Search,
  Newspaper,
  Flame,
  Sparkles,
  Radio,
  Clock,
  FolderTree,
  Plus,
  ImageIcon,
} from "lucide-react";

interface Thread {
  id: number;
  title: string;
  createdAt: string;
  updatedAt: string;
  postCount: number;
  lastPostAt: string;
}

const NAV_ITEMS = [
  { icon: Newspaper, label: "ニュース" },
  { icon: Flame, label: "人気" },
  { icon: Sparkles, label: "新着" },
  { icon: Radio, label: "実況" },
  { icon: Clock, label: "閲覧履歴" },
  { icon: FolderTree, label: "板一覧" },
];

export default function Home() {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchThreads = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/threads");
      const data = await res.json();
      setThreads(data);
    } catch (err) {
      console.error("Failed to fetch threads:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchThreads();
  }, []);

  const filteredThreads = searchQuery
    ? threads.filter((t) =>
      t.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
    : threads;

  return (
    <>
      <Head>
        <title>5ch掲示板 - 匿名テキスト掲示板</title>
        <meta
          name="description"
          content="誰でも匿名で書き込めるテキストベースの掲示板"
        />
      </Head>
      <div className="app-mobile">
        <Header />

        {/* Search Bar */}
        <div className="search-bar-container">
          <div className="search-bar-inner">
            <Search size={16} className="search-bar-icon" />
            <Input
              type="text"
              placeholder="話題を検索"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-bar-input"
            />
          </div>
        </div>

        {/* Navigation Grid */}
        <div className="nav-grid">
          {NAV_ITEMS.map((item, i) => (
            <button key={i} className="nav-grid-item">
              <item.icon size={22} className="nav-grid-icon" />
              <span className="nav-grid-label">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Banner Image */}
        <div className="banner-area">
          <img
            src="/banner.png"
            alt="掲示板バナーイラスト"
            className="banner-image"
          />
        </div>

        {/* Thread List */}
        <main className="thread-section">
          <div className="thread-section-header">
            <h2 className="thread-section-title">スレッド一覧</h2>
            <span className="thread-section-count">
              {filteredThreads.length}件
            </span>
          </div>

          {loading ? (
            <motion.div
              className="loading-container"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="loading-spinner" />
              <p>読み込み中...</p>
            </motion.div>
          ) : filteredThreads.length === 0 ? (
            <motion.div
              className="empty-state-mobile"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p className="empty-state-text">
                {searchQuery
                  ? "検索結果がありません"
                  : "まだスレッドがありません"}
              </p>
              <p className="empty-state-sub">
                {searchQuery
                  ? "キーワードを変えてお試しください"
                  : "右下の＋ボタンからスレッドを立ててみましょう！"}
              </p>
            </motion.div>
          ) : (
            <div className="thread-flat-list">
              {filteredThreads.map((thread, index) => (
                <ThreadItem
                  key={thread.id}
                  id={thread.id}
                  title={thread.title}
                  postCount={thread.postCount}
                  lastPostAt={thread.lastPostAt}
                  index={index}
                />
              ))}
            </div>
          )}
        </main>

        {/* Floating Action Button */}
        <CreateThreadDialog onCreated={fetchThreads}>
          <motion.button
            className="fab"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
          >
            <Plus size={28} strokeWidth={2.5} />
          </motion.button>
        </CreateThreadDialog>
      </div>
    </>
  );
}
