import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import { motion } from "framer-motion";

interface PostFormProps {
    threadId: number;
    onSubmit: () => void;
}

export default function PostForm({ threadId, onSubmit }: PostFormProps) {
    const [name, setName] = useState("");
    const [body, setBody] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!body.trim() || isSubmitting) return;

        setIsSubmitting(true);
        try {
            const res = await fetch(`/api/threads/${threadId}/posts`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: name.trim(), body: body.trim() }),
            });

            if (res.ok) {
                setBody("");
                onSubmit();
            }
        } catch (err) {
            console.error("Failed to post:", err);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <motion.div
            className="post-form-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            <h3 className="post-form-title">書き込み</h3>
            <form onSubmit={handleSubmit} className="post-form">
                <div className="post-form-row">
                    <label className="post-form-label">名前</label>
                    <Input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="名無しさん"
                        className="post-form-input"
                    />
                </div>
                <div className="post-form-row">
                    <label className="post-form-label">本文</label>
                    <Textarea
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        placeholder="ここに書き込んでください..."
                        rows={4}
                        className="post-form-textarea"
                        required
                    />
                </div>
                <Button
                    type="submit"
                    disabled={!body.trim() || isSubmitting}
                    className="post-form-submit"
                >
                    <Send size={16} />
                    {isSubmitting ? "送信中..." : "書き込む"}
                </Button>
            </form>
        </motion.div>
    );
}
