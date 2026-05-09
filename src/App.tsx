/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Copy, 
  Check, 
  Sparkles, 
  RotateCcw, 
  Languages, 
  LayoutGrid, 
  List,
  ArrowRight,
  TrendingUp,
  Cpu,
  Bookmark,
  ChevronRight,
  FileText,
  Megaphone,
  GraduationCap,
  Users,
  Handshake,
  BarChart,
  Gavel,
  Code,
  TableProperties,
  Building
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { PROMPTS, CATEGORIES, Prompt } from './data/prompts';

// Icon mapping for categories
const ICON_MAP: Record<string, any> = {
  FileText, Megaphone, GraduationCap, Users, Handshake, BarChart, Gavel, Code, TableProperties, Building
};

type Language = 'ko' | 'en' | 'ja';

const TRANSLATIONS = {
  ko: {
    title: "Pro Prompt Library & Refiner",
    subtitle: "비즈니스 성공을 위한 최상의 AI 프롬프트 컬렉션",
    refinerTitle: "AI 프롬프트 리파이너",
    refinerPlaceholder: "간단한 아이디어나 요청사항을 입력하세요 (예: 신규 서비스 기획서 작성해줘)",
    refineBtn: "프롬프트 강화하기",
    refining: "강화 중...",
    refinedResult: "강화된 전문 프롬프트",
    copy: "복사하기",
    copied: "복사 완료!",
    searchPlaceholder: "역할, 종류, 키워드로 검색...",
    categoryTitle: "카테고리별 라이브러리",
    allPrompts: "전체 프롬프트",
    noResults: "검색 결과가 없습니다.",
    refinerInstruction: "사용자의 간단한 입력을 기반으로, 페르소나, 목표, 제약사항, 출력 형식이 포함된 구체적이고 전문적인 프롬프트로 변환해주세요. 한국어/영어/일본어 중 사용자가 입력한 언어에 맞춰서 대답해주세요.",
    footer: "AI 프롬프트 연구소"
  },
  en: {
    title: "Pro Prompt Library & Refiner",
    subtitle: "Premium AI Prompt Collection for Business Success",
    refinerTitle: "AI Prompt Refiner",
    refinerPlaceholder: "Enter a simple idea or request (e.g., Write a new service proposal)",
    refineBtn: "Refine Prompt",
    refining: "Refining...",
    refinedResult: "Refined Professional Prompt",
    copy: "Copy",
    copied: "Copied!",
    searchPlaceholder: "Search by role, type, keywords...",
    categoryTitle: "Category Library",
    allPrompts: "All Prompts",
    noResults: "No results found.",
    refinerInstruction: "Based on the user's simple input, transform it into a specific and professional prompt including persona, goals, constraints, and output format. Respond in the language used by the user.",
    footer: "AI Prompt Lab"
  },
  ja: {
    title: "Pro Prompt Library & Refiner",
    subtitle: "ビジネスの成功のためのプレミアムAIプロンプトコレクション",
    refinerTitle: "AIプロンプトリファイナー",
    refinerPlaceholder: "簡単なアイデアや要望を入力してください（例：新規サービス企画書を書いて）",
    refineBtn: "プロンプトを強化する",
    refining: "強化中...",
    refinedResult: "強化された専門プロンプト",
    copy: "コピー",
    copied: "コピー完了！",
    searchPlaceholder: "役割、種類、キーワードで検索...",
    categoryTitle: "カテゴリー別ライブラリ",
    allPrompts: "すべてのプロンプト",
    noResults: "検索結果がありません。",
    refinerInstruction: "ユーザーの簡単な入力に基づいて、ペルソナ、目標、制約、出力形式を含む具体的で専門的なプロンプトに変換してください。ユーザーが入力した言語に合わせて回答してください。",
    footer: "AIプロンプト研究所"
  }
};

