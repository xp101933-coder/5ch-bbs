import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";
import { generateUid } from "@/lib/uid";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    if (req.method === "GET") {
        const threads = await prisma.thread.findMany({
            orderBy: { updatedAt: "desc" },
            include: {
                _count: { select: { posts: true } },
                posts: {
                    orderBy: { createdAt: "desc" },
                    take: 1,
                    select: { createdAt: true },
                },
            },
        });

        const result = threads.map((t) => ({
            id: t.id,
            title: t.title,
            createdAt: t.createdAt,
            updatedAt: t.updatedAt,
            postCount: t._count.posts,
            lastPostAt: t.posts[0]?.createdAt ?? t.createdAt,
        }));

        return res.status(200).json(result);
    }

    if (req.method === "POST") {
        const { title, name, body } = req.body;

        if (!title || !body) {
            return res
                .status(400)
                .json({ error: "タイトルと本文は必須です" });
        }

        const ip =
            (req.headers["x-forwarded-for"] as string) ||
            req.socket.remoteAddress ||
            "unknown";
        const uid = generateUid(ip);

        const thread = await prisma.thread.create({
            data: {
                title,
                posts: {
                    create: {
                        name: name || "名無しさん",
                        body,
                        uid,
                    },
                },
            },
            include: { posts: true },
        });

        return res.status(201).json(thread);
    }

    res.setHeader("Allow", ["GET", "POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
}
