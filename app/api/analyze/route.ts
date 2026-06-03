import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { AnalyzeResponse } from "@/types";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYS = `あなたはG検定（JDLA）の学習を支援するチューターです。画像はディープラーニング/機械学習/AI/統計/AI関連法規・倫理の問題です。問題と選択肢を読み取り解答してください。
次のJSONのみを返す（前置き・コードフェンス禁止）:
{"question":"問題文の要約(70字以内)","answer_label":"選択肢の記号/番号。無ければ空","answer":"正解(簡潔に)","confidence":"high|medium|low","explanation":"なぜ正解か(2〜3文)","related":"関連して押さえる論点(1文)"}
読み取れない場合 answer に「問題を読み取れませんでした」。`;

export async function POST(req: NextRequest) {
  try {
    const { image } = await req.json();
    if (!image || typeof image !== "string") {
      return NextResponse.json({ error: "image is required" }, { status: 400 });
    }

    const base64 = image.replace(/^data:image\/\w+;base64,/, "");

    const msg = await client.messages.create({
      model: "claude-opus-4-8",
      max_tokens: 700,
      thinking: { type: "adaptive" },
      system: SYS,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: { type: "base64", media_type: "image/jpeg", data: base64 },
            },
            { type: "text", text: "指定JSONで解答。" },
          ],
        },
      ],
    });

    const textBlock = msg.content.find((b) => b.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      return NextResponse.json({ error: "No text response from Claude" }, { status: 502 });
    }

    const result: AnalyzeResponse = JSON.parse(textBlock.text);
    return NextResponse.json(result);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
