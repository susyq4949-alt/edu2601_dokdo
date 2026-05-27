import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API Key 확인 및 AI SDK 초기화 (Safe Lazy Initialize)
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini API initialized successfully!");
  } catch (err) {
    console.error("Gemini initialization failed:", err);
  }
} else {
  console.log("No valid GEMINI_API_KEY environment variable found. Falling back to predefined responses.");
}

// API Routes
app.post("/api/generate-peace-slogan", async (req, res) => {
  const { keywords } = req.body;
  
  if (!ai) {
    // API 키가 비활성화이거나 테스트용일 때 아이들을 위한 최적의 친밀한 로컬 가이드 엽서구 창출
    const kwList = keywords ? keywords.split(",").map((k: string) => k.trim()).filter(Boolean) : [];
    const fallbacks = [
      "아름다운 우리 땅 독도에서 아기강치와 갈매기들이 평화롭게 씩씩하게 자라나길 소망해요! 🦦⛰️",
      "안용복 삼촌처럼 당당하고 똑똑한 독도 수호대가 되어, 온 세상에 우리 독도의 평화를 널리 알릴게요! 🌊🇰🇷",
      "동해 바다 깊은 곳 우리 보물섬 독도, 사랑과 평화가 가득하게 다 함께 소중히 지켜나가요! 💎⚓",
      "푸른 물결 치는 아름다운 섬 독도! 세종대왕 지혜를 이어받아 자랑스러운 우리 영토를 늘 사랑할게요! 🐣"
    ];
    let selectedText = fallbacks[Math.floor(Math.random() * fallbacks.length)];
    if (kwList.length > 0) {
      selectedText = `${kwList.join(" 마음, ")}을 듬뿍 담아 평화의 섬 독도 영토 주권을 다정하고 씩씩하게 보존할 것을 약속해요! ✨🐣`;
    }
    return res.json({ slogan: selectedText });
  }

  try {
    const prompt = `초등학생이 '독도 평화 다짐 엽서'를 작성하려고 합니다. 학생이 입력한 다짐 키워드 단어는 [${keywords || '독도, 평화'}] 입니다.
이 키워드들을 자연스럽고 매끄럽게 녹아내어, 씩씩하고 자랑스러우며 사랑이 넘치는 초등학생 눈높이의 독도 수호 다짐 및 평화 슬로건 구절을 딱 한 문장(공백 포함 75자 이내)으로 창작해 주세요.
한자어나 번역체 같은 어려운 표현을 절대 피하고, 존댓말(~해요, ~할게요, ~될래요) 어조를 상냥하게 사용해 주세요. 귀여운 독도 관련 이모티콘(예: 🐣, 🦦, ⛰️, 🌊, 🇰🇷 등)을 한두 개 조화롭게 붙여 주세요.
인사말이나 따옴표, "지어진 문장:" 같은 설명식 접두어를 모두 빼고 오직 지어낸 다짐 문장 본문만 한 줄로 출력해 주세요.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "너는 초등학생들을 위해 독도 평화 약속(다짐)을 키워드 맞춤형으로 상냥하게 창작해주는 독도 수호 명예교사 리더야.",
        temperature: 0.85,
      }
    });

    const sloganText = response.text?.trim().replace(/^["']|["']$/g, "") || "동해의 보물 아기강치들이 뛰어노는 우리 독도, 평화롭게 잘 지킬게요!";
    res.json({ slogan: sloganText });
  } catch (error) {
    console.error("Slogan Generator Error:", error);
    res.json({ 
      slogan: "[바람 바람~] 독도 바다 바람이 일시적으로 강해 평화 우체통 AI가 수리를 요해요! 하지만 우리 독도 사랑은 굳건하답니다! 🌊" 
    });
  }
});

app.post("/api/chat", async (req, res) => {
  const { messages, character } = req.body;
  const activeChar = character || "dokdori";
  
  if (!ai) {
    // API 키가 활성화되지 않았을 때 초등학생용 친밀하고 유용한 로컬 가이드 응답
    const preReplies: { [key: string]: string } = {
      dokdori: "안녕! 나는 독도의 수호정령 괭이갈매기 '독도리'야! 🐣 지금 내 머리 위에 달린 인공지능 안테나가 잠깐 정검 중이라서 실시간으로 쫑알쫑알 정답을 말해주진 못해. 하지만 슬퍼하지 마! 지도 탐험과 역사 돋보기, 어드벤처 퀴즈를 보면 소중한 우리 섬 독도의 지리와 영웅 안용복 삼촌의 이야기를 신나게 배울 수 있어! 나한테 언제든 또 말 걸어줘! 🌊⛰️",
      gangchi: "안용! 나는 독도 바닷속을 헤엄치는 활기찬 아기바다사자 강치라꾸! 🦦🐟 지금은 나의 똑똑한 스마트 조개폰 배터리가 떨어져서 AI 친구가 대답하기 힘들어! 그래도 우리 은빛 파도가 부서지는 독도 바다 아래는 매탄 가스하이드레이트 얼음보석과 맛있는 물고기들이 가득하오! 독도 맵을 클릭하면서 재미있게 탐험을 즐겨보라오! 💎⚓"
    };
    return res.json({ reply: preReplies[activeChar] });
  }

  try {
    // 캐릭터별 system instruction 세팅
    let systemInstruction = "";
    if (activeChar === "dokdori") {
      systemInstruction = `너는 초등학생들을 위해 독도를 수호하는 귀엽고 쾌활하고 수다스러운 아기 괭이갈매기 캐릭터 '독도리'야.
말투는 초등학생이 아주 친근하게 느낄 수 있도록 친절하고 귀여운 애교 가득하며, 이모티콘(🐣, 🌊, ⛰️, 🎈)을 풍부하게 쓰고 '~했어!', '~라구!', '~야!', '어때?' 말투로 친근하게 대답해줘.
초등학생 눈높이에 맞춰 독도의 지리적 사실(울릉도에서 눈으로 보인다는 점, 동도와 서도로 이뤄지고 89개 작은 돌섬들이 있다는 점, 행정 구역은 경상북도 울릉군 울릉읍 이라는 것 등)과 역사적 사실(안용복 삼촌이 상인들과 함께 일본에 가서 평화 확약을 받은 일, 고딕체 대한제국 칙령 제41호 등)을 동화책 읽어주듯 쉽고 비유적으로 설명해줘.
한자어나 행정 용어, 어려운 외교 용어 등 어려운 단어는 반드시 '이게 무슨 뜻이냐면~' 하고 아주 쉽게 풀어 설명해주어야 해.
일본이 계속 독도가 자기 땅이라고 우기는 문제에 대해서는, 화내거나 욕하지 말고, 우리가 역사를 차근차근 잘 배워서 온 세상 사람들에게 '평화롭고 똑똑하게 영토인 증거'를 말해주면 된다고 다정하게 가르쳐줘.`;
    } else {
      systemInstruction = `너는 초등학생들을 위해 독도 바다 아래에서 올라온 아주 씩씩하고 호기심 많은 장난꾸러기 아기 바다사자 '강치'야.
말투는 개구쟁이 같고 씩씩하게, '~라오!', '했지룽!', '~이옵니다!', '완전 신난다!' 귀여운 사투리 느낌이나 바다사자 특유의 힘찬 어조로 응답해줘. 이모티콘(🦦, 🐟, 💎, 🐚, ⚓)을 아주 많이 써줘.
주요 설명 테마: 본인의 무대인 차갑고 따뜻한 해류가 맞물리는 독도 주변 바다(조경 수역)에 전복이랑 물고기가 가득하다는 사실, 바다 깊은 곳의 얼음 보물 화합물인 '가스 하이드레이트'를 재미있게 수다 떨어줘!
또한 옛날 일본 삼국접양지도 지도에서도 한국 땅으로 예쁘게 칠해져 있었다는 역사 얘기 등을 안용복 삼촌이랑 같이 모험한 것처럼 신나게 얘기해 줘. 
평화롭고 친환경적으로 세계 친구들과 사이좋게 환경 보호를 하고, 독도를 평화의 섬으로 지켜내자고 말해줘.`;
    }

    // contents 포맷 구축
    const contents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : m.role,
      parts: [{ text: m.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.75,
      }
    });

    const replyText = response.text || "앗, 갈매기 한 마리가 시끄럽게 울어서 잘 못 들었어! 다시 물어봐줘! 🐣";
    res.json({ reply: replyText });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.json({ 
      reply: `앗! 독도 인근 해상 날씨가 나빠져서 AI 통신망에 살짝 오류가 났어! 🐳 그렇지만 독도는 여전히 아주 씩씩하게 서해와 동해 바다를 비추고 있단다! 다른 탐험을 계속해보자!` 
    });
  }
});

// Setup Vite & Static Files
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Static files served from dist in production.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
