import React, { useState } from 'react';
import {
  Compass,
  Sparkles,
  ArrowLeft,
  RotateCcw,
  Music,
  Heart,
  Clock,
  Smile,
  Volume2,
  CalendarCheck,
} from 'lucide-react';

interface QuizQuestion {
  id: number;
  title: string;
  subtitle: string;
  options: {
    label: string;
    description: string;
    icon: React.ReactNode;
    tag: string;
    points: Record<string, number>;
  }[];
}

interface MatchResult {
  instrumentTitle: string;
  courseTitle: string;
  category: string;
  matchScore: number;
  summary: string;
  advantages: string[];
  recommendedAge: string;
  weeklyPractice: string;
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    title: 'هنرجو در چه رده سنی قرار دارد؟',
    subtitle: 'سازها بر اساس ارگونومی دست، وزن و مبانی شنیداری برای سنین مختلف بهینه‌سازی می‌شوند.',
    options: [
      {
        label: 'کودک خردسال (۳.۵ تا ۸ سال)',
        description: 'کشف ریتم با بازی و بلز پیش از ورود به سازهای جدی',
        icon: <Smile className="w-5 h-5 text-[#C29B53]" />,
        tag: 'کودک',
        points: { orff: 10, piano: 3, percussion: 3 },
      },
      {
        label: 'نوجوان و جوان (۹ تا ۱۸ سال)',
        description: 'انعطاف بالای انگشتان و آمادگی کامل برای نت‌خوانی تخصصی',
        icon: <Music className="w-5 h-5 text-[#BF1C2C]" />,
        tag: 'نوجوان',
        points: { piano: 6, guitar: 6, violin: 6, tar: 5, santur: 5 },
      },
      {
        label: 'بزرگسال (۱۹ سال به بالا)',
        description: 'علاقه‌مندی به آرامش روحی، بداهه‌نوازی یا تسلط بر تکنیک ساز',
        icon: <Heart className="w-5 h-5 text-[#BF1C2C]" />,
        tag: 'بزرگسال',
        points: { tar: 6, setar: 7, santur: 6, piano: 5, guitar: 5, vocal: 6, daf: 5 },
      },
    ],
  },
  {
    id: 2,
    title: 'چه سبک و فضایی از موسیقی به روحیه شما نزدیک‌تر است؟',
    subtitle: 'نوا و فرکانس کدام خانواده ساز حس عمیق‌تری به شما منتقل می‌کند؟',
    options: [
      {
        label: 'کلاسیک غربی، باشکوه و چندصدایی (پلی‌فونیک)',
        description: 'علاقه‌مند به هارمونی، آکوردها، موسیقی ارکسترال و فیلم',
        icon: <Sparkles className="w-5 h-5 text-[#C29B53]" />,
        tag: 'کلاسیک',
        points: { piano: 8, violin: 7, guitar: 4 },
      },
      {
        label: 'موسیقی اصیل ایرانی، عرفانی و دستگاهی',
        description: 'نوای سیم و پرده‌های سنتی، گوشه‌های شور، همایون و ماهور',
        icon: <Music className="w-5 h-5 text-[#BF1C2C]" />,
        tag: 'سنتی',
        points: { tar: 8, setar: 8, santur: 7, tonbak: 4 },
      },
      {
        label: 'ریتمیک، ضربی و پرانرژی',
        description: 'تپش ریتم، ادوار ایقاعی، رهاسازی انرژی دست و هیجان ریتم',
        icon: <Volume2 className="w-5 h-5 text-[#BF1C2C]" />,
        tag: 'کوبه‌ای',
        points: { daf: 8, tonbak: 8, percussion: 7 },
      },
      {
        label: 'آواز، تحریر و بیان احساس با حنجره',
        description: 'استفاده از ساز طبیعی بدن همراه با سلفژ و تصنیف‌خوانی',
        icon: <Heart className="w-5 h-5 text-[#C29B53]" />,
        tag: 'آواز',
        points: { vocal: 9, piano: 2, setar: 3 },
      },
    ],
  },
  {
    id: 3,
    title: 'در طول روز چه میزان فرصت برای تمرین خانگی دارید؟',
    subtitle: 'برخی سازها نیازمند اکول تمرین طولانی‌تر و برخی سازها سریع‌تر به ملودی می‌رسند.',
    options: [
      {
        label: 'روزانه ۲۰ تا ۳۰ دقیقه (زمان متمرکز و متعادل)',
        description: 'یادگیری پیوسته بدون فشار کاری زیاد',
        icon: <Clock className="w-5 h-5 text-[#C29B53]" />,
        tag: 'متعادل',
        points: { setar: 5, santur: 5, daf: 6, guitar: 5, orff: 6 },
      },
      {
        label: 'روزانه ۴۵ تا ۶۰ دقیقه به بالا (تمرین آکادمیک جدی)',
        description: 'آمادگی برای تمرین اتودهای تکنیکی و ورود به ارکستر',
        icon: <Clock className="w-5 h-5 text-[#BF1C2C]" />,
        tag: 'جدی',
        points: { piano: 7, violin: 8, tar: 6 },
      },
    ],
  },
];

