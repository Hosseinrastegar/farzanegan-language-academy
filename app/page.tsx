'use client';

import { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  Clock, 
  MapPin, 
  Headphones, 
  BookOpen, 
  ScrollText, 
  BookText,
  GraduationCap,
  CalendarDays,
  Menu,
  X,
  Moon,
  Sun,
  ChevronLeft
} from 'lucide-react';

// Form and Quiz Components
const PlacementTest = () => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const questions = [
    {
      q: "جای خالی را پر کنید: I ___ to the store yesterday.",
      options: ["go", "went", "gone", "going"],
      correct: 1
    },
    {
      q: "کدام گزینه صحیح است؟ She has been living here ___ 2015.",
      options: ["since", "for", "in", "at"],
      correct: 0
    },
    {
      q: "If I had known the truth, I ___ helped you.",
      options: ["would", "will have", "would have", "had"],
      correct: 2
    }
  ];

  const handleNext = () => {
    if (selectedOption === null) return;
    
    if (selectedOption === questions[step].correct) {
      setScore(s => s + 1);
    }
    
    if (step < questions.length - 1) {
      setStep(s => s + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    let result = { level: "", desc: "" };
    if (score <= 1) result = { level: "مبتدی (Beginner)", desc: "پایه‌سازی واژگان و گرامرهای بنیادین مناسب شماست. (کلاس‌های پایه پیشنهاد می‌شود)" };
    else if (score === 2) result = { level: "متوسط (Intermediate)", desc: "تقویت مهارت‌های گفتاری و شنیداری در سطح فراتر از پایه. (کلاس‌های مکالمه گروهی پیشنهاد می‌شود)" };
    else result = { level: "پیشرفته (Advanced)", desc: "بهبود جریان صحبت و درک متون پیچیده. (دوره‌های فشرده یا آیلتس پیشنهاد می‌شود)" };

    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-700 text-center animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-lg mx-auto">
        <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold mb-2 text-slate-800 dark:text-slate-100">آزمون به پایان رسید</h3>
        <p className="text-slate-600 dark:text-slate-400 mb-6">نمره شما: <span className="font-bold text-amber-500 text-xl mx-2">{score}</span> از {questions.length}</p>
        <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-6 mb-6">
          <p className="font-semibold text-slate-800 dark:text-slate-200 mb-2">سطح تخمینی: {result.level}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{result.desc}</p>
        </div>
        <button 
          onClick={() => {
            setStep(0); setScore(0); setFinished(false); setSelectedOption(null);
          }}
          className="text-blue-600 dark:text-blue-400 hover:underline font-medium text-sm"
        >
          آزمون مجدد
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-700 max-w-lg mx-auto transition-colors duration-300">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">تعیین سطح سریع</h3>
        <span className="text-sm font-medium bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 py-1 px-3 rounded-full">
          سوال {step + 1} از {questions.length}
        </span>
      </div>
      
      <p className="text-lg font-medium text-slate-800 dark:text-slate-100 mb-6" dir="ltr">{questions[step].q}</p>
      
      <div className="space-y-3 mb-8" dir="ltr">
        {questions[step].options.map((opt, i) => (
          <button
            key={i}
            onClick={() => setSelectedOption(i)}
            className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 font-medium ${
              selectedOption === i 
                ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-400 dark:bg-blue-900/20 dark:text-blue-300' 
                : 'border-slate-200 hover:border-blue-300 text-slate-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-800'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
      
      <button 
        onClick={handleNext}
        disabled={selectedOption === null}
        className="w-full bg-blue-800 hover:bg-blue-900 text-white font-medium py-4 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {step === questions.length - 1 ? 'مشاهده نتیجه' : 'سوال بعدی'}
      </button>
    </div>
  );
};

const BookingForm = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  if (status === 'success') {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-10 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-700 text-center animate-in zoom-in-95 duration-500">
        <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
           <CheckCircle className="w-10 h-10" />
        </div>
        <h3 className="text-2xl font-bold mb-3 text-slate-800 dark:text-slate-100">رزرو با موفقیت انجام شد!</h3>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
          اطلاعات شما ثبت شد. به زودی برای هماهنگی و مشاوره نهایی از طریق پیامک یا تماس با شما ارتباط برقرار خواهیم کرد.
        </p>
        <button 
          onClick={() => setStatus('idle')}
          className="bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-200 font-medium py-3 px-8 rounded-xl transition-colors"
        >
          رزرو جدید
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 lg:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100 dark:border-slate-700">
      <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">رزرو آنلاین کلاس و مشاوره</h3>
      <p className="text-slate-600 dark:text-slate-400 mb-8">فرصت را از دست ندهید. همین حالا جای خود را رزرو کنید.</p>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">نام و نام خانوادگی</label>
          <input required type="text" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 text-slate-800 dark:text-slate-100 transition-all placeholder:text-slate-400" placeholder="مثلاً: علی محمدی" />
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">شماره تماس (پاسخگو)</label>
          <input required type="tel" dir="ltr" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 text-slate-800 dark:text-slate-100 transition-all placeholder:text-slate-400 text-left" placeholder="0915..." />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">نوع کلاس</label>
            <select className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 text-slate-800 dark:text-slate-100 transition-all">
              <option>حضوری (مشهد)</option>
              <option>آنلاین (سراسر کشور)</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">شیوه آموزش</label>
            <select className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 text-slate-800 dark:text-slate-100 transition-all">
              <option>گروهی</option>
              <option>خصوصی</option>
            </select>
          </div>
        </div>

        <button 
          disabled={status === 'loading'}
          className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-lg py-4 rounded-xl mt-4 transition-all hover:-translate-y-1 shadow-[0_4px_15px_rgba(245,158,11,0.3)] disabled:opacity-75 disabled:cursor-wait disabled:hover:translate-y-0"
        >
          {status === 'loading' ? 'در حال ثبت...' : 'ثبت رزرو نهایی'}
        </button>
      </form>
    </div>
  );
};

export default function LandingPage() {
  const [isDark, setIsDark] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Initialize theme securely on client
  useEffect(() => {
    if (typeof window !== "undefined") {
      const isSystemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      // Use setTimeout to avoid synchronous setState inside effect warning
      setTimeout(() => setIsDark(isSystemDark), 0);
    }
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update DOM when theme changes
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 dark:bg-slate-900/95 shadow-sm border-b border-slate-200 dark:border-slate-800' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-800 rounded-xl flex items-center justify-center shadow-md">
                <GraduationCap className="text-amber-400 w-7 h-7" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl lg:text-2xl tracking-tight text-slate-800 dark:text-slate-100">آکادمی زبان</span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">استاد دانشگاه آزاد مشهد</span>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-600 dark:text-slate-300 font-medium hover:text-amber-500 transition-colors">ویژگی‌ها</a>
              <a href="#classes" className="text-slate-600 dark:text-slate-300 font-medium hover:text-amber-500 transition-colors">کلاس‌ها و تعرفه</a>
              <a href="#quiz" className="text-slate-600 dark:text-slate-300 font-medium hover:text-amber-500 transition-colors">تعیین سطح آنلاین</a>
              <a href="#booking" className="bg-amber-500 text-slate-900 font-semibold px-6 py-2.5 rounded-full hover:bg-amber-400 transition-all hover:shadow-[0_4px_12px_rgba(245,158,11,0.2)] hover:-translate-y-0.5">ثبت‌نام سریع</a>
              
              {/* Theme Toggle */}
              <button 
                onClick={() => setIsDark(!isDark)} 
                className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500"
                aria-label="Toggle dark mode"
              >
                {isDark ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-slate-600" />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-4">
              <button onClick={() => setIsDark(!isDark)} className="p-2 text-slate-500 dark:text-amber-400">
                {isDark ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
              </button>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-800 dark:text-slate-200">
                {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 absolute w-full animate-in slide-in-from-top-2">
            <div className="flex flex-col space-y-4">
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 dark:text-slate-300 font-medium p-2">ویژگی‌ها</a>
              <a href="#classes" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 dark:text-slate-300 font-medium p-2">کلاس‌ها و تعرفه</a>
              <a href="#quiz" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 dark:text-slate-300 font-medium p-2">تعیین سطح آنلاین</a>
              <a href="#booking" onClick={() => setMobileMenuOpen(false)} className="bg-amber-500 text-slate-900 font-semibold px-4 py-3 rounded-xl text-center">رزرو آنلاین</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50 via-slate-50 to-slate-50 dark:from-slate-800 dark:via-slate-900 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            {/* Text Content */}
            <div className="text-center lg:text-right">
              <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-semibold mb-6 shadow-sm border border-blue-200 dark:border-blue-800">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
                </span>
                ثبت‌نام ترم جدید آغاز شد
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
                اگر سال‌هاست به سطح دلخواهت نرسیدی، <br/>
                <span className="text-blue-700 dark:text-blue-400">راه اصولی اینجاست</span>
              </h1>
              <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-10">
                تحت تدریس و نظارت مستقیم استاد تمام دانشگاه آزاد مشهد. تلفیقی بی‌نظیر از استانداردهای آکادمیک و مکالمه کاربردی برای رسیدن به تسلط واقعی در کوتاه‌ترین زمان ممکن.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a href="#quiz" className="bg-blue-800 hover:bg-blue-900 text-white font-medium px-8 py-4 rounded-xl transition-all hover:-translate-y-1 shadow-[0_8px_20px_rgba(30,58,138,0.2)] flex items-center justify-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  تعیین سطح آنلاین رایگان
                </a>
                <a href="#booking" className="bg-white dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 hover:border-amber-500 dark:hover:border-amber-500 font-medium px-8 py-4 rounded-xl transition-all hover:shadow-[0_8px_20px_rgba(0,0,0,0.05)] hover:-translate-y-1">
                  رزرو جلسه مشاوره
                </a>
              </div>
            </div>

            {/* Visual Object (HTML/CSS Based to avoid Three.js) */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative aspect-square">
                {/* Decorative Layers */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-200 to-amber-50 dark:from-amber-500/20 dark:to-transparent rounded-[3rem] rotate-3 transform -z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-bl from-blue-200 to-blue-50 dark:from-blue-600/20 dark:to-transparent rounded-[3rem] -rotate-6 transform -z-10"></div>
                {/* Main Image Frame (CSS Driven) */}
                <div className="absolute inset-0 bg-white dark:bg-slate-800 rounded-[3rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-slate-100 dark:border-slate-700 flex flex-col justify-center items-center overflow-hidden">
                  <div className="grid grid-cols-2 gap-4 p-8 w-full h-full opacity-80 mix-blend-multiply dark:mix-blend-screen">
                    <div className="bg-blue-50 dark:bg-blue-900/40 rounded-2xl p-6 flex flex-col justify-between">
                      <BookOpen className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                      <div className="font-bold text-lg text-slate-800 dark:text-slate-200" dir="ltr">IELTS Prep</div>
                    </div>
                    <div className="bg-amber-50 dark:bg-amber-900/30 rounded-2xl p-6 flex flex-col justify-between translate-y-4">
                      <Headphones className="w-8 h-8 text-amber-600 dark:text-amber-400" />
                      <div className="font-bold text-lg text-slate-800 dark:text-slate-200" dir="ltr">Speaking</div>
                    </div>
                    <div className="col-span-2 bg-slate-50 dark:bg-slate-700/50 rounded-2xl p-6 flex items-center justify-between">
                       <span className="font-bold text-slate-700 dark:text-slate-300">تسلط قطعی در مکالمه</span>
                       <CheckCircle className="w-6 h-6 text-green-500" />
                    </div>
                  </div>
                </div>
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-[0_15px_30px_rgba(0,0,0,0.1)] animate-bounce border border-slate-100 dark:border-slate-700" style={{ animationDuration: '3s' }}>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">🎯</span>
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">نتیجه تضمینی</p>
                      <p className="text-slate-900 dark:text-white font-bold">متد ویژه استادی</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Core Trust & Features Grid */}
      <section id="features" className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4">منابع جهانی، آموزش کاملاً اصولی</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">کلاس‌ها بر پایه معتبرترین منابع دانشگاهی و با رویکردی کاملاً عملی برای یادگیری عمیق طراحی شده‌اند.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="group bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 hover:border-amber-500 dark:hover:border-amber-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
               <div className="w-14 h-14 bg-white dark:bg-slate-700 rounded-2xl flex items-center justify-center mb-6 shadow-sm text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
                 <Headphones className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">شنیداری (Listening)</h3>
               <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm leading-relaxed">پرورش قدرت درک شنیداری با لهجه‌های مختلف جهان.</p>
               <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1.5 rounded-lg" dir="ltr">
                  Tactics for Listening
               </div>
            </div>

            <div className="group bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
               <div className="w-14 h-14 bg-white dark:bg-slate-700 rounded-2xl flex items-center justify-center mb-6 shadow-sm text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                 <BookOpen className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">درک مطلب (Reading)</h3>
               <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm leading-relaxed">تحلیل متون پیچیده و تکنیک‌های اسکن و اسکیم به روش آکادمیک.</p>
               <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30 px-3 py-1.5 rounded-lg" dir="ltr">
                  Active Reading
               </div>
            </div>

            <div className="group bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 hover:border-amber-500 dark:hover:border-amber-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
               <div className="w-14 h-14 bg-white dark:bg-slate-700 rounded-2xl flex items-center justify-center mb-6 shadow-sm text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
                 <ScrollText className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">گرامر (Grammar)</h3>
               <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm leading-relaxed">درک منطق زبان به جای حفظ فرمول‌ها، کاملاً کاربردی و مکالمه محور.</p>
               <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1.5 rounded-lg" dir="ltr">
                  Grammar in Use
               </div>
            </div>

            <div className="group bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
               <div className="w-14 h-14 bg-white dark:bg-slate-700 rounded-2xl flex items-center justify-center mb-6 shadow-sm text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                 <BookText className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">واژگان (Vocabulary)</h3>
               <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm leading-relaxed">گسترش اصولی دایره لغات در کانتکست‌های واقعی و روزمره.</p>
               <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30 px-3 py-1.5 rounded-lg" dir="ltr">
                  Oxford Word Skills
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="classes" className="py-24 bg-slate-50 dark:bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4">شفافیت کامل در سیستم آموزشی</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">کلاس‌های ما در دو فرمت استاندارد و پربازده ارائه می‌شوند تا بهترین نتیجه را رقم بزنند.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Group Class */}
            <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-8 lg:p-10 shadow-[0_4px_25px_rgba(0,0,0,0.03)] border border-slate-100 dark:border-slate-700">
               <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                 کلاس‌های گروهی
               </div>
               <h3 className="text-3xl font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-6 mb-6">
                 <span className="text-4xl text-blue-800 dark:text-blue-400 mr-2">۲</span> 
                 <span className="text-xl font-medium text-slate-500">میلیون تومان / ترم</span>
               </h3>
               <ul className="space-y-5 mb-10">
                 <li className="flex items-start gap-4">
                   <div className="mt-1 bg-green-100 dark:bg-green-900/30 p-1 rounded-full"><CheckCircle className="w-4 h-4 text-green-600" /></div>
                   <span className="text-slate-700 dark:text-slate-300">ظرفیت محدود ۳ الی ۴ نفر برای کارایی بالا</span>
                 </li>
                 <li className="flex items-start gap-4">
                   <div className="mt-1 bg-green-100 dark:bg-green-900/30 p-1 rounded-full"><CheckCircle className="w-4 h-4 text-green-600" /></div>
                   <span className="text-slate-700 dark:text-slate-300">۱۰ جلسه ۱ ساعته در هر ترم کامل</span>
                 </li>
                 <li className="flex items-start gap-4">
                   <div className="mt-1 bg-green-100 dark:bg-green-900/30 p-1 rounded-full"><CheckCircle className="w-4 h-4 text-green-600" /></div>
                   <span className="text-slate-700 dark:text-slate-300">هزینه هر جلسه تنها ۲۰۰,۰۰۰ تومان</span>
                 </li>
               </ul>
               <a href="#booking" className="block text-center w-full bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-blue-800 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600 font-bold py-4 rounded-xl transition-colors">ثبت‌نام کلاس گروهی</a>
            </div>

            {/* Private Class */}
            <div className="relative bg-slate-900 dark:bg-slate-800 rounded-[2.5rem] p-8 lg:p-10 shadow-[0_20px_40px_rgba(0,0,0,0.1)] border dark:border-amber-500/50 overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/20 rounded-bl-[100px] -z-10"></div>
               
               <div className="flex justify-between items-start mb-6">
                 <div className="inline-flex items-center gap-2 bg-amber-500 text-slate-900 px-4 py-2 rounded-full text-sm font-bold shadow-sm">
                   ویژه و خصوصی (VIP)
                 </div>
                 <div className="text-amber-400">
                    <GraduationCap className="w-8 h-8" />
                 </div>
               </div>

               <h3 className="text-3xl font-bold text-white border-b border-slate-700 pb-6 mb-6">
                 <span className="text-4xl text-white mr-2">۳</span> 
                 <span className="text-xl font-medium text-slate-400">میلیون تومان / ترم</span>
               </h3>
               <ul className="space-y-5 mb-10">
                 <li className="flex items-start gap-4">
                   <div className="mt-1 bg-amber-500/20 p-1 rounded-full"><CheckCircle className="w-4 h-4 text-amber-500" /></div>
                   <span className="text-slate-300">تمرکز صد در صد استاد روی نیازها و ضعف‌های شما</span>
                 </li>
                 <li className="flex items-start gap-4">
                   <div className="mt-1 bg-amber-500/20 p-1 rounded-full"><CheckCircle className="w-4 h-4 text-amber-500" /></div>
                   <span className="text-slate-300">منعطف در برنامه‌ریزی جلسات</span>
                 </li>
                 <li className="flex items-start gap-4">
                   <div className="mt-1 bg-amber-500/20 p-1 rounded-full"><CheckCircle className="w-4 h-4 text-amber-500" /></div>
                   <span className="text-slate-300">هزینه هر ساعت تنها ۳۰۰,۰۰۰ تومان</span>
                 </li>
               </ul>
               <a href="#booking" className="block text-center w-full bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold py-4 rounded-xl transition-colors">ثبت‌نام کلاس خصوصی</a>
            </div>
          </div>

          <div className="mt-12 text-center flex justify-center">
             <div className="inline-flex items-center gap-3 bg-white dark:bg-slate-800 px-6 py-4 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
               <div className="bg-amber-100 dark:bg-amber-900/50 p-2 rounded-full">
                 <Clock className="w-6 h-6 text-amber-600 dark:text-amber-400" />
               </div>
               <span className="font-semibold text-slate-800 dark:text-slate-300">ارائه کلاس‌ها هر روز از ۸ صبح تا ۲۳ شب (حتی در روزهای تعطیل)</span>
             </div>
          </div>
        </div>
      </section>

      {/* Placement Test Interactive Section */}
      <section id="quiz" className="py-24 bg-white dark:bg-slate-900 relative">
        <div className="absolute inset-0 bg-blue-50/50 dark:bg-slate-800/30 transform skew-y-3 origin-bottom-right -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4">آزمون رایگان تعیین سطح</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">با انجام این آزمون ۲ دقیقه‌ای، کلاس مناسب خود را بیابید.</p>
          </div>
          
          <PlacementTest />
          
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="booking" className="py-24 bg-slate-900 dark:bg-slate-800/60 text-white pb-32 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
             <div>
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">با حرفه‌ای‌ها مسیر را کوتاه کنید.</h2>
                <p className="text-slate-400 text-lg leading-relaxed mb-8">
                  فرم زیر را تکمیل کنید. استاد شخصاً سوابق و نتیجه تعیین سطح شما را بررسی کرده و بهترین پیشنهاد را ارائه می‌دهد.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center p-3 text-amber-500">
                      <MapPin />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">محل برگزاری حضوری</p>
                      <p className="font-semibold">ایران، مشهد (محدوده مشخص در تماس هماهنگ می‌شود)</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center p-3 text-amber-500">
                      <CalendarDays />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">زمان هماهنگی</p>
                      <p className="font-semibold">پاسخگویی سریع کمتر از ۲ ساعت</p>
                    </div>
                  </div>
                </div>
             </div>

             <div className="relative">
                {/* Decorative glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-amber-500 rounded-[2.5rem] blur opacity-25"></div>
                <div className="relative">
                  <BookingForm />
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
               <GraduationCap className="text-amber-500 w-6 h-6" />
               <span className="font-extrabold text-xl text-slate-900 dark:text-white">آکادمی زبان</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              تمامی حقوق برای آکادمی تخصصی زبان زیر نظر استاد دانشگاه آزاد مشهد محفوظ است.
            </p>
            <div className="flex gap-4">
               {/* Minimal social/link placeholders */}
               <span className="text-slate-400 hover:text-amber-500 transition-colors font-medium cursor-pointer">تماس: ۰۹۱۵۰۰۰۰۰۰۰</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
