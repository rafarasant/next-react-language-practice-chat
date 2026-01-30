import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const token = process.env.INTERNAL_API_TOKEN;

    try {
        const { message, history } = await request.json();

        // Proxy the request to the Django INTERNAL_API_TOKEN
        const djangoUrl = "http://localhost:8000/llmtalk/internal/chat";

        const res = await fetch(djangoUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-Internal-Token": token || "",
            },
            body: JSON.stringify({
                message,
                history: history || [],
            }),
        });

        if (!res.ok) {
            return NextResponse.json({ error: "Upstream Error" }, { status: res.status });
        }

        const data = await res.json();
        return NextResponse.json(data);
    }
    catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}