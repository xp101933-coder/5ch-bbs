import { useState, FormEvent, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

interface CreateThreadDialogProps {
    onCreated: () => void;
    children?: ReactNode;
}

export default function CreateThreadDialog({
    onCreated,
    children,
}: CreateThreadDialogProps) {
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState("");
    const [name, setName] = useState("");
    const [body, setBody] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !body.trim() || isSubmitting) return;

        setIsSubmitting(true);
        try {
            const res = await fetch("/api/threads", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: title.trim(),
                    name: name.trim(),
                    body: body.trim(),
                }),
            });

            if (res.ok) {
                setTitle("");
                setName("");
                setBody("");
                setOpen(false);
                onCreated();
            }
        } catch (err) {
            console.error("Failed to create thread:", err);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {children || (
                    <Button className="create-thread-btn">新規スレッド作成</Button>
                )}
            </DialogTrigger>
            <DialogContent className="create-thread-dialog-mobile">
                <DialogHeader>
                    <DialogTitle className="create-dialog-title">
                        新しいスレッドを立てる
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="create-thread-form">
                    <div className="post-form-row">
                        <label className="post-form-label">スレッドタイトル *</label>
                        <Input
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="スレッドのタイトルを入力"
                            required
                        />
                    </div>
                    <div className="post-form-row">
                        <label className="post-form-label">名前</label>
                        <Input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="名無しさん"
                        />
                    </div>
                    <div className="post-form-row">
                        <label className="post-form-label">本文 *</label>
                        <Textarea
                            value={body}
                            onChange={(e) => setBody(e.target.value)}
                            placeholder="スレッドの最初の書き込み"
                            rows={5}
                            required
                        />
                    </div>
                    <Button
                        type="submit"
                        disabled={!title.trim() || !body.trim() || isSubmitting}
                        className="post-form-submit"
                    >
                        {isSubmitting ? "作成中..." : "スレッドを立てる"}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
