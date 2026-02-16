import { motion } from "framer-motion";
import { MessageCircle, Zap } from "lucide-react";
import Link from "next/link";

interface ThreadItemProps {
    id: number;
    title: string;
    postCount: number;
    lastPostAt: string;
    index: number;
}

// Dummy board names for 5ch-like feel
const DUMMY_BOARDS = [
    "ニュース速報+",
    "なんでも実況J",
    "ニュー速VIP",
    "芸スポ速報+",
    "嫌儲",
    "なんでも実況G",
];

export default function ThreadItem({
    id,
    title,
    postCount,
    lastPostAt,
    index,
}: ThreadItemProps) {
    const formattedDate = new Date(lastPostAt).toLocaleString("ja-JP", {
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
    });

    const board = DUMMY_BOARDS[id % DUMMY_BOARDS.length];
    const momentum = Math.floor(Math.random() * 9000 + 500);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.03, duration: 0.2 }}
        >
            <Link href={`/thread/${id}`} className="thread-flat-item">
                <div className="thread-flat-main">
                    <h3 className="thread-flat-title">{title}</h3>
                    <div className="thread-flat-sub">
                        <span className="thread-flat-board">{board}</span>
                        <span className="thread-flat-momentum">
                            <Zap size={11} />
                            勢い {momentum}
                        </span>
                    </div>
                </div>
                <div className="thread-flat-meta">
                    <span className="thread-flat-count">
                        <MessageCircle size={12} />
                        {postCount}
                    </span>
                    <span className="thread-flat-date">{formattedDate}</span>
                </div>
            </Link>
        </motion.div>
    );
}
