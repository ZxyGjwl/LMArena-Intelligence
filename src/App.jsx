import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  Code2, 
  Eye, 
  Image as ImageIcon, 
  PenTool, 
  Globe, 
  Video, 
  BarChart3, 
  ChevronRight, 
  ArrowRight, 
  Search, 
  X,
  Building2
} from 'lucide-react';
import rawData from './data.json';

// Icon Mapping
const iconComponents = {
  "Text": MessageSquare,
  "WebDev": Code2,
  "Vision": Eye,
  "Text-to-Image": ImageIcon,
  "Image Edit": PenTool,
  "Search": Globe,
  "Text-to-Video": Video,
  "Image-to-Video": Video,
  "Overall": BarChart3
};

// Organization to Country Mapping
const orgCountryMap = {
  // China 🇨🇳
  "Alibaba": "🇨🇳", "Tencent": "🇨🇳", "DeepSeek": "🇨🇳", "DeepSeek AI": "🇨🇳",
  "01 AI": "🇨🇳", "Z.ai": "🇨🇳", "Zhipu": "🇨🇳", "Zhipu AI": "🇨🇳", "Moonshot": "🇨🇳",
  "ByteDance": "🇨🇳", "Bytedance": "🇨🇳", "StepFun": "🇨🇳", "MiniMax": "🇨🇳", "Shengshu": "🇨🇳",
  "Shanghai AI Lab": "🇨🇳", "Tsinghua": "🇨🇳", "InternLM": "🇨🇳",
  "OpenGVLab": "🇨🇳", "KlingAI": "🇨🇳", "iFlytek": "🇨🇳", "SenseTime": "🇨🇳",
  "Ant Group": "🇨🇳", "Baidu": "🇨🇳", "Meituan": "🇨🇳", "RWKV": "🇨🇳",
  "Qwen": "🇨🇳", "Yi": "🇨🇳", "GLM": "🇨🇳", "InternVL": "🇨🇳", "Reve": "🇨🇳",

  // USA 🇺🇸
  "Google": "🇺🇸", "OpenAI": "🇺🇸", "Anthropic": "🇺🇸", "Meta": "🇺🇸",
  "Microsoft": "🇺🇸", "Microsoft AI": "🇺🇸", "xAI": "🇺🇸", "Nvidia": "🇺🇸", "NVIDIA": "🇺🇸",
  "Amazon": "🇺🇸", "IBM": "🇺🇸", "Allen AI": "🇺🇸", "Databricks": "🇺🇸",
  "NexusFlow": "🇺🇸", "Reka": "🇺🇸", "Reka AI": "🇺🇸", "Luma AI": "🇺🇸",
  "Runway": "🇺🇸", "Pika": "🇺🇸", "Genmo": "🇺🇸", "Genmo AI": "🇺🇸",
  "LMSYS": "🇺🇸", "UC Berkeley": "🇺🇸", "Stanford": "🇺🇸", "Princeton": "🇺🇸",
  "Perplexity": "🇺🇸", "Apple": "🇺🇸", "MosaicML": "🇺🇸", "Nomic AI": "🇺🇸",
  "Together AI": "🇺🇸", "Snowflake": "🇺🇸", "Salesforce": "🇺🇸",
  "HuggingFace": "🇺🇸", "LLaVA": "🇺🇸", "OpenBMB": "🇺🇸", "Cognitive Computations": "🇺🇸",
  "NousResearch": "🇺🇸", "OpenAssistant": "🇺🇸", "OpenChat": "🇺🇸",

  // France 🇫🇷
  "Mistral": "🇫🇷", "Kyutai": "🇫🇷", "MRL": "🇫🇷",

  // UK 🇬🇧
  "Stability AI": "🇬🇧", "DeepMind": "🇬🇧", "Recraft": "🇬🇧", 

  // Canada 🇨🇦
  "Cohere": "🇨🇦", "Ideogram": "🇨🇦",

  // Germany 🇩🇪
  "Black Forest Labs": "🇩🇪",

  // UAE 🇦🇪
  "TII": "🇦🇪", "Falcon": "🇦🇪",

  // South Korea 🇰🇷
  "Upstage": "🇰🇷", "Upstage AI": "🇰🇷",

  // Israel 🇮🇱
  "AI21 Labs": "🇮🇱",

  // Australia 🇦🇺
  "Leonardo AI": "🇦🇺",

  // Others / Global
  "Diffbot": "🇺🇸", "Inception AI": "🇺🇸", "AI2": "🇺🇸"
};

