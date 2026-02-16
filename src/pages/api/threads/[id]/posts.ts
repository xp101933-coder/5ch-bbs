import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";
import { generateUid } from "@/lib/uid";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const threadId = Number(req.query.id);

    if (isNaN(threadId)) {
        return res.status(400).json({ error: "Invalid thread ID" });
    }

    if (req.method === "POST") {
        const { name, body } = req.body;

        if (!body) {
            return res.status(400).json({ error: "本文は必須です" });
        }

        const thread = await prisma.thread.findUnique({
            where: { id: threadId },
        });

        if (!thread) {
            return res.status(404).json({ error: "スレッドが見つかりません" });
        }

        const ip =
            (req.headers["x-forwarded-for"] as string) ||
            req.socket.remoteAddress ||
            "unknown";
        const uid = generateUid(ip);

        const post = await prisma.post.create({
            data: {
                threadId,
                name: name || "名無しさん",
                body,
                uid,
            },
        });

        // Update thread's updatedAt
        await prisma.thread.update({
            where: { id: threadId },
            data: { updatedAt: new Date() },
        });

        return res.status(201).json(post);
    }

    res.setHeader("Allow", ["POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
}
