import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Calendar, User, Search, FileText, Sparkles } from "lucide-react";

interface HistoryEvent {
  year: string;
  title: string;
  hero: string;
  characterChat: string; // 캐릭터가 말해주는 쉬운 말구절
  content: string; // 주요 설명
  evidence: string; // 역사학적 증거/의의
  imagePrompt: string; // 이미지 상상 캡션
  color: string;
}

export default function HistoryTab() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showDocLens, setShowDocLens] = useState(false);

  const historyEvents: HistoryEvent[] = [
    {
      year: "서기 512년 (삼국시대)",
      title: "이사부 장군의 '나무 사자 대작전'! 🦁",
      hero: "지혜로운 신라 이사부 장군",
      characterChat: "어흥~! 항복하지 않으면 무서운 사자 인형을 바다에 풀겠다꾸! 이 지혜로운 작전 덕분에 울릉도와 독도가 신라 땅의 역사가 되기 시작했어!",
      content: "독도는 삼국시대부터 한반도의 영토가 되었어요! 신라 지증왕 시절, 지혜로운 이사부 장군님은 거칠고 용감한 우산국(울릉도와 독도) 사람들을 평화롭게 보듬기 위해 아주 커다란 '나무 사자 인형'을 백 척의 군함에 잔뜩 싣고 갔어요. '항복하지 않으면 이 무서운 맹수를 풀어 너희를 사냥하겠다!'고 하자, 사자를 처음 본 섬나라 사람들은 깜짝 놀라 다치지 않고 신라와 평화롭게 하나가 되었답니다.",
      evidence: "우리나라에서 가장 오래되고 유명한 역사책인 '삼국사기'(1145년 편찬) 신라본기 지증왕 13년 조에 명명백백하게 기록된 움직일 수 없는 진짜 역사적 사실이에요!",
      imagePrompt: "나무로 정성스럽게 깎아 만든 수십 개의 사자 인형을 배 위에 싣고 위풍당당하게 바다를 건너가는 신라 사령관 이사부 장군",
      color: "bg-[#FFFDE6] border-yellow-300 text-yellow-950"
    },
    {
      year: "1454년 (조선시대)",
      title: "기적의 국가 비밀문서, 세종실록지리지 속 독도! 📖",
      hero: "세종대왕님과 사관들",
      characterChat: "글자를 만드신 우리의 멋진 세종대왕님의 공식 백과사전에도 '울릉도와 독도 두 섬은 거리가 너무 가깝지 않아도 날씨가 맑으면 아주 선명히 보인다'라고 기록되어 있어!",
      content: "조선 시대 최고의 행정 지리 꿀백과 '세종실록지리지'(권153 강원도 삼척도호부 울진현 조)에는 '우산도(독도)와 무릉도(울릉도) 두 섬이 현의 정동쪽 바다에 있느니라'라고 명시되어 있어요. 두 섬은 서로 거리가 멀지 않아 날씨가 쾌청하고 조용히 맑은 날에는 울릉도 꼭대기에서 독도가 아주 생생하게 두 눈으로 보인다는 정밀 기록까지 남겨져 있어요.",
      evidence: "조선 정부가 15세기 이전부터 이 두 섬의 연결성과 명백한 위치 차이를 파악하고 하나의 고을처럼 꼼꼼하게 다스리며 주권을 누려왔음을 보여주는 결정적 국보급 자료입니다.",
      imagePrompt: "세종대왕의 학자들이 정성스레 먹빛을 묻혀가며 대나무 무늬 고지도를 배경으로 독도를 '우산도'라 꾹꾹 눌러쓰는 보습",
      color: "bg-[#F0FDFA] border-teal-300 text-teal-950"
    },
    {
      year: "1696년 (조선 숙종)",
      title: "안용복 삼촌의 위엄차고 기운찬 대일본 담판! 🛶",
      hero: "수호 영웅 안용복 오징어 어부",
      characterChat: "나는 씩씩한 부산 수군 출신의 울릉도 어부요! 우리 영해에 침범해 전복과 강치를 사냥하던 일본 배를 꾸짖고 일본으로 넘어가 쐐기를 박고 왔다오!",
      content: "동네 어부이자 평범한 한국 청년이었던 안용복 삼촌은 울릉도와 독도 앞바다에 일본 어부들이 침입하는 걸 보고 분노하셨어요! 친구들을 규합하여 배를 타고 일본 돗토리현으로 건너가 관리들과 당당하게 만나 기죽지 않고 담판을 벌였습니다. 안용복 삼촌의 카리스마에 눌려 일본의 최고 지배기관인 에도 막부는 결국 '울릉도와 독도는 조선 땅이 확실하므로 어업을 영구 중단한다'는 정식 금지 문서(도해면허 폐지)를 선포하였습니다.",
      evidence: "이후 일본에서는 '울릉도 독도 도해 금지 조치'를 모든 어부에게 대대적으로 보급하게 되었으며, 안용복 삼촌의 기록은 조선 최고의 사학 기록과 대일본 공식 사서 양쪽에 완벽 교차 검증되는 무기예요.",
      imagePrompt: "흰 도포를 휘날리며 관리를 향해 우리 독도 고지도를 번쩍 들어 올리며 논리적으로 말하는 호걸 안용복 삼촌",
      color: "bg-[#EFF6FF] border-blue-300 text-blue-950"
    }
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? historyEvents.length - 1 : prev - 1));
    setShowDocLens(false);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === historyEvents.length - 1 ? 0 : prev + 1));
    setShowDocLens(false);
  };

  const activeEvent = historyEvents[activeIndex];

  return (
    <div className="flex flex-col gap-6 items-center">
      {/* 귀여운 타임라인 조절기 */}
      <div className="w-full max-w-3xl bg-white rounded-[32px] p-5 flex justify-between items-center gap-2 border-4 border-blue-100 card-shadow">
        <button
          className="p-2 h-11 w-11 flex items-center justify-center bg-white rounded-full card-shadow hover:bg-slate-100 border-2 border-slate-900 text-slate-800 transition-all active:scale-90 cursor-pointer"
          onClick={handlePrev}
        >
          <ChevronLeft className="w-6 h-6 stroke-[3]" />
        </button>
        
        {/* 미니 타임라인 구슬들 */}
        <div className="hidden sm:flex grow items-center justify-around px-2 relative">
          <div className="absolute h-1 bg-blue-100 w-full left-0 right-0 top-1/2 -translate-y-1/2 z-0" />
          {historyEvents.map((ev, i) => (
            <button
              key={ev.year}
              className={`z-10 px-4 py-2 rounded-xl text-sm font-jua transition-all cursor-pointer border-2 ${
                i === activeIndex
                  ? "bg-blue-500 text-white border-blue-600 scale-110 card-shadow"
                  : "bg-white text-slate-500 border-slate-200 hover:border-slate-900 hover:text-slate-900"
              }`}
              onClick={() => {
                setActiveIndex(i);
                setShowDocLens(false);
              }}
            >
              {ev.year.split(" ")[0]}
            </button>
          ))}
        </div>

        <div className="sm:hidden text-center text-base font-black text-blue-600 px-4 font-jua">
          {activeEvent.year}
        </div>

        <button
          className="p-2 h-11 w-11 flex items-center justify-center bg-white rounded-full card-shadow hover:bg-slate-100 border-2 border-slate-900 text-slate-800 transition-all active:scale-90 cursor-pointer"
          onClick={handleNext}
        >
          <ChevronRight className="w-6 h-6 stroke-[3]" />
        </button>
      </div>

      {/* 타임머신 디스플레이 카드 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, x: 45 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -45 }}
          transition={{ duration: 0.4 }}
          className={`w-full max-w-3xl rounded-[36px] border-4 border-slate-900 p-6 md:p-9 ${activeEvent.color} card-shadow flex flex-col gap-6 relative overflow-hidden`}
        >
          {/* 장식용 연도 거대 로고 */}
          <div className="absolute -bottom-10 -right-10 text-9xl font-black text-slate-900/5 select-none font-jua">
            {activeEvent.year.match(/\d+/)?.[0]}
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="flex items-center gap-2 text-sky-900 bg-white px-3.5 py-1.5 rounded-full text-sm font-black card-shadow border-2 border-slate-900">
              <Calendar className="w-4 h-4 text-sky-600" />
              <span>{activeEvent.year}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-800 font-bold text-base">
              <User className="w-4 h-4 text-slate-705" />
              <span>영웅전: <strong className="font-extrabold">{activeEvent.hero}</strong></span>
            </div>
          </div>

          <div>
            <h3 className="text-2xl md:text-3xl font-jua text-slate-950 leading-snug">
              {activeEvent.title}
            </h3>
          </div>

          {/* 캐릭터 말풍선 대화형 브릿지 */}
          <div className="flex gap-4 items-start bg-white rounded-2xl p-5 card-shadow border-2 border-slate-900 relative">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-sky-100 border-2 border-slate-900 shrink-0 flex items-center justify-center font-bold text-3xl text-sky-500 animate-bounce">
              {activeIndex % 2 === 0 ? "🐣" : "🦦"}
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-sky-700 font-extrabold font-jua">
                {activeIndex % 2 === 0 ? "아기 갈매기 독도리 대장" : "귀염둥이 아기강치"}가 들려주는 꿀잼 이야기
              </span>
              <p className="text-sm md:text-base text-sky-950 font-black leading-relaxed italic">
                "{activeEvent.characterChat}"
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-slate-800 text-sm md:text-base leading-relaxed font-bold">
              {activeEvent.content}
            </p>

            {/* 돋보기 눌러서 영토 입증 서류 살펴보기 */}
            <div className="mt-2 bg-white rounded-2xl p-5 card-shadow border-2 border-slate-900">
              <div className="flex justify-between items-center mb-3">
                <span className="flex items-center gap-1.5 text-slate-900 text-sm font-black uppercase tracking-wider font-jua">
                  <FileText className="w-4 h-4 text-sky-500" />
                  움직일 수 없는 진짜 역사적 증거물
                </span>
                <button
                  id="lens-toggle-button"
                  className="text-sm font-jua text-rose-500 bg-rose-50 py-1.5 px-4 rounded-xl hover:scale-105 transition-all flex items-center gap-1 border-2 border-slate-900 cursor-pointer active:scale-95 shadow-sm"
                  onClick={() => setShowDocLens(!showDocLens)}
                >
                  <Search className="w-4 h-4" />
                  {showDocLens ? "돋보기 내려놓기 🧐" : "역사 돋보기 갖다대기! 🧐"}
                </button>
              </div>

              {showDocLens ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#EFF6FF] p-4 rounded-xl border-2 border-dashed border-blue-300 text-blue-950 font-bold text-sm md:text-base leading-relaxed"
                >
                  🔍 <strong>해독된 증거:</strong> {activeEvent.evidence}
                </motion.div>
              ) : (
                <div className="text-slate-400 text-sm md:text-base italic text-center py-2 font-medium">
                  우측 상단의 '역사 돋보기' 버튼을 누르면 이 기록이 왜 아주 강력한 영토적 진짜 증거인지 나타납니다!
                </div>
              )}
            </div>
          </div>

          {/* 인물 상상 이미지 힌트 박스 */}
          <div className="bg-slate-950/5 hover:bg-slate-950/10 transition-colors p-4 rounded-2xl border-2 border-dashed border-slate-900/10 flex flex-col gap-1 mt-2">
            <span className="text-xs font-black text-slate-600 uppercase tracking-widest font-jua">
              🎨 꼬마 탐험가를 위한 머릿속 그림 극장
            </span>
            <span className="text-sm text-slate-800 font-bold leading-relaxed">
              상상해보세요! <strong>"{activeEvent.imagePrompt}"</strong>의 모습을요 정말 흥미진진하죠?
            </span>
          </div>

        </motion.div>
      </AnimatePresence>

      {/* 역사지도 상식 부가 고지도 요약 */}
      <div className="w-full max-w-3xl bg-[#FFFDF0] rounded-[32px] p-6 border-4 border-yellow-200 card-shadow relative overflow-hidden">
        <h4 className="text-lg font-jua text-amber-900 flex items-center gap-1.5 mb-2.5">
          🌐 일본의 옛 지도조차 가리키는 한반도! (삼국접양지도 비밀)
        </h4>
        <p className="text-sm md:text-base text-amber-955/85 leading-relaxed font-bold">
          안용복 삼촌이 활약한 지 몇십 년 뒤, 일본 한자 학자 '하야시 시헤이'가 작성한 <strong>'삼국접양지도(1785)'</strong>에는 놀라운 사실이 숨겨져 있어요. 당시 일본은 영토 구분을 쉽게 하려고 조선 영토는 '황색(노란색)', 자신들의 땅은 '녹색'으로 정밀하게 채색해 구별했답니다. 
          이 지도에서 울릉도와 그 옆의 독도는 <strong>완벽하게 조선의 색상인 '노란색'</strong>으로 칠해져 있고, 그 옆에 한자로 '조선의 것(朝鮮の持)'이라고 아주 크게 적어놓기까지 했어요! 일본 최고의 오래된 지도에도 독도가 한국 땅이라 공인했던 꿀지식이랍니다.
        </p>
      </div>
    </div>
  );
}