const getCountryFlag = (orgName) => {
  if (!orgName) return null;
  // Direct match
  if (orgCountryMap[orgName]) return orgCountryMap[orgName];
  
  // Partial match (e.g., "Google DeepMind" -> "Google")
  const keys = Object.keys(orgCountryMap);
  for (const key of keys) {
    if (orgName.includes(key)) return orgCountryMap[key];
  }
  return null; // Unknown
};

const formatNumber = (num) => {
  if (!num) return '-';
  return num.toLocaleString();
};

const getMedalColor = (rank) => {
  const r = parseInt(rank);
  if (r === 1) return 'text-yellow-400 drop-shadow-glow-gold';
  if (r === 2) return 'text-gray-300 drop-shadow-glow-silver';
  if (r === 3) return 'text-orange-400 drop-shadow-glow-bronze';
  return 'text-cyber-muted font-light opacity-50';
};

// Mapping for Professional Chinese Localization
const categoryConfig = {
  "Text": { label: "大语言模型", sub: "LLM Arena", desc: "通用对话、逻辑推理与知识问答" },
  "WebDev": { label: "代码生成", sub: "Coding Arena", desc: "编程辅助、代码补全与调试" },
  "Vision": { label: "视觉理解", sub: "VLM Arena", desc: "多模态图像识别与分析" },
  "Text-to-Image": { label: "文生图", sub: "Generation Arena", desc: "文本指令生成高质量图像" },
  "Image Edit": { label: "图像编辑", sub: "Editing Arena", desc: "基于指令的智能图像修改" },
  "Search": { label: "智能搜索", sub: "Search Arena", desc: "联网检索与信息整合能力" },
  "Text-to-Video": { label: "文生视频", sub: "Video Gen Arena", desc: "文本描述生成动态视频" },
  "Image-to-Video": { label: "图生视频", sub: "Animation Arena", desc: "静态图像转化为动态视频" }
};

