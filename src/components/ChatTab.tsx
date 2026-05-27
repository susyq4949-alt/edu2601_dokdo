import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Sparkles, MessageSquare, AlertCircle } from "lucide-react";
import { Message, CharacterType } from "../types";

export default function ChatTab() {
  const [character, setCharacter] = useState<CharacterType>("dokdori");
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  // 캐릭터 기본 시작 인사말 설정
  useEffect(() => {
    const welcomeMessages: { [key: string]: string } = {
      dokdori: "안녕! 🐣 나는 매일 매일 독도 등대 위에 날아와 파도를 구경하는 장난꾸러기 아기 괭이갈매기 '독도리'라구 상봉해! 독도 지리나 신기한 옛날 역사에 대해 나한테 무엇이든 재미있게 물어봐줘! 내가 친절한 목소리로 지식을 쫑알쫑알 설명해줄게! 준비 완료! 🌊⛰️",
      gangchi: "안용! 🦦🐟 나는 세차게 부서지는 파도를 타고 독도 해저 동굴에서 수영해 올라온 귀염둥이 바다사자 '강치'라고 하오! 독도 앞바다 오징어 이야기, 불타는 얼음이나 기묘한 전설들이 궁금하면 나한테 다 일러바치라오! 씩씩하게 알려주겠이옵니다! 💎🐚"
    };

    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: welcomeMessages[character],
        timestamp: new Date()
      }
    ]);
  }, [character]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 추천 단골 질문 목록
  const recommendedQuestions = {
    dokdori: [
      { text: "독도 주소가 따로 있나요? 📮", q: "독도 주소가 따로 있나요? 어디에 있어요?" },
      { text: "세종실록지리지에는 뭐라고 적혔나요? 📖", q: "조선시대 보물책 '세종실록지리지'에는 독도가 우리 영토라고 뭐라고 설명되어 있어?" },
      { text: "이사부 장군은 어떻게 우산국을 이겼어? 🦁", q: "신라 이사부 장군 삼촌이 나무 사자를 타고 우산국을 독도 땅으로 편입시킨 스토리가 뭐야?" }
    ],
    gangchi: [
      { text: "불타는 얼음 가스하이드레이트가 뭐야? 🔥", q: "독도 바다 삼천미터 밑에 가라앉아 불타는 청정 얼음 가스 하이드레이트가 뭐야? 진짜 불이 붙어?" },
      { text: "조경수역에는 어떤 고기가 살아? 🐟", q: "차가운 물 따뜻한 물이 만나서 춤추는 조경 수역에는 어떤 보물 물고기들이 파티를 벌이고 있어?" },
      { text: "안용복 삼촌 장군 담판 얘기해줘! 🛶", q: "단신으로 일본 막부를 상대로 독도를 보위해온 백성 짱인 안용복 삼촌의 든든한 일대기를 들려줘!" }
    ]
  };

  const handleSendMessage = async (textToSend: string) => {
    if (textToSend.trim() === "" || isLoading) return;

    // 1. 유저 메시지 렌더링
    const userMessage: Message = {
      id: Math.random().toString(),
      role: "user",
      content: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      // 2. 서버 사이드 Gemini AI Proxy 호출
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content
          })),
          character: character
        })
      });

      const data = await response.json();
      
      const botMessage: Message = {
        id: Math.random().toString(),
        role: "assistant",
        content: data.reply || "미안해, 바다 너머로 바람이 슝 불어서 갈매기 소리 때문에 질문을 흘려들었어 다시 알려줘!",
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error(err);
      const errorMessage: Message = {
        id: "err-" + Math.random(),
        role: "assistant",
        content: "앗! 파도가 너무 세서 AI 조개 통신망이 정전되었나봐! 독도는 여전히 평화롭지만 잠시 후 다시 질문해줘! 😭",
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      
      {/* 캐릭터 선택 파트 외 수호대장 정보 */}
      <div className="lg:col-span-4 flex flex-col gap-6 justify-between">
        <div className="bg-white rounded-[32px] p-6 border-4 border-blue-100 card-shadow flex flex-col gap-4">
          <h4 className="text-base font-black text-slate-800 uppercase tracking-widest flex items-center gap-1.5 font-jua">
            <Sparkles className="w-5 h-5 text-yellow-500 animate-pulse" />
            대화 상대 선택
          </h4>
          
          <div className="flex flex-col gap-3">
            {/* 1. 독도리 버튼 */}
            <button
              className={`p-4 rounded-2xl text-left transition-all flex items-center gap-3.5 border-2 cursor-pointer ${
                character === "dokdori"
                  ? "bg-blue-50 border-blue-500 text-blue-900 font-bold scale-[1.01] card-shadow-sm"
                  : "bg-white border-slate-200 hover:border-slate-400 text-slate-500"
              }`}
              onClick={() => {
                if (!isLoading) setCharacter("dokdori");
              }}
            >
              <div className="w-14 h-14 rounded-full bg-blue-100 border-2 border-slate-900 flex items-center justify-center text-3xl shrink-0 animate-bounce" style={{ animationDuration: "3s" }}>
                🐣
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-base font-jua text-slate-900 flex items-center gap-1.5">
                  갈매기 '독도리'
                  {character === "dokdori" && (
                    <span className="text-xs bg-blue-500 text-white font-jua px-2.5 py-0.5 rounded-full border border-slate-900">톡!</span>
                  )}
                </span>
                <span className="text-sm text-slate-700 leading-tight font-bold">
                  지리 상식, 등대, 역사 비밀을 친절하고 애교 있게 들려줄게!
                </span>
              </div>
            </button>

            {/* 2. 강치 버튼 */}
            <button
              className={`p-4 rounded-2xl text-left transition-all flex items-center gap-3.5 border-2 cursor-pointer ${
                character === "gangchi"
                  ? "bg-amber-50 border-amber-400 text-amber-950 font-bold scale-[1.01] card-shadow-sm"
                  : "bg-white border-slate-200 hover:border-slate-400 text-slate-500"
              }`}
              onClick={() => {
                if (!isLoading) setCharacter("gangchi");
              }}
            >
              <div className="w-14 h-14 rounded-full bg-amber-100 border-2 border-slate-900 flex items-center justify-center text-3xl shrink-0 animate-bounce" style={{ animationDuration: "4s" }}>
                🦦
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-base font-jua text-slate-900 flex items-center gap-1.5">
                  바다사자 '강치'
                  {character === "gangchi" && (
                    <span className="text-xs bg-amber-500 text-white font-jua px-2.5 py-0.5 rounded-full border border-slate-900">톡!</span>
                  )}
                </span>
                <span className="text-sm text-slate-700 leading-tight font-bold">
                  은빛 어장, 불타는 가스얼음 등 바다 보물 이야기를 들려줄게!
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* 대화 팁 경고 안내 */}
        <div className="bg-[#EFF6FF] p-6 rounded-[32px] border-4 border-blue-100 text-sm text-blue-900 flex flex-col gap-2.5 card-shadow">
          <div className="flex items-center gap-1.5 font-jua text-blue-900 text-base">
            <AlertCircle className="w-4 h-4 text-blue-600" />
            슬기로운 어린이 자치 안내 🏛️
          </div>
          <p className="leading-relaxed font-bold">
            독도는 화를 내거나 감정적으로 우기기보다, 진짜 주소와 세종대왕 책에 기록된 구체적인 역사 기록, 그리고 조상들의 씩씩한 행적을 **똑똑하게 학습해서 논리적으로 알려주는 것**이 독도를 수호하는 최고의 보물 열쇠이자 무기랍니다!
          </p>
        </div>
      </div>

      {/* 실시간 챗 보드 영역 */}
      <div className="lg:col-span-8 flex flex-col justify-between bg-white rounded-[32px] p-4.5 border-4 border-slate-950 card-shadow h-[550px] md:h-[620px]">
        
        {/* 대화 타임라인 */}
        <div id="chat-conversation-area" className="grow overflow-y-auto p-2 pr-4 flex flex-col gap-4">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`flex gap-3 max-w-[85%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
              >
                {/* 챗봇 프로필 노출 */}
                {msg.role === "assistant" && (
                  <div className="w-11 h-11 rounded-full overflow-hidden bg-sky-50 card-shadow-sm border-2 border-slate-900 shrink-0 flex items-center justify-center text-2xl font-bold">
                    {character === "dokdori" ? "🐣" : "🦦"}
                  </div>
                )}

                <div className="flex flex-col gap-0.5">
                  {msg.role === "assistant" && (
                    <span className="text-xs font-jua text-slate-500 pl-1">
                      {character === "dokdori" ? "갈매기 독도리" : "수사자 강치"}
                    </span>
                  )}
                  {/* 말풍선 본문 */}
                  <div
                    className={`p-4 rounded-2xl text-sm md:text-base leading-relaxed whitespace-pre-wrap font-bold border-2 ${
                      msg.role === "user"
                        ? "bg-blue-500 text-white border-blue-600 rounded-tr-none card-shadow-xs"
                        : "bg-slate-50 text-slate-900 border-slate-200 rounded-tl-none card-shadow-xs"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {/* 로딩 파동 인디케이터 */}
          {isLoading && (
            <div className="flex gap-3 max-w-[85%] mr-auto items-center">
              <div className="w-11 h-11 rounded-full bg-slate-50 border-2 border-slate-900 shrink-0 flex items-center justify-center text-xl">
                🏝️
              </div>
              <div className="bg-slate-50 p-3.5 rounded-2xl rounded-tl-none border-2 border-slate-200 text-slate-500 text-sm italic flex items-center gap-1.5 font-bold">
                <span className="flex h-2.5 w-2.5 rounded-full bg-sky-400 animate-ping" />
                <span>{character === "dokdori" ? "독도리가 큰 날개로 파닥 생각하는 중..." : "강치가 영차바다 밑 지식을 구출하는 중..."}</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* 챗방 팁: 추천 단골 질문 버튼들 */}
        <div className="p-3.5 flex flex-wrap gap-2 border-2 border-blue-100 bg-blue-50/50 rounded-2xl mb-3 mt-2">
          <span className="text-xs font-jua text-blue-900 w-full mb-1 pl-1">
            🤔 어린이 추천 탐색 질문 퀴즈
          </span>
          {recommendedQuestions[character].map((rec, i) => (
            <button
              key={i}
              className="text-xs font-bold text-blue-900 bg-white border-2 border-slate-900 hover:bg-slate-100 tracking-tight py-1.5 px-3.5 rounded-full cursor-pointer active:scale-95 transition-all card-shadow-xs"
              onClick={() => handleSendMessage(rec.q)}
              disabled={isLoading}
            >
              {rec.text}
            </button>
          ))}
        </div>

        {/* 인풋 컨트롤 바 */}
        <div className="flex gap-2.5 items-center">
          <input
            type="text"
            placeholder={
              character === "dokdori"
                ? "갈매기 독도리에게 한글로 질문을 남기라구! (예: 울릉도에서 진짜 보여?)"
                : "강치에게 바다 보물에 대해 궁금한 것들을 질문해오!"
            }
            className="grow px-4.5 py-3.5 bg-slate-50 border-2 border-slate-900 rounded-2xl text-sm md:text-base font-bold focus:outline-none focus:border-blue-500 focus:bg-white transition-all shadow-inner"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSendMessage(inputValue);
            }}
            disabled={isLoading}
          />
          <button
            id="send-chat-button"
            className="p-3.5 h-[52px] w-[52px] flex items-center justify-center bg-orange-500 hover:bg-orange-600 border-2 border-slate-900 active:scale-95 text-white rounded-2xl card-shadow transition-all cursor-pointer"
            onClick={() => handleSendMessage(inputValue)}
            disabled={isLoading || inputValue.trim() === ""}
          >
            <Send className="w-5.5 h-5.5 text-white stroke-[2.5]" />
          </button>
        </div>

      </div>
    </div>
  );
}