export default function App() {
  const [lang, setLang] = useState<Language>('ko');
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState<string | null>(null);
  const [inputPrompt, setInputPrompt] = useState('');
  const [refinedPrompt, setRefinedPrompt] = useState('');
  const [isRefining, setIsRefining] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const t = TRANSLATIONS[lang];

  // AI Configuration
  const ai = useMemo(() => new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }), []);

  const handleRefine = async () => {
    if (!inputPrompt.trim()) return;
    setIsRefining(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: inputPrompt,
        config: {
          systemInstruction: t.refinerInstruction,
        }
      });
      setRefinedPrompt(response.text || '');
    } catch (error) {
      console.error("Refinement error:", error);
      setRefinedPrompt("Error refining prompt. Please try again.");
    } finally {
      setIsRefining(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredPrompts = useMemo(() => {
    return PROMPTS.filter(p => {
      const matchesSearch = p.content.toLowerCase().includes(search.toLowerCase()) ||
                            p.role.toLowerCase().includes(search.toLowerCase()) ||
                            p.type.toLowerCase().includes(search.toLowerCase());
      const matchesCat = selectedCat ? p.category === selectedCat : true;
      return matchesSearch && matchesCat;
    });
  }, [search, selectedCat]);

  return (
    <div className="min-h-screen bg-[#0F172A] text-[#F8FAFC] font-sans selection:bg-blue-500 selection:text-white pb-20 geometric-grid">
      {/* Header */}
      <header className="border-b border-white/5 sticky top-0 glass z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-900/20">
              <Cpu className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white leading-none uppercase">PROMPT <span className="text-blue-400">REFINER</span></h1>
              <p className="text-[10px] text-slate-400 font-mono mt-1 uppercase tracking-[0.3em] font-medium">{t.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex bg-slate-900/50 p-1 rounded-full border border-white/5">
              {(['ko', 'en', 'ja'] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                    lang === l ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-12 space-y-16">
        {/* Refiner Section */}
        <section className="relative">
          <div className="absolute -top-6 left-0 flex items-center gap-2 text-blue-400">
            <Sparkles size={16} />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{t.refinerTitle}</span>
          </div>
          
          <div className="grid lg:grid-cols-[1fr_1.2fr] gap-0 border border-white/10 rounded-2xl overflow-hidden glass shadow-2xl">
            <div className="p-8 border-b lg:border-b-0 lg:border-r border-white/5 flex flex-col gap-6 bg-slate-900/20">
              <textarea
                value={inputPrompt}
                onChange={(e) => setInputPrompt(e.target.value)}
                placeholder={t.refinerPlaceholder}
                className="w-full h-48 bg-transparent border-none resize-none focus:ring-0 text-2xl font-medium placeholder:text-slate-700 leading-relaxed text-slate-100"
              />
              <button
                onClick={handleRefine}
                disabled={isRefining || !inputPrompt.trim()}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-600 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 group shadow-lg shadow-blue-900/20"
              >
                {isRefining ? <RotateCcw className="animate-spin" size={20} /> : <Sparkles className="group-hover:rotate-12 transition-transform" size={20} />}
                {isRefining ? t.refining : t.refineBtn}
              </button>
            </div>
            
            <div className="p-8 bg-slate-900/40 relative min-h-[300px] border-l-4 border-l-blue-500">
              <div className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
                {t.refinedResult}
              </div>
              
              <AnimatePresence mode="wait">
                {refinedPrompt ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    key={refinedPrompt}
                    className="relative group h-full"
                  >
                    <div className="text-lg text-[#CCC] leading-relaxed font-mono whitespace-pre-wrap pb-12">
                      {refinedPrompt}
                    </div>
                    <button
                      onClick={() => copyToClipboard(refinedPrompt, 'refiner')}
                      className="absolute bottom-0 right-0 p-3 bg-white/5 hover:bg-white/10 rounded-lg flex items-center gap-2 text-xs font-mono transition-colors"
                    >
                      {copiedId === 'refiner' ? <Check className="text-green-500" size={14} /> : <Copy size={14} />}
                      {copiedId === 'refiner' ? t.copied : t.copy}
                    </button>
                  </motion.div>
                ) : (
                  <div className="h-full flex items-center justify-center text-[#222] border-2 border-dashed border-[#111] rounded-xl">
                    <TrendingUp size={48} className="opacity-10" />
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Library Section */}
        <section className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-blue-400 mb-2 text-[10px] font-bold uppercase tracking-[0.2em]">
                <Bookmark size={16} />
                <span>Prompt Library</span>
              </div>
              <h2 className="text-4xl font-bold text-white tracking-tight">{t.categoryTitle}</h2>
            </div>
            
            <div className="relative w-full max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={20} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full bg-slate-900/50 border border-white/5 rounded-xl py-3.5 pl-12 pr-4 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pb-4">
            <button
              onClick={() => setSelectedCat(null)}
              className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all border ${
                selectedCat === null 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-900/20' 
                  : 'bg-slate-900/50 text-slate-400 border-white/5 hover:border-white/20'
              }`}
            >
              {t.allPrompts}
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all border flex items-center gap-2 ${
                  selectedCat === cat.id 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-900/20' 
                    : 'bg-slate-900/50 text-slate-400 border-white/5 hover:border-white/20'
                }`}
              >
                {/* Dynamically get icon */}
                {(() => {
                  const Icon = ICON_MAP[cat.icon];
                  return <Icon size={14} />;
                })()}
                {cat.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPrompts.length > 0 ? (
              filteredPrompts.map((p) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  key={p.id}
                  className="group glass hover:border-blue-500/50 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        <span className="px-2 py-0.5 bg-slate-900/50 text-slate-500 text-[10px] font-mono rounded border border-white/5">#{p.id}</span>
                        <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] font-bold rounded uppercase tracking-wider">{p.role}</span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono tracking-tighter">{p.type}</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed text-sm lg:text-base font-medium group-hover:text-white transition-colors">
                      {p.content}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
                    <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold group-hover:text-blue-400 transition-colors uppercase tracking-widest">
                      <ChevronRight size={12} className="text-blue-500" />
                      {CATEGORIES.find(c => c.id === p.category)?.name}
                    </div>
                    <button
                      onClick={() => copyToClipboard(p.content, p.id)}
                      className="p-2.5 bg-white/5 hover:bg-blue-500 hover:text-white text-slate-400 rounded-lg transition-all flex items-center gap-2 group-active:scale-95 duration-200"
                    >
                      {copiedId === p.id ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center text-slate-600 italic border-2 border-dashed border-white/5 rounded-2xl">
                {t.noResults}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-40 border-t border-white/5 py-20 glass bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-[1px] bg-white/5" />
            <Sparkles className="text-blue-500" size={20} />
            <div className="w-12 h-[1px] bg-white/5" />
          </div>
          <div className="space-y-4">
            <p className="text-sm font-bold text-white tracking-widest">{t.footer}</p>
            <div className="text-[10px] uppercase tracking-[0.3em] text-slate-500 flex flex-wrap justify-center gap-x-8 gap-y-2 font-bold">
              <span>NogadaHunter</span>
              <span>Peopleware Education Consulting</span>
              <span>Link21 Co., Ltd.</span>
            </div>
            <div className="pt-6 text-[10px] font-mono text-slate-600 space-y-1">
              <p>Researcher: 정진일 (Jung Jin-il)</p>
              <p>Contact: 010-2786-6905 | yuneshweaein@gmail.com</p>
              <p className="hover:text-slate-400 cursor-default transition-colors">aihunter.dothome.co.kr</p>
            </div>
            <p className="pt-10 text-[10px] text-slate-800 font-bold uppercase tracking-widest">© 2026 Pro Prompt Lab. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