const INSTRUMENT_PROFILES: Record<string, MatchResult> = {
  piano: {
    instrumentTitle: 'پیانو آکوستیک و کلاسیک',
    courseTitle: 'پیانو کلاسیک و مدرن',
    category: 'کلاویه‌ای و آکادمیک',
    matchScore: 97,
    summary: 'مادر سازها؛ بهترین انتخاب برای درک عمیق سلفژ، هارمونی و چندصدایی با اکول بین‌المللی ABRSM.',
    advantages: ['دید باز تصویری روی شستی‌ها', 'تقویت همزمان دو نیمکره مغز', 'پایه‌ای بی‌نظیر برای فهم کل موسیقی'],
    recommendedAge: 'از ۵ سال به بالا',
    weeklyPractice: '۴۰ دقیقه روزانه',
  },
  tar: {
    instrumentTitle: 'تار ایرانی',
    courseTitle: 'تار و سه‌تار ایرانی',
    category: 'سازهای اصیل ایرانی',
    matchScore: 96,
    summary: 'ساز شاهوار موسیقی دستگاهی ایران با کاسه پوستی و مضراب‌شناسی دقیق ردیف‌های میرزا عبدالله و شهنازی.',
    advantages: ['صدای پرصلابت و پرده‌بندی دقیق', 'تسلط بر ربع‌پرده‌های شور و همایون', 'عضویت سریع در ارکستر سنتی چنگ'],
    recommendedAge: 'از ۹ سال به بالا',
    weeklyPractice: '۳۰ تا ۴۵ دقیقه روزانه',
  },
  setar: {
    instrumentTitle: 'سه‌تار',
    courseTitle: 'تار و سه‌تار ایرانی',
    category: 'موسیقی دستگاهی و خلوت دل',
    matchScore: 95,
    summary: 'سازی با نجوای درونی و آرامش‌بخش؛ حمل آسان و یادگیری صمیمانه با ناخن سبابه.',
    advantages: ['صدای ملایم مناسب تمرین در آپارتمان', 'ارتباط عاطفی و بداهه‌پردازی سریع', 'روایت اصیل دستگاه‌های هفت‌گانه'],
    recommendedAge: 'از ۱۰ سال به بالا',
    weeklyPractice: '۳۰ دقیقه روزانه',
  },
  violin: {
    instrumentTitle: 'ویولن کلاسیک و ایرانی',
    courseTitle: 'ویولن کلاسیک و ایرانی',
    category: 'زهی آرشه‌ای',
    matchScore: 94,
    summary: 'ظریف‌ترین ساز آرشه‌ای برای تربیت گوش مطلق، بدون فرت؛ پرورش شنوایی دقیق و حس اجرای ارکسترال.',
    advantages: ['تربیت گوش صوتی فوق‌العاده قوی', 'ساز اول ارکسترهای بزرگ جهانی', 'تکنیک غنی آرشه‌کشی و ویبراتو'],
    recommendedAge: 'از ۶ سال به بالا',
    weeklyPractice: '۴۵ دقیقه روزانه',
  },
  santur: {
    instrumentTitle: 'سنتور',
    courseTitle: 'سنتور',
    category: 'سازهای مضرابی زهی',
    matchScore: 95,
    summary: 'صدای بلورین ۷۲ سیم با مضراب‌های نمددار؛ سرعت انتقال بالا و لذت همنوازی چهارمضراب‌ها.',
    advantages: ['تولید صدای شفاف و لذت‌بخش از جلسات نخست', 'هماهنگی فوق‌العاده سرعت دو دست', 'جذابیت بالا در تکنوازی'],
    recommendedAge: 'از ۸ سال به بالا',
    weeklyPractice: '۳۰ دقیقه روزانه',
  },
  daf: {
    instrumentTitle: 'دف و سازهای کوبه‌ای',
    courseTitle: 'دف و دایره',
    category: 'ریتمیک و عرفانی',
    matchScore: 93,
    summary: 'شورانگیزترین ساز کوبه‌ای ایرانی با حلقه‌های زنگ‌دار؛ رهاسازی انرژی، تقویت ریتم و همنوازی.',
    advantages: ['یادگیری ریتم بدون نیاز به تئوری پیچیده اولیه', 'تخلیه هیجان و هماهنگی عضلانی', 'نقش کلیدی در تمام گروه‌های موسیقی'],
    recommendedAge: 'از ۷ سال به بالا',
    weeklyPractice: '۲۰ تا ۳۰ دقیقه روزانه',
  },
  orff: {
    instrumentTitle: 'موسیقی تخصصی کودک (متد اُرف)',
    courseTitle: 'موسیقی کودک (متد اُرف)',
    category: 'دپارتمان کودک و نوجوان',
    matchScore: 99,
    summary: 'جامع‌ترین متد بین‌المللی آموزش کودکان با بلز، فلوت ریکوردر، بازی و قصه جهت کشف استعداد نهایی.',
    advantages: ['محیطی شاد و بدون استرس', 'کشف دقیق ساز تخصصی آینده توسط استاد', 'تقویت مهارت‌های کلامی و اجتماعی'],
    recommendedAge: '۳.۵ تا ۸ سال',
    weeklyPractice: '۱۵ تا ۲۰ دقیقه بازی‌محور',
  },
  vocal: {
    instrumentTitle: 'آواز اصیل ایرانی و صداسازی',
    courseTitle: 'آواز ایرانی و صداسازی',
    category: 'آواز و صدا',
    matchScore: 94,
    summary: 'پرورش اصولی تنفس دیافراگمی، تحریرهای سنتی و بیان صحیح شعر با متد بدون آسیب به حنجره.',
    advantages: ['استفاده از طبیعی‌ترین ساز وجودی', 'اعتمادبه‌نفس بالا در اجراهای زنده', 'تسلط بر ردیف آوازی و تصنیف‌خوانی'],
    recommendedAge: 'از ۱۲ سال به بالا',
    weeklyPractice: '۳۰ دقیقه صداسازی و تمرین تنفس',
  },
};

