import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Compass, Droplet, Sun, Zap, Anchor, Sparkles, Search, X } from "lucide-react";
import { MapFeature } from "../types";
import { APIProvider, Map, AdvancedMarker, Pin } from "@vis.gl/react-google-maps";

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  "";
const hasValidKey = Boolean(API_KEY) && API_KEY !== "YOUR_API_KEY" && API_KEY.trim() !== "";

interface Landmark {
  name: string;
  keywords: string[];
  lon: number;
  lat: number;
  zoom: number;
  description: string;
}

const LANDMARKS: Landmark[] = [
  { name: "독도 동도 (등대)", keywords: ["독도 공통", "독도", "등대", "독도등대", "동도", "dokdo", "dongdo"], lon: 131.8698, lat: 37.2423, zoom: 15, description: "아름다운 독도 등대와 경비대 사령부가 있는 동도 정상입니다! ⛰️" },
  { name: "독도 서도 (물골)", keywords: ["서도", "물골", "seodo"], lon: 131.8668, lat: 37.2435, zoom: 15, description: "경사가 가파른 바위산과 맑은 민물이 솟는 물골이 있는 서도입니다! ⛰️" },
  { name: "독도 선착장", keywords: ["선착장", "선착", "quay"], lon: 131.8696, lat: 37.2415, zoom: 16, description: "일반 국민들이 승선하여 독도 땅을 밟는 동도 밑 선착장입니다! 🚢" },
  { name: "울릉도 성인봉", keywords: ["울릉도", "성인봉", "ulleungdo"], lon: 130.8634, lat: 37.4981, zoom: 12, description: "독도와 87.4km 근접한 울릉도의 주봉인 성인봉 등반 지형입니다! 🏔️" },
  { name: "제주도 한라산 백록담", keywords: ["제주도", "제주", "한라산", "백록담", "jeju"], lon: 126.5292, lat: 33.3617, zoom: 11, description: "맑고 파란 호수를 기적같이 머금은 남한 최고봉 한라산 백록담입니다! 🌋" },
  { name: "성산일출봉", keywords: ["성산", "일출봉", "성산일출봉"], lon: 126.9431, lat: 33.4585, zoom: 14, description: "바다 한가운데 우뚝 선 커다란 푸른 분화구 성산일출봉입니다! 🌅" },
  { name: "서울 남산타워", keywords: ["서울", "남산", "남산타워", "서울타워", "namsan"], lon: 126.9882, lat: 37.5512, zoom: 14, description: "서울의 심장부로 야경과 자연이 공존하는 사랑스러운 남산공원입니다! 🗼" },
  { name: "경복궁 근정전", keywords: ["경복궁", "광화문", "근정전", "gyeongbokgung"], lon: 126.9770, lat: 37.5796, zoom: 14, description: "조선 왕조 전각 기와 지붕이 살아 숨 쉬는 유구한 궁궐 경복궁입니다! 🏯" },
  { name: "부산 해운대 해수욕장", keywords: ["부산", "해운대", "해운대해수욕장", "광안리", "busan"], lon: 129.1604, lat: 35.1587, zoom: 13, description: "드넓은 모래사장과 고층 빌딩숲이 어우러진 부산의 아름다운 해안선입니다! 🏖️" },
  { name: "북한 백두산 천지", keywords: ["백두산", "천지", "baekdu"], lon: 128.0581, lat: 42.0022, zoom: 11, description: "민족의 얼을 담아 잔잔하게 빛나는 영암 백두산 천지 칼데라 호수입니다! 🏔️" }
];

const latLonTo3857 = (lon: number, lat: number) => {
  const x = 6378137 * (lon * Math.PI / 180);
  const y = 6378137 * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI / 360)));
  return { x: Math.round(x), y: Math.round(y) };
};

