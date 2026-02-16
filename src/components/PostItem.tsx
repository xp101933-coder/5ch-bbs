import { motion } from "framer-motion";

interface PostItemProps {
    index: number;
    name: string;
    uid: string;
    body: string;
    createdAt: string;
}

export default function PostItem({
    index,
    name,
    uid,
    body,
    createdAt,
}: PostItemProps) {
    const formattedDate = new Date(createdAt).toLocaleString("ja-JP", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    });

    return (
        <motion.div
            className="post-item"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.03, duration: 0.25 }}
        >
            <div className="post-header">
                <span className="post-number">{index + 1}</span>
                <span className="post-separator">：</span>
                <span className="post-name">{name}</span>
                <span className="post-separator">：</span>
                <span className="post-date">{formattedDate}</span>
                <span className="post-uid">ID:{uid}</span>
            </div>
            <div className="post-body">{body}</div>
        </motion.div>
    );
}
