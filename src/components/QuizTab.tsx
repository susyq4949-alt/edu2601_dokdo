import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, CheckCircle, XCircle, RefreshCw, Star, Trophy, Sparkles, Printer } from "lucide-react";
import { QuizQuestion } from "../types";

export default function QuizTab() {
  const [currentStep, setCurrentStep] = useState<"start" | "quiz" | "result" | "cert">("start");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [childName, setChildName] = useState("");
  const [quizResults, setQuizResults] = useState<boolean[]>([]);

  const questions: QuizQuestion[] = [
    {
      id: 1,
      question: "울릉도에서 독도까지 거리는 얼마나 될까요? 맑은 날엔 울릉도에서도 눈으로 보인답니다! 🛰️",
      options: [
        "약 10.5km (강아지와 산책 거리)",
        "약 87.4km (은빛 눈에 훤히 들여다보이는 거리)",
        "약 550km (우주선 타고 가야 할 거리)",
        "보이지 않아서 전혀 알 수 없어요!"
      ],
      answerIndex: 1,
      explain: "맞아! 울릉도에서 독도는 단 87.4km 거리로 아주 가까워서 날씨가 맑으면 눈으로 보인단다! 반대로 일본 오키섬에서는 무려 157.5km로 너무나 멀어서 절대로 볼 수 없단다.",
      hint: "울릉도에서 독도까지 8십 7.4 킬로미터!"
    },
    {
      id: 2,
      question: "1500년 전 신라 시대, 배 위에 가득 실은 '무서운 나무 사자 인형' 🦁 지혜로 독도를 신라 영토로 포용한 장군은 누구일까요?",
      options: [
        "동래구 장영실 삼촌",
        "거북선 이순신 장군님",
        "지혜로운 신라 이사부 장군님",
        "비행기 개발자 라이트 형제"
      ],
      answerIndex: 2,
      explain: "정답이야! 이사부 장군님은 군인들이 다치지 않게 나무로 만든 사자 인형을 배머리에 실어 우산국(울릉도+독도) 사람들의 항복을 평화적으로 이끌어 내 우리 영토로 삼았어!",
      hint: "신라 장군 ○사부~ 지하에서 웃으신다!"
    },
    {
      id: 3,
      question: "독도 저 바다 깊은 해저 속에 꽁꽁 얼어붙어 있는 미래의 대체 에너지로, 일명 '불타는 얼음'이라 불리는 이것은 무엇일까요? 💎🔥",
      options: [
        "가스 하이드레이트 (미래 청정 에너지 보물)",
        "메테오 다이아몬드 (우주의 단단한 원석)",
        "심해 화산 석탄 (바위 밑 석탄)",
        "빛나는 야광 산호초"
      ],
      answerIndex: 0,
      explain: "딩동댕! 가스 하이드레이트(메탄 수화물)는 불을 붙이면 얼음에서 가스가 타오르는 초능력 물질로, 독도 밑 바닥에 대한민국 전 국민이 30년간 쓸 수 있을 만큼 가득 묻혀 있소!",
      hint: "가스 하이***이*"
    },
    {
      id: 4,
      question: "조선시대 오징어 어부로서, 우리 세력을 모아 일본 관아까지 당당하게 찾아가 '독도 침입 금지 확작'을 평화롭게 협약한 바다 삼촌 영웅은 누구일까요? 🛶⚓",
      options: [
        "광개토대왕님",
        "오지 탐험가 서재필",
        "소중한 백성 안용복 삼촌",
        "어부 김두한 형님"
      ],
      answerIndex: 2,
      explain: "최고의 영웅이야! 안용복 삼촌은 요직 관료가 아닌 평범한 어부였음에도 스스로 나라의 자존심을 걸고 일본 관원을 혼내주어 울릉독도가 우리 땅임을 인정받아 왔어요!",
      hint: "안○복 삼촌!"
    },
    {
      id: 5,
      question: "1877년 일본 정부의 최상급 권력기관(오늘날의 총리 내각) 스스로가 공식 서명하여 '독도는 조선 영토이고 일본과는 전혀 상관없다'고 자백한 문서명은 무엇인가요? 📜🔒",
      options: [
        "대한제국 칙령 제41호",
        "세종실록 백과사전",
        "태정관 지령",
        "아라비안 나이트 보고서"
      ],
      answerIndex: 2,
      explain: "완벽하게 알고 있구나! '태정관 지령'은 일본이 '독도는 일본과 전혀 무관하다'는 사실을 국가 차원에서 공식 인정하고 날인한 역사적으로 아주 고마운 영토 포기 자백 문서란다!",
      hint: "일본 메이지 정부의 '태정● 지령'"
    }
  ];

  const handleStart = () => {
    setQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizResults([]);
    setCurrentStep("quiz");
  };

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleAnswerSubmit = () => {
    if (selectedOption === null || isAnswered) return;
    
    const isCorrect = selectedOption === questions[questionIndex].answerIndex;
    if (isCorrect) {
      setScore((prev) => prev + 20);
    }
    setQuizResults((prev) => [...prev, isCorrect]);
    setIsAnswered(true);
  };

  const handleNextQuestion = () => {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setCurrentStep("result");
    }
  };

  const activeQuestion = questions[questionIndex];

  return (
    <div className="w-full max-w-3xl bg-white rounded-[40px] border-4 border-blue-100 card-shadow overflow-hidden min-h-[500px] flex flex-col justify-between relative">
      
      {/* 1. 시작 화면 */}
      {currentStep === "start" && (
        <div className="flex flex-col items-center justify-center text-center p-8 md:p-12 gap-6 grow bg-gradient-to-b from-blue-50/40 via-white to-white">
          <div className="relative">
            <motion.div
              className="bg-yellow-100 p-6 rounded-3xl text-yellow-600 card-shadow border-2 border-slate-900"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
            >
              <Trophy className="w-16 h-16 text-yellow-600" />
            </motion.div>
            <span className="absolute -top-2.5 -right-2.5 flex h-7 w-7 rounded-full bg-rose-500 text-white font-jua text-sm items-center justify-center border-2 border-slate-900 animate-bounce card-shadow">5</span>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="text-sm font-black bg-rose-100 text-rose-700 px-4 py-1.5 rounded-full uppercase tracking-widest w-fit mx-auto card-shadow border border-slate-900 font-jua">
              독도 어드벤처 챌린지!
            </span>
            <h3 className="text-3xl font-jua text-blue-900">
              나는 명예 독도 수호 대장! 🏅
            </h3>
            <p className="text-blue-950 opacity-80 text-base md:text-lg max-w-[420px] leading-relaxed mx-auto font-bold mt-1">
              지도와 역사 돋보기로 배운 재미있는 독도 지식들로 5가지 퀴즈에 도전하세요! 골든벨을 울리면 <strong>진짜 독도 수호대 임명장</strong>을 받게 됩니다!
            </p>
          </div>

          <button
            id="start-quiz-button"
            className="px-8 py-4 bg-orange-500 text-white font-jua text-2xl rounded-2xl border-2 border-slate-900 card-shadow hover:scale-105 transition-transform cursor-pointer active:scale-95 animate-pulse"
            onClick={handleStart}
          >
            대장 임명 퀴즈 도전하기! 🚀
          </button>
        </div>
      )}

      {/* 2. 퀴즈 진행 화면 */}
      {currentStep === "quiz" && (
        <div className="flex flex-col grow justify-between p-6 md:p-8">
          {/* 상단 프로그레스 트랙 */}
          <div className="flex items-center justify-between gap-4 mb-5 bg-blue-50 p-3 rounded-2xl border-2 border-blue-100">
            <span className="text-sm font-black text-blue-900 font-jua">
              🚩 {questionIndex + 1} / {questions.length} 단계
            </span>
            <div className="grow bg-white h-4 rounded-full overflow-hidden border-2 border-slate-900">
              <div
                className="bg-yellow-400 h-full transition-all duration-300 border-r-2 border-slate-900"
                style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
            <span className="text-sm font-black text-rose-600 font-jua">
              수호 점수: <span className="text-base font-black">{score}</span>점
            </span>
          </div>

          {/* 질문 영역 */}
          <div className="grow flex flex-col justify-center gap-6 py-4">
            <div className="bg-white p-6 rounded-3xl border-4 border-blue-100 card-shadow">
              <h4 className="text-lg md:text-xl font-jua text-blue-900 leading-snug">
                Q{activeQuestion.id}. {activeQuestion.question}
              </h4>
            </div>

            {/* 보기 옵션 리스트 */}
            <div className="flex flex-col gap-3">
              {activeQuestion.options.map((option, index) => {
                let btnStyle = "bg-white border-2 border-slate-200 text-slate-800 hover:border-blue-300 hover:bg-blue-50/10";
                
                if (selectedOption === index) {
                  btnStyle = "bg-blue-50 border-2 border-blue-500 text-blue-950 font-bold scale-[1.01]";
                }

                if (isAnswered) {
                  if (index === activeQuestion.answerIndex) {
                    btnStyle = "bg-[#ECFDF5] border-2 border-emerald-500 text-emerald-950 font-bold";
                  } else if (selectedOption === index) {
                    btnStyle = "bg-[#FFF5F5] border-2 border-rose-500 text-rose-950";
                  } else {
                    btnStyle = "bg-slate-50 border border-slate-200 text-slate-400 pointer-events-none opacity-60";
                  }
                }

                return (
                  <button
                    key={index}
                    className={`w-full p-4 rounded-2xl text-left text-base md:text-lg transition-all font-bold flex items-center justify-between cursor-pointer card-shadow-sm ${btnStyle}`}
                    onClick={() => handleOptionSelect(index)}
                    disabled={isAnswered}
                  >
                    <span>{option}</span>
                    {isAnswered && index === activeQuestion.answerIndex && (
                      <CheckCircle className="w-5.5 h-5.5 text-emerald-600 shrink-0" />
                    )}
                    {isAnswered && selectedOption === index && index !== activeQuestion.answerIndex && (
                      <XCircle className="w-5.5 h-5.5 text-rose-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* 정답 사후 해설 노출 */}
            <AnimatePresence>
              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-5 rounded-2xl text-sm md:text-base leading-relaxed border-2 flex flex-col gap-1.5 ${
                    selectedOption === activeQuestion.answerIndex
                      ? "bg-[#EFF6FF] text-blue-950 border-blue-300"
                      : "bg-[#FFFBEB] text-amber-950 border-amber-300"
                  }`}
                >
                  <span className="font-jua text-base flex items-center gap-1">
                    {selectedOption === activeQuestion.answerIndex ? "🎉 와우! 역시 멋진 정답이구만!" : "😭 오잇! 오답도 소중한 꿀지식이야!"}
                  </span>
                  <span className="font-bold">{activeQuestion.explain}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 제어 바 하단 */}
          <div className="flex justify-between items-center gap-4 pt-4 border-t-2 border-slate-100 mt-4">
            {/* 힌트 버튼 */}
            {!isAnswered ? (
              <div className="text-sm text-blue-950 bg-yellow-100 px-4 py-2 rounded-full border border-yellow-300 font-bold card-shadow-sm flex items-center gap-1">
                <span>💡 힌트:</span> <strong>{activeQuestion.hint}</strong>
              </div>
            ) : (
              <div className="text-sm font-bold text-slate-400">
                수호 대장의 씩씩한 발걸음!
              </div>
            )}

            {!isAnswered ? (
              <button
                className={`px-6 py-3 text-white font-jua text-base rounded-xl transition-all border-2 border-slate-900 cursor-pointer ${
                  selectedOption !== null
                    ? "bg-blue-500 hover:bg-blue-600 card-shadow active:scale-95"
                    : "bg-slate-300 border-none opacity-50 pointer-events-none"
                }`}
                onClick={handleAnswerSubmit}
              >
                정답 채점하기! 🎯
              </button>
            ) : (
              <button
                className="px-6 py-3 bg-orange-500 hover:bg-orange-600 border-2 border-slate-900 text-white font-jua text-base rounded-xl card-shadow transition-all cursor-pointer active:scale-95"
                onClick={handleNextQuestion}
              >
                {questionIndex === questions.length - 1 ? "최종 모험 결과 확인 👑" : "다음 퀴즈로 고고! 👉"}
              </button>
            )}
          </div>
        </div>
      )}

      {/* 3. 결과 대시보드 화면 */}
      {currentStep === "result" && (
        <div className="flex flex-col items-center justify-center text-center p-8 md:p-12 gap-6 grow bg-gradient-to-b from-indigo-50/20 via-white to-white">
          <div className="relative">
            <motion.div
              className="bg-[#ECFDF5] p-6 rounded-3xl text-emerald-600 card-shadow border-2 border-slate-900"
              animate={{ rotateY: [0, 180, 360] }}
              transition={{ repeat: Infinity, duration: 6, repeatDelay: 1 }}
            >
              <Award className="w-20 h-20 text-emerald-600 animate-bounce" />
            </motion.div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-black bg-emerald-100 text-emerald-800 px-4 py-1.5 rounded-full w-fit mx-auto border border-emerald-300 font-jua shadow-sm">
              종합 독도 수호 임무 완료!
            </span>
            <h3 className="text-3xl font-jua text-blue-900">
              최종 임무 점수: <span className="text-orange-500 underline">{score}점!</span>
            </h3>
            
            {/* 오답/정답 체크 아이콘들 */}
            <div className="flex gap-2.5 justify-center my-1">
              {quizResults.map((res, i) => (
                <span
                  key={i}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-jua border-2 border-slate-900 card-shadow ${
                    res ? "bg-emerald-400 text-white" : "bg-rose-400 text-white"
                  }`}
                >
                  {i + 1}
                </span>
              ))}
            </div>

            <p className="text-blue-950 opacity-80 text-base md:text-lg max-w-[390px] leading-relaxed mx-auto font-bold">
              {score >= 80 
                ? "훌륭해요! 독도의 모든 역사와 과학 보물을 완벽하게 마스터하셨군요! 지금 당장 대장 임명장을 발급받으세요!"
                : "정말 대단해요! 공부를 열심히 해서 우리의 자랑스러운 보물섬을 지킬 용기를 얻었어요!"}
            </p>
          </div>

          {/* 명예 보드 이름 입력 */}
          <div className="w-full max-w-sm bg-blue-50 p-5 rounded-2xl border-2 border-blue-200 card-shadow flex flex-col gap-2.5 text-left">
            <label className="text-sm font-black text-blue-900 font-jua flex items-center gap-1 text-left">
              🎖️ 임명장에 멋지게 담고 싶은 내 이름은?
            </label>
            <input
              type="text"
              placeholder="예: 대한민국 김독도 대장"
              maxLength={15}
              className="w-full px-4 py-3 bg-white border-2 border-slate-900 rounded-xl font-bold text-center text-blue-950 text-base"
              value={childName}
              onChange={(e) => setChildName(e.target.value)}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md pt-2">
            <button
              className="grow py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-jua rounded-2xl border-2 border-slate-900 card-shadow transition-all text-sm flex items-center justify-center gap-1 cursor-pointer active:scale-95"
              onClick={handleStart}
            >
              <RefreshCw className="w-4 h-4" />
              처음부터 퀴즈 다시 풀기
            </button>
            <button
              className={`grow py-3.5 text-white font-jua rounded-2xl border-2 border-slate-900 card-shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                childName.trim() !== ""
                  ? "bg-orange-500 hover:bg-orange-600 text-lg hover:scale-102"
                  : "bg-slate-300 border-none opacity-50 pointer-events-none"
              }`}
              onClick={() => setCurrentStep("cert")}
            >
              <Award className="w-5 h-5" />
              임명장 발급받장! 📜
            </button>
          </div>
        </div>
      )}

      {/* 4. 온라인 가상 수여 명예 임명장 */}
      {currentStep === "cert" && (
        <div className="flex flex-col grow justify-between p-6 md:p-8 bg-yellow-50/10">
          <div className="grow flex items-center justify-center p-2">
            <motion.div
              id="dokdo-certificate"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full max-w-md bg-white border-[12px] border-yellow-200 p-6 md:p-8 rounded-[32px] card-shadow relative text-center flex flex-col justify-between gap-6"
              style={{ backgroundImage: "radial-gradient(#fdf6e2 2px, transparent 2px)", backgroundSize: "24px 24px" }}
            >
              {/* 장식선 */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border-2 border-dashed border-amber-300/30 pointer-events-none" />

              <div className="flex justify-between items-center z-10">
                <span className="text-xs font-mono font-black text-amber-700">임명 제 DOKDO-2026-05호</span>
                <Sparkles className="w-6 h-6 text-yellow-500 animate-spin-slow" />
              </div>

              {/* 상장 제목 */}
              <div className="flex flex-col gap-1.5 z-10">
                <h2 className="text-2xl md:text-3.5xl font-jua text-amber-900 tracking-wider">
                  독도 명예수호대장 임명장 ✨
                </h2>
                <div className="h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent w-full" />
              </div>

              {/* 주인공 이름 */}
              <div className="z-10 py-2">
                <span className="text-sm font-bold text-slate-500">대장 임명 수여자</span>
                <h3 className="text-2xl font-jua text-slate-900 underline decoration-yellow-400 decoration-wavy underline-offset-8 mt-1">
                  {childName} 대장님
                </h3>
              </div>

              {/* 수여 문구 */}
              <p className="text-sm md:text-base text-slate-800 font-bold leading-relaxed text-center z-10 px-2 break-keep">
                위 어린이는 한반도 동해 바다의 아름다운 심해 보물섬인 독도의 지리, 찬란한 세종실록 역사, 소중한 가스 에너지 지식 퀴즈를 모두 훌륭한 성적으로 격파하고 마스터하며 독도에 대한 뜨거운 관심과 애정을 증명하였습니다.<br/><br/>
                이에 소중한 우리 영토 주권을 전 세계에 씩씩하게 알리고 대대로 물려받아 소중하게 지킬 귀한 <strong>'대한민국 독도 명예 수호대장'</strong>으로 당당하게 임명합니다!
              </p>

              {/* 수여일 및 위원회 */}
              <div className="flex flex-col gap-1.5 z-10">
                <span className="text-sm text-amber-800 font-bold font-mono">
                  {new Date().toLocaleDateString("ko-KR")}
                </span>
                <span className="text-base font-jua text-amber-950 tracking-wider">
                  🐣 아기갈매기 독도리 & 🦦 아기강치 아쿠아 스쿨
                </span>
              </div>

              {/* 골드 인장 엠블럼 마크 */}
              <div className="absolute bottom-4 right-4 bg-gradient-to-br from-yellow-400 to-amber-600 text-white font-jua text-xs w-14 h-14 rounded-full border-2 border-dashed border-white flex items-center justify-center shadow-lg transform rotate-12">
                대한민국
              </div>
            </motion.div>
          </div>

          {/* 제어 바 상장 */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t-2 border-slate-200 mt-2">
            <button
              className="grow py-3 bg-white hover:bg-slate-50 text-slate-705 font-jua rounded-xl border-2 border-slate-900 card-shadow transition-all cursor-pointer active:scale-95 text-sm"
              onClick={() => setCurrentStep("result")}
            >
              이름 다시 수정하기
            </button>
            <button
              className="grow py-3 bg-orange-500 hover:bg-orange-600 border-2 border-slate-900 text-white font-jua rounded-xl card-shadow transition-all flex items-center justify-center gap-1 cursor-pointer active:scale-95 text-sm"
              onClick={() => {
                alert("정말 씩씩하도다! 임명장을 스마트폰이나 태블릿으로 직접 '화면 캡처(스크린샷)'해서 앨범에 멋지게 넣어 보관해주라오! 🥳");
              }}
            >
              <Printer className="w-4 h-4" />
              임명장 화면에 저장 및 보관하기! 📸
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