export default function MapTab() {
  const [selectedFeature, setSelectedFeature] = useState<MapFeature | null>(null);
  const [energyLevel, setEnergyLevel] = useState(0);
  const [collectedHy, setCollectedHy] = useState(0);
  const [floatingClick, setFloatingClick] = useState<{ x: number; y: number; text: string } | null>(null);

  // 브이월드 및 구글 지도 실시간 지도 모드 상태 관찰
  const [mapMode, setMapMode] = useState<"art" | "google" | "vworld">("art");
  const [vWorldCoordinates, setVWorldCoordinates] = useState({
    lon: 131.8688,
    lat: 37.2429,
    zoom: 15
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [vworldMessage, setVworldMessage] = useState<string | null>(
    "🚀 3D 전용 주소창에 명소를 검색하고 [엔터]를 누르시면 3D 지형이 즉시 비행하여 펼쳐집니다! ✨"
  );

  const handleLandmarkSearch = (term: string) => {
    const cleanTerm = term.trim().toLowerCase();
    if (!cleanTerm) return;

    const match = LANDMARKS.find(landmark => 
      landmark.name.toLowerCase().includes(cleanTerm) ||
      landmark.keywords.some(k => k.toLowerCase().includes(cleanTerm))
    );

    if (match) {
      setVWorldCoordinates({
        lon: match.lon,
        lat: match.lat,
        zoom: match.zoom
      });
      setVworldMessage(`🚁 '${match.name}' 상공으로 초고속 비행 완료! (${match.description})`);
    } else {
      setVworldMessage(`ℹ️ '${term}' 주변 지형 분석: 추천 명소 중 하나를 터치하시거나, 다른 검색어(예: 서울, 제주, 서도, 백두산)로 다시 시도해 보라꾸! ✨`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleLandmarkSearch(searchTerm);
    }
  };

  const vWorld3857 = latLonTo3857(vWorldCoordinates.lon, vWorldCoordinates.lat);

  const features: MapFeature[] = [
    {
      id: "seodo",
      title: "서도 (안용복길 ⛰️)",
      tag: "독도에서 가장 높은 형님 섬!",
      coords: { x: 38, y: 48 },
      description: "서도는 동도보다 조금 더 크고 높고 뾰족해요! 이곳에는 신기하게도 마실 수 있는 맑은 민물이 솟아나는 '물골'이 있어서 옛날부터 어부 삼촌들이 물을 마시며 쉴 수 있었어요. 주민들이 실제 거주하기도 한 아주 든든한 섬이랍니다.",
      funFact: "서도의 주소는 대한민국 경북 울릉군 울릉읍 독도안용복길이에요. 용감한 안용복 삼촌의 이름을 딴 예쁜 도로명이랍니다!",
      iconName: "mountain"
    },
    {
      id: "dongdo",
      title: "동도 (이사부길 🚨)",
      tag: "독도를 지켜주는 문명의 심장!",
      coords: { x: 62, y: 55 },
      description: "동도는 경사가 완만하고 가 볼 시설들이 많아요! 하얀 불빛을 번쩍이며 배들의 길잡이가 되어주는 아름다운 '독도 등대'와 듬직한 독도 경비대 경찰 삼촌들이 대한민국을 지키고 있는 사령부가 있답니다. 대한민국에서 가장 이른 아침 해가 제일 먼저 방문하는 곳이에요!",
      funFact: "신라 장군 이사부의 이름을 따서 도로명이 경북 울릉군 울릉읍 독도이사부길이에요. 1500년 전 우산독도를 신라 땅으로 만든 지혜로운 장군님이에요!",
      iconName: "lighthouse"
    },
    {
      id: "gas_hydrate",
      title: "가스 하이드레이트 (불타는 얼음! 🔥💎)",
      tag: "독도 깊은 바다 삼천 미터 아래!",
      coords: { x: 50, y: 85 },
      description: "독도 해저 삼천 미터 깊은 곳에는 엄청나게 신비로운 얼음 덩어리가 꽁꽁 얼어붙어 있어요! 바로 천연가스가 얼음과 합쳐져 만들어진 '가스 하이드레이트'라는 것인데, 불을 붙이면 활활 타오른다꾸! 독도 주변에 무려 6억 톤 이상이 가라앉아 있는 미래 청정 대체 에너지의 왕이에요!",
      funFact: "우리나라 온 국민이 약 30년 동안이나 펑펑 쓸 수 있을 정도로 어마어마한 양이 묻혀 있는 천연 보물창고랍니다!",
      iconName: "crystal"
    },
    {
      id: "fish_zone",
      title: "한난류 황금어장 (조경 수역 🐟🐡)",
      tag: "독도 주변 은빛 파도 속!",
      coords: { x: 80, y: 30 },
      description: "북쪽에서 내려오는 남극처럼 시원한 바닷물(한류)과 남쪽에서 올라오는 따뜻한 남동풍처럼 훈훈한 바닷물(난류)이 독도의 앞마당에서 하이파이브를 하며 만나요! 이처럼 온도가 다른 두 물이 만나는 곳을 '조경수역'이라고 하며 영양분이 대폭 넘쳐나 물고기들의 디즈니랜드가 완성돼요!",
      funFact: "독도새우 🍤, 맛있는 오징어 🦑, 전복, 소라, 씩씩한 명태와 연어들이 1년 내내 신나게 파티를 벌이는 풍부하게 가득 찬 바다예요!",
      iconName: "fish"
    },
    {
      id: "ulleungdo_relation",
      title: "울릉도와 독도의 거리 (87.4km 🛰️)",
      tag: "눈을 똥그랗게 뜨면 다 보여요!",
      coords: { x: 15, y: 22 },
      description: "울릉도에서 독도까지 거리는 오직 '87.4km'로 엄청 가까워요! 그래서 조선 시대 백성들은 맑은 날 울릉도 뒷산 독도 전망대에 올라 눈으로 독도를 매일 예쁘게 구경할 수 있었답니다. 대조적으로 일본 해안(오키 섬)에서는 너무 멀어(157.5km) 죽었다 깨어나도 눈으로 보이지 않아요!",
      funFact: "고대 삼국시대부터 울릉도 사람들에게 독도는 내 눈앞에 훤히 보이고, 조각배를 저어서 금방 갈 수 있는 실질적인 고향 앞마당과 같은 섬이었어요!",
      iconName: "eye"
    }
  ];

  const handleHydrateClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // 가스 하이드레이트 클릭 채굴 미니게임
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    setEnergyLevel((prev) => Math.min(prev + 10, 100));
    setCollectedHy((prev) => prev + 1);
    
    // 플로팅 텍스트 띄우기
    setFloatingClick({
      x: clickX,
      y: clickY,
      text: `🔥 +1 톤 캐기 성공!`
    });

    setTimeout(() => {
      setFloatingClick(null);
    }, 1000);
  };

  const renderIcon = (name: string) => {
    switch (name) {
      case "mountain":
        return <Anchor className="w-6 h-6 text-emerald-500 animate-pulse" />;
      case "lighthouse":
        return <Sun className="w-6 h-6 text-amber-500 animate-spin-slow" />;
      case "crystal":
        return <Sparkles className="w-6 h-6 text-cyan-400 animate-bounce" />;
      case "fish":
        return <Droplet className="w-6 h-6 text-sky-400" />;
      case "eye":
        return <Compass className="w-6 h-6 text-rose-500" />;
      default:
        return <MapPin className="w-6 h-6 text-primary" />;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* 지도 영역 */}
      <div className="lg:col-span-8 bg-gradient-to-b from-blue-50 to-sky-100 rounded-[32px] p-6 card-shadow border-4 border-blue-200 relative overflow-hidden h-[560px] md:h-[660px] flex flex-col justify-between">
        
        {/* 상단 맵 모드 컨트롤러 */}
        <div className="absolute top-4 left-4 right-4 flex flex-wrap justify-between items-center gap-2.5 z-10">
          <div className="flex items-center gap-2 bg-white/95 backdrop-blur py-1.5 px-4 rounded-full card-shadow border-2 border-slate-900 text-sky-800 text-sm font-black">
            <Compass className="w-4 h-4 text-sky-600 animate-spin-slow" />
            <span>동해 한가운데! 동서남북</span>
          </div>

          <div className="flex bg-white/95 backdrop-blur p-1 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] gap-1">
            <button
              onClick={() => setMapMode("art")}
              className={`px-3 py-1.5 rounded-xl font-jua text-xs transition-transform active:scale-95 cursor-pointer ${
                mapMode === "art"
                  ? "bg-sky-500 text-white border border-slate-950 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              🎨 아기자기 보물지도
            </button>
            <button
              onClick={() => setMapMode("google")}
              className={`px-3 py-1.5 rounded-xl font-jua text-xs transition-transform active:scale-95 cursor-pointer ${
                mapMode === "google"
                  ? "bg-blue-600 text-white border border-slate-950 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              🗺️ 구글 실물지도
            </button>
            <button
              onClick={() => setMapMode("vworld")}
              className={`px-3 py-1.5 rounded-xl font-jua text-xs transition-transform active:scale-95 cursor-pointer ${
                mapMode === "vworld"
                  ? "bg-purple-500 text-white border border-slate-950 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              🏔️ 브이월드 3D 지도
            </button>
          </div>
        </div>

        {/* 미니게임 상태 (아티스틱 맵 모드에서 상징적으로 작동) */}
        {mapMode === "art" && (
          <div className="absolute top-18 right-4 flex flex-col gap-1 items-end z-10 hidden sm:flex">
            <div className="bg-white p-3 rounded-2xl card-shadow border-2 border-slate-900 flex flex-col gap-1 w-[200px]">
              <div className="flex justify-between items-center text-sm font-extrabold text-sky-800 font-jua">
                <span className="flex items-center gap-0.5">💎 가스 채굴 에너지</span>
                <span>{energyLevel}%</span>
              </div>
              <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden border-2 border-slate-900">
                <motion.div
                  className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full rounded-full"
                  animate={{ width: `${energyLevel}%` }}
                />
              </div>
              <div className="text-xs text-sky-600/80 mt-1 flex justify-between">
                <span>누적 채굴량: <strong>{collectedHy}억 톤</strong></span>
                {energyLevel >= 100 && (
                  <span className="text-emerald-500 font-bold animate-bounce">⚡ 에너지 완충!</span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 지도 메인 영역 */}
        <div className="w-full h-full relative mt-16 flex justify-center items-center grow overflow-hidden">
          {mapMode === "art" ? (
            <div className="w-full h-full relative flex items-center justify-center">
              <svg className="w-full h-full max-h-[500px]" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
                
                {/* 파도 애니메이션 (배경물결) */}
                <path d="M 100 120 Q 150 140 200 120 T 300 120 T 400 120 T 500 120 T 600 120 T 700 120" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse" opacity="0.4" />
                <path d="M 50 350 Q 100 370 150 350 T 250 350 T 350 350 T 450 350 T 550 350 T 650 350 T 750 350" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.3" />
                
                {/* 울릉도 실루엣 (멀리 보이는 배경) */}
                <g opacity="0.6">
                  <path d="M 50 150 Q 80 110 110 150 Q 130 170 100 190 Q 60 190 50 150 Z" fill="#94a3b8" />
                  <text x="75" y="145" fill="#475569" fontSize="14" fontWeight="bold">울릉도</text>
                  <line x1="110" y1="170" x2="240" y2="280" stroke="#64748b" strokeWidth="2" strokeDasharray="5,5" />
                  <text x="140" y="215" fill="#475569" fontSize="12" transform="rotate(38, 140, 215)">87.4km</text>
                </g>

                {/* 심해 메탄가스 존 심볼 */}
                <g transform="translate(400, 510)" className="cursor-pointer" onClick={(e: any) => handleHydrateClick(e as any)}>
                  <circle cx="0" cy="0" r="45" fill="#22d3ee" fillOpacity="0.15" stroke="#06b6d4" strokeWidth="2" strokeDasharray="4,4" />
                  <circle cx="0" cy="0" r="30" fill="#0891b2" fillOpacity="0.25" />
                  <path d="M-15 10 L0 -20 L15 10 Z" fill="#ffffff" opacity="0.8" className="animate-pulse" />
                  <text x="0" y="28" textAnchor="middle" fill="#0e7490" fontSize="13" fontWeight="extrabold">터치해서 에너지 채취!</text>
                </g>

                {/* 서도 그리기 (디테일 험준한 산 모양) */}
                <motion.g whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                  {/* 바다 비치는 파란 바위 베이스 */}
                  <ellipse cx="320" cy="300" rx="95" ry="50" fill="#1e293b" fillOpacity="0.1" />
                  
                  {/* 실제 기암괴석 산 */}
                  <path d="M 230 310 L 260 210 L 290 260 L 320 180 L 350 280 L 390 310 Z" fill="url(#seodoGrad)" stroke="#334155" strokeWidth="3" />
                  {/* 하이라이트/질감 */}
                  <path d="M 260 210 L 275 280 M 320 180 L 330 260" stroke="#64748b" strokeWidth="2" />
                  {/* 독도 풀 잔디 */}
                  <path d="M 270 290 Q 300 270 330 290" fill="#22c55e" opacity="0.8" />
                  <text x="300" y="325" fill="#1e293b" fontSize="18" className="font-jua" textAnchor="middle">서 도 (안용복길)</text>
                </motion.g>

                {/* 동도 그리기 (완만한 타원형 언덕 및 등대/안테나) */}
                <motion.g whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                  {/* 바위 세찬 물결 베이스 */}
                  <ellipse cx="490" cy="330" rx="80" ry="40" fill="#1e293b" fillOpacity="0.1" />
                  
                  {/* 기암괴석 산 */}
                  <path d="M 430 330 L 460 250 L 500 240 L 530 270 L 550 330 Z" fill="url(#dongdoGrad)" stroke="#334155" strokeWidth="3" />
                  {/* 등대 */}
                  <rect x="480" y="190" width="14" height="50" fill="#ffffff" stroke="#334155" strokeWidth="2" />
                  <polygon points="475,190 497,190 487,175" fill="#ef4444" />
                  {/* 등대 불빛 애니메이션 */}
                  <path d="M 487 180 L 400 130 L 420 110 Z" fill="#eab308" fillOpacity="0.3" className="animate-pulse" />
                  <path d="M 487 180 L 580 140 L 560 120 Z" fill="#eab308" fillOpacity="0.3" className="animate-pulse" />
                  {/* 잔디 */}
                  <path d="M 445 315 Q 490 290 530 320" fill="#22c55e" opacity="0.8" />
                  <text x="490" y="355" fill="#1e293b" fontSize="18" className="font-jua" textAnchor="middle">동 도 (이사부길)</text>
                </motion.g>

                {/* 구름 1 */}
                <g className="animate-pulse" style={{ animationDuration: "4s" }}>
                  <path d="M 600 70 A 15 15 0 0 1 630 70 A 20 20 0 0 1 665 80 A 15 15 0 0 1 650 100 L 590 100 Z" fill="#ffffff" fillOpacity="0.8" />
                </g>
                {/* 구름 2 */}
                <g className="animate-pulse" style={{ animationDuration: "6s" }}>
                  <path d="M 180 60 A 15 15 0 0 1 210 60 A 25 25 0 0 1 250 75 A 15 15 0 0 1 230 100 L 175 100 Z" fill="#ffffff" fillOpacity="0.75" />
                </g>

                {/* 괭이갈매기 무리 데코 */}
                <g opacity="0.7">
                  <path d="M 330 100 Q 335 95 340 100 Q 345 95 350 100" stroke="#334155" strokeWidth="2" fill="none" className="animate-bounce" />
                  <path d="M 480 80 Q 485 75 490 80 Q 495 75 500 80" stroke="#334155" strokeWidth="2" fill="none" />
                  <path d="M 270 140 Q 275 135 280 140 Q 285 135 290 140" stroke="#334155" strokeWidth="1.5" fill="none" />
                </g>

                {/* 그라데이션 정의 */}
                <defs>
                  <linearGradient id="seodoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4b5563" />
                    <stop offset="70%" stopColor="#1f2937" />
                    <stop offset="100%" stopColor="#111827" />
                  </linearGradient>
                  <linearGradient id="dongdoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6b7280" />
                    <stop offset="75%" stopColor="#374151" />
                    <stop offset="100%" stopColor="#1f2937" />
                  </linearGradient>
                </defs>
              </svg>

              {/* 클릭 시 떠오르는 임시 인터랙티브 수치 텍스트 */}
              {floatingClick && (
                <motion.div
                  style={{ left: floatingClick.x, top: floatingClick.y }}
                  className="absolute text-cyan-600 font-extrabold text-sm md:text-base pointer-events-none drop-shadow-md z-30"
                  initial={{ opacity: 1, y: 0, scale: 0.8 }}
                  animate={{ opacity: 0, y: -45, scale: 1.2 }}
                  transition={{ duration: 0.8 }}
                >
                  {floatingClick.text}
                </motion.div>
              )}

              {/* 인터랙티브 핀들! (coords 좌표계를 통해 SVG 위에 절대 좌표 배치) */}
              {features.map((feature) => (
                <motion.button
                  key={feature.id}
                  id={`pin-${feature.id}`}
                  className="absolute group z-20 focus:outline-none"
                  style={{ left: `${feature.coords.x}%`, top: `${feature.coords.y}%` }}
                  whileHover={{ scale: 1.2, y: -4 }}
                  onClick={() => setSelectedFeature(feature)}
                >
                  <div className="relative flex items-center justify-center">
                    {/* 물결 파동 효과 */}
                    <span className="absolute inline-flex h-8 w-8 rounded-full bg-rose-400 opacity-60 animate-ping" />
                    
                    {/* 실제 핀 동전 모양 */}
                    <div className="bg-white p-2 rounded-full border-2 border-rose-500 shadow-lg flex items-center justify-center transition-all bg-gradient-to-b from-white to-pink-50 relative">
                      {renderIcon(feature.iconName)}
                    </div>

                    {/* 핀 타이틀 툴팁 */}
                    <div className="absolute top-12 scale-0 group-hover:scale-100 transition-transform origin-top bg-slate-900 text-white font-bold text-xs py-1 px-2.5 rounded-lg whitespace-nowrap shadow-md">
                      {feature.title}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          ) : mapMode === "google" ? (
            <div className="w-full h-full relative flex flex-col p-1">
              <div className="absolute top-2 left-2 right-2 bg-blue-950/85 backdrop-blur text-[11px] md:text-xs font-bold text-blue-100 px-3 py-1.5 rounded-xl border border-blue-700 z-10 flex justify-between items-center shadow-md">
                <span>🗺️ 실제 구글 지도 API 연동: 위성 및 레이블 하이브리드 탐험</span>
                <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded-md font-black text-[9px] animate-pulse">GOOGLE MAPS</span>
              </div>
              
              {hasValidKey ? (
                <div className="w-full h-full rounded-2xl border-2 border-slate-900 overflow-hidden bg-slate-100" style={{ height: "calc(100% - 10px)" }}>
                  <APIProvider apiKey={API_KEY} version="weekly">
                    <Map
                      defaultCenter={{ lat: 37.2429, lng: 131.8688 }}
                      defaultZoom={15}
                      mapId="DEMO_MAP_ID"
                      mapTypeId="hybrid"
                      gestureHandling="cooperative"
                      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                      style={{ width: '100%', height: '100%' }}
                    >
                      <AdvancedMarker position={{ lat: 37.2435, lng: 131.8668 }} title="서도 (독도안용복길 ⛰️)" onClick={() => setSelectedFeature(features[0])}>
                        <Pin background="#10b981" glyphColor="#fff" borderColor="#047857" />
                      </AdvancedMarker>
                      <AdvancedMarker position={{ lat: 37.2423, lng: 131.8698 }} title="동도 (독도이사부길 🚨)" onClick={() => setSelectedFeature(features[1])}>
                        <Pin background="#3b82f6" glyphColor="#fff" borderColor="#1d4ed8" />
                      </AdvancedMarker>
                    </Map>
                  </APIProvider>
                </div>
              ) : (
                <div className="w-full h-full rounded-2xl border-2 border-slate-900 bg-slate-900 flex flex-col items-center justify-center p-4 text-center text-white" style={{ height: "calc(100% - 10px)" }}>
                  <Compass className="w-10 h-10 text-sky-400 mb-2 animate-spin-slow" />
                  <h3 className="text-sm font-jua text-sky-300 mb-1">구글 지도 API 키가 등록되지 않았습니다</h3>
                  <p className="text-[10px] text-slate-300 max-w-sm mb-3 leading-relaxed font-sans">
                    어선과 함선들이 동해의 실시간 독도를 보기 위해 필요한 구글 맵 API 키를 추가해주세요!
                  </p>
                  <div className="text-left bg-slate-950/80 p-3 rounded-xl text-[10px] space-y-1 font-bold border border-slate-800 text-slate-300 max-w-xs">
                    <div><strong>1단계:</strong> <a href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais" target="_blank" rel="noopener noreferrer" className="text-sky-400 underline hover:text-sky-300">구글 클라우드 콘솔</a>에서 지도 API 키 발급</div>
                    <div><strong>2단계:</strong> 이 화면 우측 상단 <strong>설정(⚙️)</strong> 아이콘 클릭</div>
                    <div><strong>3단계:</strong> <strong>Secrets</strong>에서 새 비밀키 추가</div>
                    <div>• 키 이름: <code className="bg-slate-800 px-1 py-0.5 rounded text-sky-300 font-mono">GOOGLE_MAPS_PLATFORM_KEY</code></div>
                    <div>• 값: 구글 지도 API 키 값 입력</div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="w-full h-full relative flex flex-col p-1 gap-1.5">
              {/* V-WORLD Header */}
              <div className="bg-purple-950/85 backdrop-blur text-[11px] md:text-xs font-bold text-purple-100 px-3 py-1.5 rounded-xl border border-purple-700 flex justify-between items-center shadow shrink-0">
                <span>🏔️ 국토교통부 브이월드 API: 독도 3차원(3D) 국토 입체지형 분석기</span>
                <span className="bg-purple-500 text-white px-1.5 py-0.5 rounded-md font-black text-[9px] animate-pulse">V-WORLD 3D</span>
              </div>

              {/* Custom Search & Flying Console */}
              <div className="bg-purple-900/10 backdrop-blur-md p-2 px-3 rounded-xl border-2 border-purple-900/30 shadow-inner flex flex-col gap-1.5 shrink-0">
                <div className="flex items-center justify-between text-xs font-black text-purple-950 font-jua">
                  <span className="flex items-center gap-1">🛸 3D 지도 초고속 가상 비행기 Control</span>
                </div>
                
                <div className="flex gap-1.5">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="명소를 입력하고 엔터! (예: 독도, 서도, 동도, 울릉도, 서울, 한라산, 백두산)..."
                      className="w-full px-3 py-1.5 pr-8 text-xs font-bold rounded-xl border-2 border-slate-900 bg-white text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
                    />
                    <button 
                      onClick={() => handleLandmarkSearch(searchTerm)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-purple-600 font-bold text-xs"
                    >
                      <Search className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {searchTerm && (
                    <button
                      onClick={() => {
                        setSearchTerm("");
                        setVworldMessage("🚀 3D 전용 주소창에 명소를 검색하고 [엔터]를 누르시면 3D 지형이 즉시 비행하여 펼쳐집니다! ✨");
                      }}
                      className="p-1 px-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 border-2 border-slate-900 rounded-xl active:scale-95 cursor-pointer flex items-center justify-center font-bold text-xs font-jua"
                      title="지우기"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                {/* Status/Notification Line */}
                {vworldMessage && (
                  <div className="text-[10px] text-purple-950 font-bold bg-purple-50/90 px-2 py-1 rounded-lg border border-purple-100 leading-normal whitespace-pre-wrap font-sans">
                    {vworldMessage}
                  </div>
                )}

                {/* Quick Shortcuts */}
                <div className="flex flex-wrap gap-1 items-center">
                  <span className="text-[9px] font-bold text-slate-500 mr-1 select-none font-jua">신속비행:</span>
                  {LANDMARKS.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setVWorldCoordinates({
                          lon: item.lon,
                          lat: item.lat,
                          zoom: item.zoom
                        });
                        setSearchTerm(item.name.split(" (")[0]);
                        setVworldMessage(`🚁 '${item.name}' 상공으로 초고속 비행 완료! (${item.description})`);
                      }}
                      className="px-1.5 py-0.5 bg-purple-100/70 hover:bg-purple-200/90 text-purple-950 text-[9px] font-black rounded-lg border border-purple-300 transition-all active:scale-95 cursor-pointer font-jua"
                    >
                      📍 {item.name.split(" (")[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Map Iframe wrapper */}
              <div className="relative grow rounded-2xl border-2 border-slate-900 overflow-hidden bg-white">
                <iframe
                  src={`https://map.vworld.kr/map/maps.do?mapMode=3d&center=${vWorld3857.x},${vWorld3857.y}&zoom=${vWorldCoordinates.zoom}`}
                  className="w-full h-full"
                  title="브이월드 3D 독도 지도"
                />
              </div>
            </div>
          )}

          {/* 지도가 물리적으로 바뀌어도 언제든지 상식을 클릭해볼 수 있는 퀵 탐험 바 */}
          {mapMode !== "art" && (
            <div className="absolute bottom-2 left-2 right-2 bg-white/95 backdrop-blur p-2 rounded-xl border-2 border-slate-950 flex flex-wrap items-center justify-center gap-1.5 z-10 shadow-lg">
              <span className="text-[10px] md:text-xs font-black text-slate-800 font-jua">🗺️ 실시간 독도 백과사전 열기:</span>
              <div className="flex flex-wrap gap-1">
                {features.map((feature) => (
                  <button
                    key={feature.id}
                    onClick={() => setSelectedFeature(feature)}
                    className="px-2 py-0.5 md:py-1 bg-sky-50 text-sky-950 text-[10px] md:text-xs font-bold rounded-lg border border-slate-900 hover:bg-sky-100 transition-all active:scale-95 cursor-pointer shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                  >
                    {feature.title.split(" (")[0]}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 맵 하단 쉬운 가이드 */}
        <div className="bg-emerald-50 p-2.5 md:p-4 rounded-2xl text-center text-xs md:text-sm text-emerald-950 border-2 border-slate-900 font-bold max-w-2xl mx-auto w-[98%] mt-2 z-10">
          {mapMode === "art" ? (
            <span>
              💡 <strong className="text-emerald-800">맵에 있는 반짝이는 핀(🔴)을 톡! 터치</strong>하면 신기한 독도 백과사전이 열립니다! 
              아래쪽 <strong className="text-emerald-800">빛나는 심해 메탄가스 존을 터치</strong>하면 에너지를 수집할 수 있어요!
            </span>
          ) : mapMode === "google" ? (
            <span>
              🇺🇳 실제 <strong className="text-blue-800">구글 실물지도</strong>로 독도의 위성 지형을 글로벌 스탠다드로 누빌 수 있어요! 서도와 동도를 구글 지도로 탐험해 보라꾸! API 키가 있다면 아주 고화질로 확대해 기암괴석을 들여다볼 수 있어요!
            </span>
          ) : (
            <span>
              🏔️ <strong className="text-emerald-800">국토교통부 브이월드 3D 입체모드</strong>입니다! 마우스 드래그를 하거나 마우스 오른쪽 버턴(혹은 컨트롤 키와 마우스 드래그)을 누른 주위로 요리조리 흔들면 등대와 바위 높낮이가 입체적으로 솟은 보물지도가 된다꾸!
            </span>
          )}
        </div>
      </div>

      {/* 탐험 설명 카드 피드백 영역 */}
      <div className="lg:col-span-4 h-full flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {selectedFeature ? (
            <motion.div
              key={selectedFeature.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-[32px] p-6 card-shadow border-4 border-slate-900 flex flex-col gap-4 relative overflow-hidden"
              style={{ minHeight: "480px" }}
            >
              {/* 데코 오버레이 */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -z-10" />

              <div className="flex flex-col gap-1.5">
                <span className="text-xs md:text-sm font-black bg-blue-100 text-blue-700 px-3.5 py-1.5 rounded-full w-fit">
                  {selectedFeature.tag}
                </span>
                <h3 className="text-2xl font-jua text-blue-900">
                  {selectedFeature.title}
                </h3>
              </div>

              <div className="border-b-2 border-slate-200" />

              <p className="text-slate-800 text-base md:text-lg leading-relaxed grow font-bold whitespace-pre-wrap">
                {selectedFeature.description}
              </p>

              <div className="bg-[#FFFBEB] p-4 rounded-2xl border-2 border-slate-900 card-shadow">
                <h4 className="flex items-center gap-1.5 text-sm font-black text-amber-700 uppercase tracking-wider mb-1.5 font-jua">
                  <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                  신나는 독도 꿀잼상식!
                </h4>
                <p className="text-sm md:text-base text-yellow-950 leading-relaxed font-bold">
                  {selectedFeature.funFact}
                </p>
              </div>

              <button
                className="w-full py-4 bg-orange-500 text-white font-jua text-lg rounded-2xl hover:scale-102 transition-transform shadow-md border-2 border-slate-900 active:scale-95 cursor-pointer"
                onClick={() => setSelectedFeature(null)}
              >
                닫고 지도 더 보기 🗺️
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="default-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] p-6 card-shadow border-4 border-blue-100 flex flex-col items-center justify-center text-center gap-5"
              style={{ minHeight: "480px" }}
            >
              <div className="bg-blue-50 p-6 rounded-full text-blue-500 animate-bounce card-shadow border-2 border-slate-900">
                <Compass className="w-16 h-16" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-jua text-blue-900">독도를 수색해볼까나?</h3>
                <p className="text-slate-600 text-base md:text-lg max-w-[280px] font-bold">
                  지도의 빨간 탐험 핀을 클릭해서 그 자리의 신비한 보물 상식을 찾아내세요!
                </p>
              </div>
              <div className="text-sm font-black text-blue-600 py-1.5 px-4 bg-blue-50 rounded-full border border-blue-200 animate-pulse">
                🔍 지형, 사람, 보물, 물고기 찾기 가동 중!
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
