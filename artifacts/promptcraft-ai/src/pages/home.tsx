import { useState, useEffect, useRef } from "react";
import { Sparkles, Copy, RefreshCw, Download, ChevronDown, ChevronUp, Check, Wand2, Zap, Shield, Clock, ArrowRight, Star, BookOpen, Youtube, Code2, Megaphone, Palette, Bot, History, X } from "lucide-react";
import { improvePrompt, saveToHistory, loadFromHistory, type PromptTemplate, type ToneType, type PromptHistory } from "@/lib/improvePrompt";

const TEMPLATE_OPTIONS: { value: PromptTemplate; label: string; icon: typeof Bot; description: string }[] = [
  { value: "general", label: "General", icon: Bot, description: "All-purpose AI assistant" },
  { value: "blog", label: "Blog / Writing", icon: BookOpen, description: "SEO-optimized content" },
  { value: "youtube", label: "YouTube", icon: Youtube, description: "Video scripts & ideas" },
  { value: "coding", label: "Coding", icon: Code2, description: "Software & technical" },
  { value: "marketing", label: "Marketing", icon: Megaphone, description: "Copy & campaigns" },
  { value: "creative", label: "Creative", icon: Palette, description: "Stories & imagination" },
];

const TONE_OPTIONS: { value: ToneType; label: string; color: string }[] = [
  { value: "professional", label: "Professional", color: "from-violet-500 to-indigo-500" },
  { value: "conversational", label: "Conversational", color: "from-green-500 to-green-600" },
  { value: "persuasive", label: "Persuasive", color: "from-orange-500 to-orange-600" },
  { value: "educational", label: "Educational", color: "from-cyan-500 to-teal-500" },
  { value: "creative", label: "Creative", color: "from-pink-500 to-pink-600" },
];

const EXAMPLE_PROMPTS = [
  {
    category: "Coding",
    rough: "make a login page",
    improved: `**Role:**\nAct as an expert senior software engineer with 10+ years of professional experience...\n\n**Task:**\nBuild a secure, accessible login page component...\n\n**Output Format:**\nProvide clean, commented code with TypeScript types...`,
  },
  {
    category: "Blog Writing",
    rough: "write about AI",
    improved: `**Role:**\nAct as an expert content writer and SEO expert with 10+ years of professional experience...\n\n**Task:**\nWrite a comprehensive blog post about artificial intelligence...\n\n**Output Format:**\nStructure the content with an engaging introduction...`,
  },
  {
    category: "Marketing",
    rough: "ad for my product",
    improved: `**Role:**\nAct as an expert digital marketing strategist and copywriter...\n\n**Task:**\nCreate high-converting advertisement copy...\n\n**Output Format:**\nApply the AIDA framework...`,
  },
];

const BENEFITS = [
  { icon: Clock, title: "Save Hours of Time", description: "Stop wasting time on bad prompts. Get perfect results on the first try, every time." },
  { icon: Zap, title: "Better AI Output", description: "Structured prompts extract 10x more value from any AI tool — ChatGPT, Claude, Gemini." },
  { icon: Star, title: "Beginner Friendly", description: "No experience needed. Our tool transforms anyone into a prompt engineering expert." },
  { icon: Shield, title: "No Skills Required", description: "Just type what you want, naturally. We handle all the prompt engineering for you." },
];

const FAQ_ITEMS = [
  {
    q: "What is a prompt?",
    a: "A prompt is the instruction or question you give to an AI. The quality of your prompt directly determines the quality of the AI's response. Better prompts = better results.",
  },
  {
    q: "Why should I improve my prompts?",
    a: "Vague prompts give vague answers. A well-structured prompt with clear role, context, and output format can dramatically improve AI responses — often by 5-10x in usefulness.",
  },
  {
    q: "Is PromptCraft AI free to use?",
    a: "Yes! PromptCraft AI is completely free. The prompt improvement logic runs entirely in your browser — no account, no API key, no data stored on our servers.",
  },
  {
    q: "Which AI tools work with these improved prompts?",
    a: "Any AI! ChatGPT, Claude, Gemini, Grok, Copilot — the improved prompts work universally across all major AI models.",
  },
  {
    q: "How does the improvement work?",
    a: "We apply a structured framework: Role (who the AI should be), Task (what to do), Context (background info), Tone (how to write), and Output Format (how to present results).",
  },
];

