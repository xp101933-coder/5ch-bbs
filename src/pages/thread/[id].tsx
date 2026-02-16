import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import Header from "@/components/Header";
import PostItem from "@/components/PostItem";
import PostForm from "@/components/PostForm";
import { motion } from "framer-motion";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Post {
    id: number;
    name: string;
    uid: string;
    body: string;
    createdAt: string;
}

interface ThreadData {
    id: number;
    title: string;
    createdAt: string;
    posts: Post[];
}

export default function ThreadPage() {
    const router = useRouter();
    const { id } = router.query;
    const [thread, setThread] = useState<ThreadData | null>(null);
    const [loading, setLoading] = useState(true);
    const bottomRef = useRef<HTMLDivElement>(null);

    const fetchThread = async () => {
        if (!id) return;
        setLoading(true);
        try {
            const res = await fetch(`/api/threads/${id}`);
            if (res.ok) {
                const data = await res.json();
                setThread(data);
            } else {
                setThread(null);
            }
        } catch (err) {
            console.error("Failed to fetch thread:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchThread();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const handlePostSubmit = async () => {
        await fetchThread();
        setTimeout(() => {
            bottomRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 200);
    };

    if (loading) {
        return (
            <div className="app-container">
                <Header showBack />
                <main className="main-content">
                    <motion.div
                        className="loading-container"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <div className="loading-spinner" />
                        <p>読み込み中...</p>
                    </motion.div>
                </main>
            </div>
        );
    }

    if (!thread) {
        return (
            <div className="app-container">
                <Header showBack />
                <main className="main-content">
                    <div className="empty-state">
                        <p className="empty-state-text">スレッドが見つかりません</p>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <>
            <Head>
                <title>{thread.title} - 匿名掲示板</title>
                <meta
                    name="description"
                    content={`${thread.title} - 匿名掲示板のスレッド`}
                />
            </Head>
            <div className="app-container">
                <Header title={thread.title} showBack />
                <main className="main-content">
                    <div className="thread-detail-header">
                        <h2 className="thread-detail-title">{thread.title}</h2>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={fetchThread}
                            className="refresh-btn"
                        >
                            <RefreshCw size={14} />
                            更新
                        </Button>
                    </div>

                    <div className="post-list">
                        {thread.posts.map((post, index) => (
                            <PostItem
                                key={post.id}
                                index={index}
                                name={post.name}
                                uid={post.uid}
                                body={post.body}
                                createdAt={post.createdAt}
                            />
                        ))}
                    </div>

                    <div ref={bottomRef} />

                    <PostForm threadId={thread.id} onSubmit={handlePostSubmit} />
                </main>
            </div>
        </>
    );
}
