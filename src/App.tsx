import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Compass, BookOpen, Trophy, MessageSquare, Mail, Sun, Moon, Sparkles, Heart } from "lucide-react";

// 컴포넌트들 불러오기
import MapTab from "./components/MapTab";
import HistoryTab from "./components/HistoryTab";
import QuizTab from "./components/QuizTab";
import ChatTab from "./components/ChatTab";
import PeacePostTab from "./components/PeacePostTab";

type TabType = "map" | "history" | "quiz" | "chat" | "peace";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>("map");
  const [isNight, setIsNight] = useState(false);

  const tabs = [
    { id: "map", label: "🗺️ 독도 보물 지도", icon: Compass, color: "from-sky-500 to-blue-500" },
    { id: "history", label: "🧐 역사 돋보기", icon: BookOpen, color: "from-amber-500 to-orange-500" },
    { id: "quiz", label: "🏅 골든벨 퀴즈", icon: Trophy, color: "from-indigo-500 to-purple-500" },
    { id: "chat", label: "🐣 AI 마스코트 챗", icon: MessageSquare, color: "from-emerald-500 to-teal-500" },
    { id: "peace", label: "📮 평화 우체통", icon: Mail, color: "from-pink-500 to-rose-500" }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "map":
        return <MapTab />;
      case "history":
        return <HistoryTab />;
      case "quiz":
        return <QuizTab />;
      case "chat":
        return <ChatTab />;
      case "peace":
        return <PeacePostTab />;
      default:
        return <MapTab />;
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-700 font-sans pb-16 relative overflow-hidden ${
      isNight ? "bg-slate-950 text-slate-100" : "bg-[#F0F9FF] text-slate-900"
    }`}>
      
      {/* Geometric balance accents (visible in light mode to preserve mood) */}
      {!isNight && (
        <>
          <div className="geometric-accent w-64 h-64 bg-yellow-200 rounded-full -top-20 -left-20"></div>
          <div className="geometric-accent w-96 h-96 bg-blue-100 rounded-[60px] rotate-12 -bottom-20 -right-20"></div>
          <div className="geometric-accent w-48 h-48 bg-pink-100 rounded-full bottom-1/3 left-10"></div>
        </>
      )}
      
      {/* 상단 헤더 배너 */}
      <header className={`py-6 md:py-8 px-4 border-b-4 transition-colors duration-700 relative z-10 ${
        isNight ? "bg-slate-900/40 border-slate-800" : "bg-white/80 border-blue-100 backdrop-blur-md"
      } sticky top-0 z-50`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* 로고 & 타이틀 */}
          <div className="flex items-center gap-4">
            <motion.div
              className="w-14 h-14 bg-blue-500 rounded-2xl text-white card-shadow flex items-center justify-center cursor-pointer border-2 border-slate-900"
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.8 }}
            >
              <Compass className="w-8 h-8 text-white animate-spin-slow" />
            </motion.div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <h1 className="text-2xl md:text-3xl font-jua tracking-tight text-blue-900">
                  독도랑 나랑! 신나는 탐험대 🚀
                </h1>
                <Sparkles className="w-4 h-4 text-amber-500 animate-pulse hidden sm:inline" />
              </div>
              <span className="text-xs md:text-sm font-bold text-blue-600/80 uppercase">
                초등학생을 위한 아주 쉬운 우리 영토 과학·역사 어드벤처 스쿨 🏝️
              </span>
            </div>
          </div>

          {/* 밤낮 모드 전환 조절기 및 명예 수호단 상태 */}
          <div className="flex items-center gap-3">
            {/* 가상 독도 기후 밤낮 스위치 */}
            <button
              id="nightmode-switch"
              className={`py-3 px-5 rounded-full text-xs font-black flex items-center gap-2 transition-all card-shadow hover:-translate-y-0.5 cursor-pointer active:scale-95 ${
                isNight 
                  ? "bg-slate-800 border-2 border-indigo-700 hover:bg-slate-700 text-slate-100" 
                  : "bg-white border-2 border-blue-500 text-blue-900"
              }`}
              onClick={() => setIsNight(!isNight)}
            >
              {isNight ? (
                <>
                  <Moon className="w-4 h-4 text-yellow-400 fill-yellow-400 animate-pulse" />
                  <span>독도의 별밤 우주 🌌</span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 text-amber-500 fill-amber-500 animate-spin-slow" />
                  <span>독도의 맑은 청명 낮 ☀️</span>
                </>
              )}
            </button>

            {/* 수호대장 영예 */}
            <div className="hidden sm:flex items-center gap-1.5 bg-rose-500 text-white py-3 px-5 rounded-full text-sm font-jua card-shadow border border-slate-900">
              <Heart className="w-4 h-4 fill-white animate-pulse" />
              <span>대한민국 꼬마 수호단 🇰🇷</span>
            </div>
          </div>

        </div>
      </header>

      {/* 대시보드 메인 본체 */}
      <main className="max-w-7xl mx-auto px-4 mt-6 md:mt-8 flex flex-col gap-6 md:gap-8 relative z-10">
        
        {/* 인트로 히어로 배너 */}
        <section className={`rounded-[40px] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-700 card-shadow border-4 overflow-hidden relative ${
          isNight 
            ? "bg-gradient-to-r from-indigo-950 via-purple-950 to-slate-900 border-indigo-900/40" 
            : "bg-white border-blue-100"
        }`}>
          {/* 우상단 오늘의 주제 배지 */}
          <div className="absolute top-0 right-0 p-6">
            <span className="bg-yellow-400 text-yellow-950 px-5 py-1.5 rounded-full text-sm font-black card-shadow border border-slate-900">
              오늘의 탐험 소식 📢
            </span>
          </div>

          <div className="flex flex-col gap-3.5 max-w-2xl z-10">
            <span className={`text-sm font-black uppercase tracking-widest px-4 py-1.5 rounded-full w-fit ${
              isNight ? "bg-white/20 text-white" : "bg-blue-50 text-blue-700"
            }`}>
              📖 2026 초등학생 맞춤 종합 역사·과학 탐구
            </span>
            <h2 className={`text-3xl md:text-5xl font-jua leading-tight ${isNight ? "text-white" : "text-blue-900"}`}>
              독도는 어떻게 씩씩하게<br />
              대한민국 보물섬이 되었을까요?
            </h2>
            <p className={`text-base md:text-lg leading-relaxed font-bold ${isNight ? "text-slate-300" : "text-blue-950/80"}`}>
              안녕, 미래의 대한민국 영웅 어린이들! 🐣 우리 영토 <strong className="text-blue-600">‘독도’</strong>는 울릉도 동쪽 맑은 하늘에 우뚝 선 두 형제 섬(동도, 서도)과 물고기들의 에버랜드 바다예요. 
              여기서 신나는 지형을 클릭하고, 이사부·안용복 삼촌의 든든한 역사를 해독하며 귀여운 AI 친구들과 대화해 보라오! 최고의 보물 지식이 바로 우리 손으로 지키는 수호 무기라구!
            </p>
          </div>

          {/* 파도 속 마스코트 일러 스무스 일러스트 */}
          <div className="relative z-10 hidden md:flex shrink-0">
            <motion.div
              className="w-48 h-48 rounded-[36px] bg-sky-50 border-4 border-blue-400 flex flex-col items-center justify-center cursor-pointer card-shadow overflow-hidden"
              whileHover={{ rotate: [0, 5, -5, 0], scale: 1.05 }}
              onClick={() => setActiveTab("chat")}
            >
              <div className="text-7xl mb-1 animate-bounce">🐣</div>
              <span className="text-xs font-jua text-blue-900 bg-white px-3.5 py-1 rounded-full border border-blue-300 tracking-tight">
                갈매기에게 질문하기! 👉
              </span>
            </motion.div>
          </div>
        </section>

        {/* 내비게이션 탭 메뉴바 */}
        <nav className="w-full flex flex-wrap justify-between items-center gap-2 bg-white/75 p-2 rounded-[32px] border-4 border-blue-50 card-shadow backdrop-blur-lg">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 w-full">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  id={`tab-button-${tab.id}`}
                  key={tab.id}
                  className={`py-4 px-3 rounded-2xl flex flex-col sm:flex-row items-center justify-center gap-2.5 text-sm md:text-base font-jua transition-all cursor-pointer border-2 ${
                    isActive
                      ? `bg-blue-500 text-white shadow-md border-blue-600 scale-102`
                      : isNight
                        ? "bg-slate-900 text-slate-400 hover:bg-slate-800 border-slate-800"
                        : "bg-white text-blue-900 hover:bg-indigo-50 hover:text-indigo-950 border-slate-100"
                  }`}
                  onClick={() => setActiveTab(tab.id as TabType)}
                >
                  <Icon className={`w-5 h-5 shrink-0 transition-transform ${isActive ? "scale-110" : "scale-100"}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* 실시간 탭 변경 콘텐츠 스무스 랜더링 영역 */}
        <section className="relative min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              {renderTabContent()}
            </motion.div>
          </AnimatePresence>
        </section>

      </main>

      {/* 데코 푸터 */}
      <footer className="mt-16 text-center text-slate-400 text-sm font-black flex flex-col gap-2 max-w-sm mx-auto">
        <div className="flex justify-center items-center gap-1 block">
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse" />
          <span>아름다운 평화의 조경수역 보물섬, 독도는 우리 영토이자 미래입니다!</span>
        </div>
        <span className="opacity-80">© 2026 초등 독도 탐험 학교 어드벤처 수호단</span>
      </footer>

    </div>
  );
}