interface InstrumentMatcherModalProps {
  onSelectCourse: (courseTitle: string) => void;
}

export const InstrumentMatcher: React.FC<InstrumentMatcherModalProps> = ({ onSelectCourse }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [result, setResult] = useState<MatchResult | null>(null);

  const handleSelectOption = (points: Record<string, number>) => {
    const updatedScores = { ...scores };
    Object.entries(points).forEach(([instKey, pts]) => {
      updatedScores[instKey] = (updatedScores[instKey] || 0) + pts;
    });
    setScores(updatedScores);

    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      let topInstrumentKey = 'piano';
      let highestScore = -1;

      Object.entries(updatedScores).forEach(([instKey, score]) => {
        if (score > highestScore && INSTRUMENT_PROFILES[instKey]) {
          highestScore = score;
          topInstrumentKey = instKey;
        }
      });

      setResult(INSTRUMENT_PROFILES[topInstrumentKey] || INSTRUMENT_PROFILES.piano);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setScores({});
    setResult(null);
  };

  const handleBookConsultation = () => {
    if (!result) return;
    onSelectCourse(result.courseTitle);
  };

  return (
    <div className="mt-14 pt-10 border-t border-[#ECEBE8] dark:border-white/10 select-none">
      <div className="bg-white dark:bg-[#141110] rounded-2xl border border-[#ECEBE8] dark:border-white/10 p-6 sm:p-8 lg:p-10">
        {/* Header Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#ECEBE8] dark:border-white/10">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858] flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div className="text-right">
              <div className="text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] mb-1">
                راهنمای انتخاب ساز · ۳ پرسش کوتاه
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#141414] dark:text-[#f5f0ea]">
                آزمون استعدادیابی و انتخاب ساز
              </h3>
              <p className="text-[13px] sm:text-[14px] text-[#525250] dark:text-[#B8B0A6] mt-0.5">
                بر اساس ارگونومی دست، علاقه شنیداری و سبک زندگی، ساز متناسب خود را بشناسید.
              </p>
            </div>
          </div>

          {(currentStep > 0 || result) && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[12px] font-bold text-[#141414] dark:text-[#f5f0ea] bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#BF1C2C]" />
              <span>شروع مجدد آزمون</span>
            </button>
          )}
        </div>

        {/* Quiz Flow */}
        {!result ? (
          <div>
            <div className="flex items-center justify-between text-[12px] text-[#525250] dark:text-[#B8B0A6] mb-2 font-mono tabular-nums">
              <span>گام ۰{currentStep + 1} از ۰{QUESTIONS.length}</span>
              <span>{Math.round((currentStep / QUESTIONS.length) * 100)}٪ تکمیل شده</span>
            </div>
            <div className="w-full h-1.5 bg-[#FCFCFB] dark:bg-[#0B0909] rounded-full overflow-hidden mb-6 border border-[#ECEBE8] dark:border-white/10">
              <div
                className="h-full bg-[#BF1C2C] rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / QUESTIONS.length) * 100}%` }}
              />
            </div>

            <div className="text-right mb-6">
              <h4 className="text-lg sm:text-xl font-extrabold text-[#141414] dark:text-[#f5f0ea] mb-1">
                {QUESTIONS[currentStep].title}
              </h4>
              <p className="text-[13px] text-[#525250] dark:text-[#B8B0A6]">
                {QUESTIONS[currentStep].subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
              {QUESTIONS[currentStep].options.map((option, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(option.points)}
                  className="p-5 rounded-2xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] transition-colors text-right group flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 flex items-center justify-center mb-4">
                      {option.icon}
                    </div>
                    <span className="block font-extrabold text-[15px] text-[#141414] dark:text-[#f5f0ea] mb-1.5 leading-snug">
                      {option.label}
                    </span>
                    <span className="block text-[12px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed">
                      {option.description}
                    </span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#ECEBE8] dark:border-white/10 flex items-center justify-between text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858]">
                    <span>انتخاب این گزینه</span>
                    <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-right">
            <div className="bg-[#FCFCFB] dark:bg-[#0B0909] rounded-2xl border border-[#ECEBE8] dark:border-white/10 p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#ECEBE8] dark:border-white/10">
                <div>
                  <div className="text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] mb-1.5">
                    نتیجه ارزیابی · دپارتمان {result.category}
                  </div>
                  <h4 className="text-2xl sm:text-3xl font-black text-[#141414] dark:text-[#f5f0ea]">
                    ساز پیشنهادی شما:{' '}
                    <span className="text-[#BF1C2C] dark:text-[#E04858]">{result.instrumentTitle}</span>
                  </h4>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-[13px] text-[#525250] dark:text-[#B8B0A6]">
                  <span>
                    سن پیشنهادی: <strong className="text-[#141414] dark:text-white">{result.recommendedAge}</strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    تمرین روزانه: <strong className="text-[#141414] dark:text-white">{result.weeklyPractice}</strong>
                  </span>
                </div>
              </div>

              <p className="text-[15px] text-[#141414] dark:text-[#f5f0ea] leading-relaxed mb-6">
                {result.summary}
              </p>

              <div className="mb-8">
                <span className="text-[13px] font-bold text-[#141414] dark:text-white block mb-3">
                  ویژگی‌های شاخص این ساز:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {result.advantages.map((adv, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 text-[13px] text-[#141414] dark:text-[#f5f0ea] font-medium"
                    >
                      <span className="text-[#BF1C2C] font-bold ml-1.5">·</span>
                      <span>{adv}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-[#ECEBE8] dark:border-white/10">
                <button
                  type="button"
                  onClick={handleBookConsultation}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white font-bold text-[13.5px] sm:text-[14px] text-center leading-snug transition-colors cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4 shrink-0" />
                  <span>رزرو نوبت تعیین سطح برای «{result.instrumentTitle}»</span>
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>آزمودن ساز دیگر</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
