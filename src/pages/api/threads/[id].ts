import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const id = Number(req.query.id);

    if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid thread ID" });
    }

    if (req.method === "GET") {
        const thread = await prisma.thread.findUnique({
            where: { id },
            include: {
                posts: {
                    orderBy: { createdAt: "asc" },
                },
            },
        });

        if (!thread) {
            return res.status(404).json({ error: "スレッドが見つかりません" });
        }

        return res.status(200).json(thread);
    }

    res.setHeader("Allow", ["GET"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
}