export default function HomePage() {
  const [inputPrompt, setInputPrompt] = useState("");
  const [outputPrompt, setOutputPrompt] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState<PromptTemplate>("general");
  const [selectedTone, setSelectedTone] = useState<ToneType>("professional");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [history, setHistory] = useState<PromptHistory[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const toolRef = useRef<HTMLDivElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHistory(loadFromHistory());
  }, []);

  const handleImprove = () => {
    if (!inputPrompt.trim()) return;
    setIsLoading(true);
    setOutputPrompt("");

    setTimeout(() => {
      const result = improvePrompt(inputPrompt, selectedTemplate, selectedTone);
      setOutputPrompt(result);
      setIsLoading(false);

      const newEntry: PromptHistory = {
        id: Date.now().toString(),
        original: inputPrompt,
        improved: result,
        template: selectedTemplate,
        tone: selectedTone,
        timestamp: new Date(),
      };
      const updated = [newEntry, ...history].slice(0, 20);
      setHistory(updated);
      saveToHistory(updated);

      setTimeout(() => {
        outputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }, 800);
  };

  const handleRegenerate = () => {
    if (!inputPrompt.trim()) return;
    setIsLoading(true);
    setOutputPrompt("");
    setTimeout(() => {
      const result = improvePrompt(inputPrompt, selectedTemplate, selectedTone);
      setOutputPrompt(result);
      setIsLoading(false);
    }, 600);
  };

  const handleCopy = async () => {
    if (!outputPrompt) return;
    await navigator.clipboard.writeText(outputPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!outputPrompt) return;
    const blob = new Blob([outputPrompt], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "improved-prompt.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const scrollToTool = () => {
    toolRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* Animated top banner */}
      <div className="fixed top-0 left-0 right-0 z-[60] overflow-hidden" style={{ height: "36px" }}>
        <div className="absolute inset-0 flow-gradient opacity-90" />
        <div className="absolute inset-0 flex items-center justify-center gap-3">
          <span className="text-white text-xs sm:text-sm font-semibold tracking-wide animate-pulse-slow select-none">
            ✦
          </span>
          <a
            href="https://www.youtube.com/@TechBrainHarseet"
            target="_blank"
            rel="noopener noreferrer"
            className="relative text-white text-xs sm:text-sm font-bold tracking-widest uppercase hover:opacity-80 transition-opacity"
          >
            <span className="banner-shimmer">Created by Tech Brain Harseet</span>
          </a>
          <span className="text-white text-xs sm:text-sm font-semibold tracking-wide animate-pulse-slow select-none">
            ✦
          </span>
        </div>
      </div>

      <nav className="fixed left-0 right-0 z-50 glass border-b border-white/5" style={{ top: "36px" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flow-gradient flex items-center justify-center">
              <Wand2 className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg">PromptCraft <span className="gradient-text">AI</span></span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-lg hover:bg-white/5"
              data-testid="button-history"
            >
              <History className="w-4 h-4" />
              <span className="hidden sm:inline">History</span>
              {history.length > 0 && (
                <span className="bg-primary/20 text-primary text-xs px-1.5 py-0.5 rounded-full">{history.length}</span>
              )}
            </button>
            <button
              onClick={scrollToTool}
              className="flow-gradient text-white text-sm font-medium px-4 py-2 rounded-lg transition-all hover:scale-105 active:scale-95"
              data-testid="button-nav-try"
            >
              Try Now
            </button>
          </div>
        </div>
      </nav>

      {showHistory && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowHistory(false)} />
          <div className="relative w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="font-semibold text-foreground">Prompt History</h3>
              <button onClick={() => setShowHistory(false)} className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-y-auto flex-1 p-4 space-y-3">
              {history.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No history yet. Improve a prompt to get started!</p>
              ) : (
                history.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setInputPrompt(item.original);
                      setOutputPrompt(item.improved);
                      setSelectedTemplate(item.template);
                      setSelectedTone(item.tone);
                      setShowHistory(false);
                      setTimeout(() => toolRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
                    }}
                    className="w-full text-left p-3 rounded-xl bg-background hover:bg-white/5 border border-border hover:border-primary/40 transition-all"
                    data-testid={`history-item-${item.id}`}
                  >
                    <p className="text-sm font-medium text-foreground line-clamp-1">{item.original}</p>
                    <p className="text-xs text-muted-foreground mt-1">{item.template} · {item.tone} · {item.timestamp.toLocaleDateString()}</p>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-32 pb-12">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "1.5s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary text-sm font-medium px-4 py-2 rounded-full">
            <Sparkles className="w-4 h-4" />
            AI-Powered Prompt Engineering
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight tracking-tight">
            Turn Any Idea Into a{" "}
            <span className="gradient-text">Perfect AI Prompt</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            No more bad AI results. Upgrade your prompts instantly — and get professional-quality output from any AI tool.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={scrollToTool}
              className="group flex items-center gap-2 flow-gradient text-white font-semibold px-8 py-4 rounded-xl transition-all hover:scale-105 active:scale-95 glow-purple text-lg"
              data-testid="button-hero-cta"
            >
              Try It Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <span className="text-sm text-muted-foreground">No signup required</span>
          </div>

          <div className="flex items-center justify-center gap-6 pt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5"><Check className="w-4 h-4 text-green-400" /> 100% Free</div>
            <div className="flex items-center gap-1.5"><Check className="w-4 h-4 text-green-400" /> Works with any AI</div>
            <div className="flex items-center gap-1.5"><Check className="w-4 h-4 text-green-400" /> Instant results</div>
          </div>
        </div>

        <button
          onClick={scrollToTool}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-colors animate-bounce"
        >
          <ChevronDown className="w-6 h-6" />
        </button>
      </section>

      <section className="py-20 px-4" id="how-it-works">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg">Three steps to perfect prompts, every time</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { step: "01", icon: "✏️", title: "Enter Your Rough Prompt", desc: "Type whatever you want — even just a few words. Don't worry about structure or format." },
              { step: "02", icon: "🧠", title: "AI Enhances It", desc: "Our engine adds role, context, tone, and output format to transform your idea into a pro-level prompt." },
              { step: "03", icon: "🚀", title: "Copy & Use Anywhere", desc: "Paste the improved prompt into ChatGPT, Claude, Gemini, or any AI tool for dramatically better results." },
            ].map((item, i) => (
              <div key={i} className="relative glass rounded-2xl p-6 gradient-border group hover:scale-105 transition-transform duration-300">
                <div className="text-5xl mb-4">{item.icon}</div>
                <div className="text-xs font-bold text-primary/60 tracking-widest mb-2">{item.step}</div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                {i < 2 && (
                  <div className="hidden sm:block absolute top-1/2 -right-3 -translate-y-1/2 z-10">
                    <ArrowRight className="w-6 h-6 text-primary/40" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={toolRef} className="py-20 px-4" id="tool">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Improve Your Prompt</h2>
            <p className="text-muted-foreground text-lg">Paste any rough prompt and watch it transform</p>
          </div>

          <div className="glass rounded-2xl p-6 sm:p-8 gradient-border space-y-6">
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">Choose Template</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {TEMPLATE_OPTIONS.map(({ value, label, icon: Icon, description }) => (
                  <button
                    key={value}
                    onClick={() => setSelectedTemplate(value)}
                    data-testid={`template-${value}`}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      selectedTemplate === value
                        ? "bg-primary/20 border border-primary/50 text-primary"
                        : "bg-white/5 border border-border hover:border-primary/30 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">Select Tone</label>
              <div className="flex flex-wrap gap-2">
                {TONE_OPTIONS.map(({ value, label }) => (
                  <button
                    key={value}
                    onClick={() => setSelectedTone(value)}
                    data-testid={`tone-${value}`}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                      selectedTone === value
                        ? "flow-gradient text-white font-bold scale-105"
                        : "bg-white/5 border border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-muted-foreground">Your Rough Prompt</label>
                <span className="text-xs text-muted-foreground">{charCount} chars</span>
              </div>
              <textarea
                value={inputPrompt}
                onChange={(e) => {
                  setInputPrompt(e.target.value);
                  setCharCount(e.target.value.length);
                }}
                placeholder="e.g., write a blog post about AI, make me a Python function that..."
                className="w-full h-36 bg-background/50 border border-border rounded-xl p-4 text-sm text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-mono"
                data-testid="input-prompt"
              />
            </div>

            <button
              onClick={handleImprove}
              disabled={!inputPrompt.trim() || isLoading}
              data-testid="button-improve"
              className="w-full flex items-center justify-center gap-3 flow-gradient disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] text-base"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Improving your prompt...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Improve Prompt
                </>
              )}
            </button>

            {outputPrompt && (
              <div ref={outputRef} className="space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center justify-between">
                  <label className="block text-sm font-medium text-green-400">Improved Prompt</label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleRegenerate}
                      data-testid="button-regenerate"
                      className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors bg-white/5 hover:bg-white/10 border border-border rounded-lg px-3 py-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Regenerate
                    </button>
                    <button
                      onClick={handleDownload}
                      data-testid="button-download"
                      className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors bg-white/5 hover:bg-white/10 border border-border rounded-lg px-3 py-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </button>
                    <button
                      onClick={handleCopy}
                      data-testid="button-copy"
                      className={`flex items-center gap-1.5 text-xs font-medium transition-all px-3 py-1.5 rounded-lg ${
                        copied
                          ? "bg-green-500/20 border border-green-500/50 text-green-400"
                          : "bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary"
                      }`}
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copied ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
                <div className="relative">
                  <pre className="w-full min-h-48 bg-background/60 border border-green-500/20 rounded-xl p-4 text-sm text-foreground whitespace-pre-wrap font-mono leading-relaxed overflow-auto">
                    {outputPrompt}
                  </pre>
                  <div className="absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-background/20 to-transparent rounded-b-xl pointer-events-none" />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-20 px-4" id="examples">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Before vs. After</h2>
            <p className="text-muted-foreground text-lg">See the dramatic difference a structured prompt makes</p>
          </div>
          <div className="space-y-6">
            {EXAMPLE_PROMPTS.map((ex, i) => (
              <div key={i} className="glass rounded-2xl overflow-hidden gradient-border">
                <div className="px-6 py-3 border-b border-border bg-white/2">
                  <span className="text-xs font-bold text-primary tracking-widest uppercase">{ex.category}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border">
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-red-400" />
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Before (Rough)</span>
                    </div>
                    <p className="text-sm text-muted-foreground bg-background/40 rounded-lg px-4 py-3 italic font-mono">"{ex.rough}"</p>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-green-400" />
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">After (Improved)</span>
                    </div>
                    <div className="text-sm text-foreground bg-background/40 rounded-lg px-4 py-3 font-mono leading-relaxed line-clamp-4">
                      {ex.improved}
                    </div>
                    <p className="text-xs text-primary mt-2">+ Role, Context, Tone, Output Format, Constraints</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4" id="benefits">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Why Use PromptCraft AI?</h2>
            <p className="text-muted-foreground text-lg">Built for everyone — from beginners to power users</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {BENEFITS.map(({ icon: Icon, title, description }, i) => (
              <div key={i} className="flex gap-4 glass rounded-2xl p-6 gradient-border hover:scale-105 transition-transform duration-300">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4" id="faq">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-lg">Everything you need to know</p>
          </div>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, i) => (
              <div key={i} className="glass rounded-xl gradient-border overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  data-testid={`faq-${i}`}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors"
                >
                  <span className="font-medium text-foreground">{item.q}</span>
                  {openFaq === i ? (
                    <ChevronUp className="w-5 h-5 text-primary flex-shrink-0 ml-4" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0 ml-4" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 animate-in slide-in-from-top-2 duration-200">
                    <p className="text-muted-foreground text-sm leading-relaxed border-t border-border pt-4">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass rounded-3xl p-10 sm:p-14 gradient-border relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-cyan-500/10 pointer-events-none" />
            <div className="relative z-10 space-y-6">
              <div className="text-5xl">✨</div>
              <h2 className="text-3xl sm:text-4xl font-bold">
                Ready to <span className="gradient-text">supercharge</span> your AI?
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                Join thousands of users getting better AI results in seconds. Free forever, no signup needed.
              </p>
              <button
                onClick={scrollToTool}
                className="inline-flex items-center gap-2 flow-gradient text-white font-semibold px-10 py-4 rounded-xl transition-all hover:scale-105 active:scale-95 glow-purple text-lg"
                data-testid="button-final-cta"
              >
                <Wand2 className="w-5 h-5" />
                Start Improving Prompts
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 px-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md flow-gradient flex items-center justify-center">
              <Wand2 className="w-3 h-3 text-white" />
            </div>
            <span className="font-semibold text-sm">PromptCraft AI</span>
          </div>
          <p className="text-xs text-muted-foreground">Turn rough ideas into perfect prompts. Free, instant, no signup.</p>
          <a
            href="https://www.youtube.com/@TechBrainHarseet"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors group"
            data-testid="link-creator"
          >
            Created by{" "}
            <span className="gradient-text font-semibold group-hover:opacity-90 transition-opacity">
              Tech Brain Harseet
            </span>
            <svg className="w-3.5 h-3.5 text-red-500 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </a>
        </div>
      </footer>
    </div>
  );
}