// Leaderboard Card Component
const LeaderboardCard = ({ title, data, onExpand }) => {
  const previewData = data.slice(0, 5);
  const IconComp = iconComponents[title] || BarChart3;
  const config = categoryConfig[title] || { label: title, sub: "Leaderboard", desc: "" };

  return (
    <motion.div 
      layoutId={`card-${title}`}
      className="glass-panel rounded-2xl p-6 relative overflow-hidden group hover-glow cursor-pointer h-full flex flex-col transition-all border border-white/5 hover:border-cyber-primary/40 bg-[#0a0a0f]"
      onClick={onExpand}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
    >
      <div className="absolute -top-6 -right-6 p-4 opacity-[0.02] group-hover:opacity-[0.08] transition-all duration-500 scale-150 rotate-12 pointer-events-none">
        <IconComp size={180} />
      </div>

      <div className="relative z-10 flex-1">
        <div className="flex justify-between items-start mb-6">
          <div className="flex gap-4">
            <div className="p-3 bg-gradient-to-br from-cyber-primary/20 to-cyber-accent/10 border border-cyber-primary/20 rounded-xl text-cyber-primary group-hover:text-white group-hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-300">
              <IconComp size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-100 tracking-wide group-hover:text-cyber-primary transition-colors">
                {config.label}
              </h3>
              <p className="text-xs font-mono text-cyber-muted uppercase tracking-wider opacity-70 mt-0.5">
                {config.sub}
              </p>
            </div>
          </div>
          <div className="p-2 rounded-full hover:bg-white/10 text-cyber-muted/50 group-hover:text-cyber-primary transition-all">
            <ArrowRight size={18} className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
          </div>
        </div>

        <div className="space-y-2 mb-6">
          {previewData.map((model, idx) => (
            <div key={idx} className="flex items-center justify-between text-sm py-2 px-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.06] transition-colors border border-transparent hover:border-white/5 group/item">
              <div className="flex items-center gap-3 overflow-hidden min-w-0">
                <span className={`w-5 font-mono font-bold text-center text-sm ${getMedalColor(model.rank)}`}>
                  #{model.rank}
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="truncate text-gray-300 font-medium group-hover/item:text-white transition-colors text-[13px]">
                    {model.model}
                  </span>
                  {model.organization && (
                    <span className="text-[10px] text-gray-600 truncate">
                      {model.organization}
                    </span>
                  )}
                </div>
              </div>
              <span className="font-mono text-cyber-primary text-xs bg-cyber-primary/5 px-2 py-0.5 rounded ml-2 shrink-0 border border-cyber-primary/10">
                {formatNumber(model.score)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-white/5 flex justify-between items-center">
        <div className="text-[10px] text-gray-500 font-mono bg-white/5 px-2 py-1 rounded">
          {data.length} MODELS
        </div>
        <span className="text-xs text-cyber-muted group-hover:text-white transition-colors flex items-center gap-1.5">
          完整榜单 <ChevronRight size={12} />
        </span>
      </div>
    </motion.div>
  );
};

// Full Detail Modal Component
const DetailModal = ({ title, data, onClose }) => {
  const [search, setSearch] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'rank', direction: 'asc' });
  const IconComp = iconComponents[title] || BarChart3;
  const config = categoryConfig[title] || { label: title, sub: "Leaderboard" };

  const processedData = useMemo(() => {
    let result = [...data];
    if (search) {
      const lowerSearch = search.toLowerCase();
      result = result.filter(item => 
        String(item.model).toLowerCase().includes(lowerSearch) ||
        String(item.organization).toLowerCase().includes(lowerSearch)
      );
    }
    result.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];
      
      // Handle specific types
      if (sortConfig.key === 'organization') {
        aVal = aVal || '';
        bVal = bVal || '';
      } else {
        // Numerical sort for ranks/scores
        aVal = Number(aVal) || 0;
        bVal = Number(bVal) || 0;
      }

      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    return result;
  }, [data, search, sortConfig]);

  const handleSort = (key) => {
    setSortConfig(current => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  return (
    <motion.div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div 
        layoutId={`card-${title}`}
        className="w-full max-w-7xl h-[90vh] bg-[#0E0E12] rounded-2xl flex flex-col overflow-hidden shadow-2xl border border-white/10 relative"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-[#0A0A0F] shrink-0">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-cyber-primary/10 rounded-xl text-cyber-primary">
              <IconComp size={32} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                {config.label} <span className="text-cyber-primary">全量榜单</span>
              </h2>
              <p className="text-sm text-gray-500 font-mono uppercase tracking-widest mt-1">
                Global {config.sub} • {data.length} Models Evaluated
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-cyber-primary transition-colors">
                <Search size={16} />
              </div>
              <input 
                type="text" 
                placeholder="搜索模型或机构..." 
                className="bg-black/30 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyber-primary/50 focus:bg-black/50 transition-all w-72 placeholder:text-gray-600"
                value={search}
                onChange={e => setSearch(e.target.value)}
                autoFocus
              />
            </div>
            <button onClick={onClose} className="p-2.5 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Table Header */}
        <div className="bg-[#121218] border-b border-white/5 px-6 py-3 grid grid-cols-12 text-xs font-mono uppercase tracking-wider text-gray-500 font-semibold">
          <div className="col-span-1 cursor-pointer hover:text-cyber-primary flex items-center gap-1" onClick={() => handleSort('rank')}>
            排名
          </div>
          <div className="col-span-5 md:col-span-4 cursor-pointer hover:text-cyber-primary flex items-center gap-1" onClick={() => handleSort('model')}>
            模型名称
          </div>
          <div className="col-span-3 md:col-span-3 cursor-pointer hover:text-cyber-primary flex items-center gap-1" onClick={() => handleSort('organization')}>
            研发机构
          </div>
          <div className="col-span-3 md:col-span-2 text-right cursor-pointer hover:text-cyber-primary flex items-center justify-end gap-1" onClick={() => handleSort('score')}>
            Elo 积分
          </div>
          <div className="hidden md:flex md:col-span-2 text-right cursor-pointer hover:text-cyber-primary items-center justify-end gap-1" onClick={() => handleSort('votes')}>
            投票样本数
          </div>
        </div>

        {/* Table Body */}
        <div className="flex-1 overflow-auto custom-scrollbar bg-[#050505]">
          {processedData.map((row, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx < 20 ? idx * 0.01 : 0 }} 
              className="grid grid-cols-12 px-6 py-4 border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors items-center group"
            >
              <div className={`col-span-1 font-mono font-bold text-lg ${getMedalColor(row.rank)}`}>
                #{row.rank}
              </div>
              
              <div className="col-span-5 md:col-span-4 pr-4">
                <div className="text-sm font-medium text-gray-200 group-hover:text-cyber-primary transition-colors truncate">
                  {row.model}
                </div>
                <div className="text-[10px] text-gray-600 mt-0.5 font-mono px-1.5 py-0.5 bg-white/[0.03] rounded inline-block border border-white/[0.02]">
                  {row.license || 'Proprietary'}
                </div>
              </div>

              <div className="col-span-3 md:col-span-3 flex items-center gap-2 text-sm text-gray-400">
                {row.organization && (
                  <>
                    <span className="text-base" title={getCountryFlag(row.organization) ? "所属国家" : ""}>
                      {getCountryFlag(row.organization) || <Building2 size={14} className="opacity-30" />}
                    </span>
                    <span className="truncate text-gray-300">{row.organization}</span>
                  </>
                )}
              </div>

              <div className="col-span-3 md:col-span-2 text-right">
                <span className="font-mono text-cyber-primary font-bold text-base bg-cyber-primary/10 px-3 py-1 rounded border border-cyber-primary/20">
                  {formatNumber(row.score)}
                </span>
              </div>

              <div className="hidden md:block md:col-span-2 text-right text-gray-500 font-mono text-sm">
                {formatNumber(row.votes)}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

function App() {
  const [selectedBoard, setSelectedBoard] = useState(null);
  
  // Environment Variables
  const appTitle = import.meta.env.VITE_APP_TITLE || "Arena Intelligence";
  const appDesc = import.meta.env.VITE_APP_DESCRIPTION || "Global AI Benchmark System";

  const categories = Object.keys(categoryConfig);

  return (
    <div className="min-h-screen pb-20 bg-[#050505] text-gray-200 selection:bg-cyber-primary/30">
      {/* Background */}
      <div className="fixed inset-0 bg-grid-pattern opacity-20 pointer-events-none z-0"></div>
      <div className="fixed inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] pointer-events-none z-0"></div>

      {/* Navbar */}
      <header className="fixed top-0 w-full z-40 border-b border-white/5 bg-[#050505]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3.5 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-violet-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-blue-900/20 group-hover:scale-105 transition-transform">
              LM
            </div>
            <div>
              <div className="font-bold text-lg tracking-tight text-white leading-none flex items-center gap-2">
                {appTitle.split(' ')[0]} <span className="text-cyber-primary font-extrabold">{appTitle.split(' ').slice(1).join(' ')}</span>
              </div>
              <div className="text-[9px] text-gray-500 tracking-[0.2em] uppercase mt-1.5 font-semibold">
                {appDesc}
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/5 border border-green-500/10 text-[10px] font-mono text-green-400 tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            LIVE DATA CONNECTED
          </div>
        </div>
      </header>

      <main className="relative z-10 pt-32 max-w-7xl mx-auto px-6">
        {/* Hero */}
        <div className="text-center mb-24 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-cyber-primary/10 blur-[120px] rounded-full pointer-events-none"></div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }} 
            className="inline-block mb-6 px-4 py-1.5 rounded-full border border-cyber-primary/20 bg-cyber-primary/5 text-cyber-primary text-xs font-mono tracking-wider"
          >
            2025 年度全球大模型竞技场
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold mb-8 text-white tracking-tight leading-tight"
          >
            探寻人工智能的 <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary via-purple-400 to-cyber-primary bg-[length:200%_auto] animate-[pulse_4s_ease-in-out_infinite] neon-text">认知边界</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg max-w-4xl mx-auto font-light leading-relaxed"
          >
            基于盲测机制的权威评测体系。覆盖逻辑推理、视觉认知、创意创作等 8 大核心维度。用真实人类反馈，定义 AI 进化的标尺。
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
            >
              <LeaderboardCard 
                title={cat} 
                data={rawData[cat] || []} 
                onExpand={() => setSelectedBoard({ title: cat, data: rawData[cat] || [] })}
              />
            </motion.div>
          ))}
        </div>
      </main>

      <AnimatePresence>
        {selectedBoard && (
          <DetailModal 
            title={selectedBoard.title} 
            data={selectedBoard.data} 
            onClose={() => setSelectedBoard(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
