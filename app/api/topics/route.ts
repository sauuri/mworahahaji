import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { situation, purpose } = await req.json();

    const prompt = `당신은 사회성 전문가이자 대화 코치입니다.
상황: ${situation}
목적: ${purpose}

이 상황에서 대화를 잘 이끌어나가기 위한 주제를 다음 JSON 형식으로만 응답하세요:
{
  "light": ["가볍게 시작할 수 있는 질문/주제 3개"],
  "deep": ["핵심 목적에 맞는 깊은 질문 3개"],
  "avoid": ["이 상황에서 피해야 할 주제나 행동 3개"],
  "tip": "이 상황에서 특히 유용한 대화 팁 한 줄"
}

규칙:
- 모든 항목은 구체적이고 바로 사용 가능해야 함
- 가볍게 시작: 상대방이 편하게 대답할 수 있는 열린 질문
- 깊은 질문: 목적 달성에 직접 도움이 되는 본론 질문
- 피해야 할 주제: 상황에 따라 불편하거나 역효과가 나는 것들
- tip: 이 특정 상황에 맞는 실용적인 조언 (진부하지 않게)`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      max_tokens: 600,
      response_format: { type: "json_object" },
      messages: [{ role: "user", content: prompt }],
    });

    const data = JSON.parse(response.choices[0].message.content!);
    return NextResponse.json(data);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "생성 중 오류가 발생했어요" }, { status: 500 });
  }
}
