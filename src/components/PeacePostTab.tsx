import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Smile, PlusCircle, Trash2, Heart, Shield } from "lucide-react";
import { Slogan } from "../types";

export default function PeacePostTab() {
  const [nickname, setNickname] = useState("");
  const [text, setText] = useState("");
  const [selectedEmoji, setSelectedEmoji] = useState("🐣");
  const [selectedColor, setSelectedColor] = useState("bg-[#FFFBEB] border-amber-300 text-amber-900");
  
  const [slogans, setSlogans] = useState<Slogan[]>([]);

  // AI 슬로건 생성기 상태 관리
  const [aiKeywords, setAiKeywords] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showAiInput, setShowAiInput] = useState(false);

  const handleGenerateSlogan = async () => {
    if (aiKeywords.trim() === "") {
      alert("다짐에 넣고 싶은 예쁜 키워드 단어들을 쉼표(,)로 나눠서 입력해 주라오! 🐣");
      return;
    }
    
    setIsGenerating(true);
    try {
      const response = await fetch("/api/generate-peace-slogan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ keywords: aiKeywords }),
      });
      const data = await response.json();
      if (data && data.slogan) {
        setText(data.slogan);
        setShowAiInput(false);
      }
    } catch (err) {
      console.error("AI Slogan Error:", err);
      alert("독도 기상 상태가 나빠 인공지능이 응답하지 못했어요! 수동 입력을 즐겨주라오! 🌊");
    } finally {
      setIsGenerating(false);
    }
  };

  // 드래그앤드롭을 위한 포인터 상태 관리
  const boardRef = useRef<HTMLDivElement>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [sloganStart, setSloganStart] = useState({ x: 0, y: 0 });

  const handlePointerDown = (e: React.PointerEvent, slogan: Slogan) => {
    // 버튼 등을 누르는 중엔 드래그 방지
    if ((e.target as HTMLElement).closest("button")) return;

    setDraggingId(slogan.id);
    setDragStart({ x: e.clientX, y: e.clientY });
    setSloganStart({ x: slogan.x, y: slogan.y });

    const target = e.currentTarget as HTMLElement;
    target.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent, slogan: Slogan) => {
    if (draggingId !== slogan.id) return;
    if (!boardRef.current) return;

    const boardRect = boardRef.current.getBoundingClientRect();
    if (boardRect.width === 0 || boardRect.height === 0) return;

    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;

    const dxPercent = (dx / boardRect.width) * 100;
    const dyPercent = (dy / boardRect.height) * 100;

    let nextX = sloganStart.x + dxPercent;
    let nextY = sloganStart.y + dyPercent;

    // 칠판 가두리 내로 정밀 가두기 (넘침 방지)
    nextX = Math.max(1, Math.min(76, nextX));
    nextY = Math.max(1, Math.min(78, nextY));

    setSlogans((prev) =>
      prev.map((s) => (s.id === slogan.id ? { ...s, x: nextX, y: nextY } : s))
    );
  };

  const handlePointerUp = (e: React.PointerEvent, slogan: Slogan) => {
    if (draggingId === slogan.id) {
      setDraggingId(null);
      const target = e.currentTarget as HTMLElement;
      target.releasePointerCapture(e.pointerId);

      // functional update를 활용하여 완벽한 최신 상태를 스틸클로저 이슈 없이 스토리지에 즉시 보존
      setSlogans((prev) => {
        localStorage.setItem("dokdo_peace_slogans", JSON.stringify(prev));
        return prev;
      });
    }
  };

  // 노란색, 사랑스러운 핑크색, 아쿠아 민트, 시원한 동해 바다 색상 테마들!
  const colorOptions = [
    { class: "bg-[#FFFDF0] border-amber-300 text-amber-950", label: "노랑 💛" },
    { class: "bg-[#FFF5F5] border-rose-300 text-rose-950", label: "러블리 핑크 💖" },
    { class: "bg-[#F0FDF4] border-emerald-300 text-emerald-950", label: "요정 연두 💚" },
    { class: "bg-[#EFF6FF] border-blue-300 text-blue-950", label: "동해 바다 💙" }
  ];

  const emojiOptions = ["🐣", "🦦", "⛰️", "🇰🇷", "💖", "🐟", "🍤", "🦑", "🦁", "🎈"];

  // 최초 로컬스토리지 복구 및 프리셋 데이터 구성
  useEffect(() => {
    const saved = localStorage.getItem("dokdo_peace_slogans");
    if (saved) {
      try {
        setSlogans(JSON.parse(saved));
      } catch (err) {
        console.error(err);
      }
    } else {
      // 기본 포스트잇 3개 부착해놓기!
      const initialSlogans: Slogan[] = [
        {
          id: "seed-1",
          nickname: "오징어대왕 삼촌",
          text: "독도 바다는 세상에서 해산물이 가장 가득하고 아름답다꾸! 쓰레기는 절대 버리지 말라꾸! 🦑",
          color: "bg-[#FFFDF0] border-amber-300 text-amber-950",
          emoji: "🦑",
          x: 10,
          y: 20,
          createdAt: new Date().toLocaleDateString()
        },
        {
          id: "seed-2",
          nickname: "독도리 친구",
          text: "독도는 세종대왕 한글 조선의 책에도 버젓이 나와 있는 신비한 우리 영토! 우리가 다 같이 수호하자! ⛰️",
          color: "bg-[#EFF6FF] border-[#93C5FD] text-[#1E3A8A]",
          emoji: "⛰️",
          x: 45,
          y: 12,
          createdAt: new Date().toLocaleDateString()
        },
        {
          id: "seed-3",
          nickname: "강치의 명예후예",
          text: "사랑스러운 아기 바다사자 강치가 독도 바닷속에서 온 누리 전복을 먹으며 평화롭게 헤엄칠 수 있도록 응원하오! 🦦",
          color: "bg-[#F0FDF4] border-emerald-300 text-emerald-950",
          emoji: "🦦",
          x: 52,
          y: 45,
          createdAt: new Date().toLocaleDateString()
        }
      ];
      setSlogans(initialSlogans);
      localStorage.setItem("dokdo_peace_slogans", JSON.stringify(initialSlogans));
    }
  }, []);

  const saveSlogans = (newSlogans: Slogan[]) => {
    setSlogans(newSlogans);
    localStorage.setItem("dokdo_peace_slogans", JSON.stringify(newSlogans));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nickname.trim() === "" || text.trim() === "") return;

    // 칠판 경계 내 무작위 배치
    const newX = Math.floor(Math.random() * 55) + 6; // 6% ~ 61%
    const newY = Math.floor(Math.random() * 52) + 12; // 12% ~ 64%

    const newSlogan: Slogan = {
      id: Math.random().toString(),
      nickname: nickname.trim(),
      text: text.trim(),
      color: selectedColor,
      emoji: selectedEmoji,
      x: newX,
      y: newY,
      createdAt: new Date().toLocaleDateString()
    };

    const updated = [newSlogan, ...slogans];
    saveSlogans(updated);
    
    // 입력 리셋
    setNickname("");
    setText("");
  };

  const handleDelete = (id: string) => {
    const filtered = slogans.filter((s) => s.id !== id);
    saveSlogans(filtered);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      
      {/* 폼 컨트롤 영역 */}
      <div className="lg:col-span-4 bg-white rounded-[32px] p-6 border-4 border-blue-100 card-shadow flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-black bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full w-fit border border-yellow-300 font-jua">
            우체통 & 아이디어 보드 📮
          </span>
          <h3 className="text-2xl font-jua text-blue-900 leading-snug">
            평화의 엽서 부착하기
          </h3>
          <p className="text-sm text-blue-950 opacity-80 font-bold leading-relaxed">
            독도를 멋지게 지키자는 한마디 다짐, 나만의 슬로건을 알록달록 스티커 메모지로 칠판에 붙여서 다른 친구들과 기쁨을 나눠보세요!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* 닉네임 */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-black text-slate-800 font-jua">익명 필명 이름</label>
            <input
              type="text"
              placeholder="예: 독도 수호대 꼬마팬"
              maxLength={12}
              className="px-4 py-3 bg-slate-50 border-2 border-slate-900 rounded-xl font-bold text-slate-900 focus:outline-blue-500 text-base"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              required
            />
          </div>

          {/* 슬로건 본문 */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <label className="text-sm font-black text-slate-800 font-jua">독도 평화 다짐 (엽서 내용)</label>
              <button
                type="button"
                onClick={() => setShowAiInput(!showAiInput)}
                className={`text-xs font-jua py-1.5 px-3 rounded-lg border-2 border-slate-900 transition-all cursor-pointer flex items-center gap-1 active:scale-95 ${
                  showAiInput 
                    ? "bg-rose-100 text-rose-700 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]" 
                    : "bg-rose-50 text-rose-600 hover:bg-rose-100 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:scale-105"
                }`}
              >
                <span>🪄 AI 다짐 뚝딱! 생성하기</span>
              </button>
            </div>

            <AnimatePresence>
              {showAiInput && (
                <motion.div
                  initial={{ opacity: 0, height: 0, scale: 0.95 }}
                  animate={{ opacity: 1, height: "auto", scale: 1 }}
                  exit={{ opacity: 0, height: 0, scale: 0.95 }}
                  className="overflow-hidden"
                >
                  <div className="bg-rose-50/50 p-3 rounded-2xl border-2 border-dashed border-rose-300 flex flex-col gap-2 mt-1 mb-2">
                    <span className="text-[11px] font-bold text-rose-700 font-jua flex items-center gap-1">
                      💡 넣고 싶은 단어들을 쉼표(,)로 구분해서 적어주라오!
                    </span>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="예: 평화, 강치, 지키기, 보물섬"
                        className="grow px-3 py-1.5 bg-white border border-slate-300 focus:border-slate-950 focus:outline-none rounded-lg text-xs font-bold"
                        value={aiKeywords}
                        onChange={(e) => setAiKeywords(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleGenerateSlogan();
                          }
                        }}
                      />
                      <button
                        type="button"
                        disabled={isGenerating}
                        onClick={handleGenerateSlogan}
                        className="bg-rose-500 hover:bg-rose-600 border border-slate-950 text-white font-jua text-xs py-1.5 px-3 rounded-lg transition-transform active:scale-95 flex items-center gap-1 cursor-pointer shrink-0 disabled:opacity-50 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                      >
                        {isGenerating ? (
                          <span className="animate-spin inline-block">⏳</span>
                        ) : (
                          "작성! ✨"
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <textarea
              placeholder="독도를 사랑하는 나의 생각을 한 줄 남겨주라오! (예: 안용복 삼촌처럼 당당하게 역사를 공부해요)"
              maxLength={100}
              rows={3}
              className="px-4 py-3 bg-slate-50 border-2 border-slate-900 rounded-xl font-bold text-slate-900 focus:outline-blue-500 text-base resize-none"
              value={text}
              onChange={(e) => setText(e.target.value)}
              required
            />
          </div>

          {/* 이모지 선택 */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-black text-slate-800 font-jua">엽서 대표 스티커!</label>
            <div className="flex flex-wrap gap-2.5 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              {emojiOptions.map((em) => (
                <button
                  type="button"
                  key={em}
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-lg hover:bg-white border-2 transition-all cursor-pointer ${
                    selectedEmoji === em ? "bg-yellow-100 border-slate-950 scale-110 card-shadow-xs" : "border-transparent"
                  }`}
                  onClick={() => setSelectedEmoji(em)}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>

          {/* 포스트잇 색상 고르기 */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-black text-slate-800 font-jua">메모지 색 마법</label>
            <div className="grid grid-cols-2 gap-2">
              {colorOptions.map((col) => (
                <button
                  type="button"
                  key={col.class}
                  className={`py-2 px-3.5 border-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${col.class} ${
                    selectedColor === col.class ? "border-slate-950 card-shadow-xs font-extrabold" : "opacity-80 border-slate-200"
                  }`}
                  onClick={() => setSelectedColor(col.class)}
                >
                  {col.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            id="slogan-submit-button"
            className="w-full py-3.5 bg-orange-500 hover:bg-orange-600 border-2 border-slate-900 text-white font-jua text-base rounded-2xl card-shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
          >
            <PlusCircle className="w-5 h-5 text-white" />
            우리칠판에 엽서 붙이기! 📌
          </button>
        </form>
      </div>

      {/* 포스트잇 메모 칠판 벽면 영역 */}
      <div className="lg:col-span-8 bg-[#1E3F35] rounded-[36px] p-6 card-shadow border-[12px] border-[#78350F] relative h-[560px] md:h-[630px] overflow-hidden" style={{ backgroundImage: "radial-gradient(#153128 1px, transparent 1px)", backgroundSize: "20px 20px" }}>
        
        {/* 가상 칠판 분필 받침 홈 */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-[#5F290B]" />
        
        <div className="absolute top-4 left-4 bg-emerald-950/80 backdrop-blur px-3.5 py-1.5 rounded-full border-2 border-slate-950 text-xs font-jua text-emerald-100 z-10 flex items-center gap-1 shadow">
          <Shield className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span>꼬마 독도 수호대 명예 자유 평화게시판</span>
        </div>

        {slogans.length === 0 ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-teal-100/40 gap-4">
            <Smile className="w-16 h-16 animate-bounce" />
            <span className="text-sm font-bold font-jua">초청 엽서 칠판이 텅 비었다꾸! 한마디 남겨달라꾸!</span>
          </div>
        ) : (
          /* 실제로 포스트잇들이 분포하는 곳 */
          <div ref={boardRef} className="w-full h-full relative cursor-default mt-6">
            <AnimatePresence>
              {slogans.map((slogan) => (
                <motion.div
                  key={slogan.id}
                  initial={{ opacity: 0, scale: 0.7, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  onPointerDown={(e) => handlePointerDown(e, slogan)}
                  onPointerMove={(e) => handlePointerMove(e, slogan)}
                  onPointerUp={(e) => handlePointerUp(e, slogan)}
                  className={`absolute p-4 rounded-xl border-2 border-slate-950 flex flex-col gap-1.5 w-[160px] md:w-[200px] select-none transition-shadow ${
                    draggingId === slogan.id 
                      ? `${slogan.color} cursor-grabbing z-50 shadow-2xl scale-105` 
                      : `${slogan.color} cursor-grab z-10 hover:scale-105 hover:z-20 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`
                  }`}
                  style={{
                    left: `${slogan.x}%`,
                    top: `${slogan.y}%`,
                    transform: draggingId === slogan.id 
                      ? "rotate(0deg) scale(1.05)" 
                      : `rotate(${(parseInt(slogan.id.charCodeAt(0).toString()) % 12) - 6}deg)`,
                    touchAction: "none"
                  }}
                >
                  {/* 포스트잇 고정용 가상 핀 */}
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-rose-500 rounded-full border-2 border-slate-950 shadow" />

                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="flex items-center gap-1">
                      <span>{slogan.emoji}</span>
                      <strong className="text-slate-900 truncate max-w-[90px]">{slogan.nickname}</strong>
                    </span>
                    <button
                      className="text-red-600 hover:text-red-900 p-0.5 rounded cursor-pointer transition-colors"
                      onClick={() => handleDelete(slogan.id)}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* 포스트잇 슬로건 글씨 */}
                  <p className="font-bold text-sm leading-relaxed py-1 text-slate-900 break-keep">
                    "{slogan.text}"
                  </p>

                  <div className="border-t border-dashed border-slate-900/20 text-xs text-right font-black pt-1.5 flex justify-end items-center gap-0.5 text-slate-700">
                    <Heart className="w-3 h-3 text-red-500 fill-red-500" />
                    <span>독도리 {slogan.createdAt}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* 칠판 최하단 가이드 */}
        <div className="absolute bottom-4 left-4 right-4 text-center text-xs text-emerald-200/50 font-bold font-jua">
          🍀 엽서 구석탱이에 있는 작은 휴지통(🗑️) 버튼을 누르면 이 종이를 언제든 조용히 뗄 수 있어!
        </div>

      </div>
    </div>
  );
}
