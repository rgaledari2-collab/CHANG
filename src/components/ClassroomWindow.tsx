import React, { useState, useEffect, useRef } from 'react';
import { normalizePublicAssetUrl } from '../utils/responsiveImages';
import { createPortal } from 'react-dom';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  PhoneOff,
  MessageSquare,
  Music,
  Volume2,
  Clock,
  Send,
  Maximize2,
  Minimize2,
  Copy,
  Check,
} from 'lucide-react';
import { acquireBodyScrollLock } from '../utils/bodyScrollLock';

interface ClassroomWindowProps {
  roomCode: string;
  studentName: string;
  courseTitle: string;
  onClose: () => void;
}

export const ClassroomWindow: React.FC<ClassroomWindowProps> = ({
  roomCode,
  studentName,
  courseTitle,
  onClose,
}) => {
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [highFidelityAudio, setHighFidelityAudio] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [pianoActiveNote, setPianoActiveNote] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [chatMessages, setChatMessages] = useState<
    Array<{ sender: string; text: string; time: string; isTeacher?: boolean }>
  >([
    {
      sender: 'استاد راهنما',
      text: 'سلام به استودیوی آنلاین چنگ خوش آمدید. لطفاً موقع همنوازی زاویه دوربین روی دست‌ها و ساز باشد.',
      time: '۱۰:۰۰',
      isTeacher: true,
    },
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [bpm, setBpm] = useState(80);
  const [isPlayingMetronome, setIsPlayingMetronome] = useState(false);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const modalContainerRef = useRef<HTMLDivElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const noteTimerRef = useRef<number | null>(null);

  const getSharedAudioContext = (): AudioContext | null => {
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = new Ctx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
      return audioCtxRef.current;
    } catch {
      return null;
    }
  };

  // Lock background scroll & handle Escape
  useEffect(() => {
    const releaseScroll = acquireBodyScrollLock();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.fullscreenElement) {
        onClose();
      }
    };
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (noteTimerRef.current !== null) window.clearTimeout(noteTimerRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      releaseScroll();
    };
  }, [onClose]);

  // Metronome using single shared AudioContext
  useEffect(() => {
    if (!isPlayingMetronome) return;
    const ctx = getSharedAudioContext();
    if (!ctx) return;

    const playTick = () => {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 1000;
        gain.gain.setValueAtTime(0.28, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.085);
      } catch {
        // Ignore audio scheduling error
      }
    };

    playTick();
    const interval = window.setInterval(playTick, (60 / bpm) * 1000);
    return () => window.clearInterval(interval);
  }, [isPlayingMetronome, bpm]);

  // Webcam stream activation with safe cancellation
  useEffect(() => {
    let isCancelled = false;

    const stopExisting = () => {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((t) => t.stop());
        mediaStreamRef.current = null;
      }
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = null;
      }
    };

    if (isVideoOn) {
      navigator.mediaDevices
        ?.getUserMedia({ video: true, audio: true })
        .then((stream) => {
          if (isCancelled) {
            stream.getTracks().forEach((t) => t.stop());
            return;
          }
          mediaStreamRef.current = stream;
          if (localVideoRef.current) {
            localVideoRef.current.srcObject = stream;
          }
        })
        .catch(() => {
          if (!isCancelled) setIsVideoOn(false);
        });
    } else {
      stopExisting();
    }

    return () => {
      isCancelled = true;
      stopExisting();
    };
  }, [isVideoOn]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      modalContainerRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    const now = new Intl.DateTimeFormat('fa-IR', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());
    setChatMessages((prev) => [
      ...prev,
      { sender: studentName || 'هنرجو', text: inputMsg.trim(), time: now },
    ]);
    setInputMsg('');
  };

  const copyRoomLink = () => {
    const link = `https://chang-music.ir/live-room/${roomCode}`;
    navigator.clipboard?.writeText(link).catch(() => {});
    setCopiedLink(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedLink(false), 2000);
  };

  const pianoKeys = [
    { note: 'C4', label: 'دو', isBlack: false },
    { note: 'C#4', label: 'دو#', isBlack: true },
    { note: 'D4', label: 'ر', isBlack: false },
    { note: 'D#4', label: 'ر#', isBlack: true },
    { note: 'E4', label: 'می', isBlack: false },
    { note: 'F4', label: 'فا', isBlack: false },
    { note: 'F#4', label: 'فا#', isBlack: true },
    { note: 'G4', label: 'سل', isBlack: false },
    { note: 'G#4', label: 'سل#', isBlack: true },
    { note: 'A4', label: 'لا', isBlack: false },
    { note: 'A#4', label: 'لا#', isBlack: true },
    { note: 'B4', label: 'سی', isBlack: false },
    { note: 'C5', label: 'دو', isBlack: false },
  ];

  const playSynthNote = (note: string) => {
    setPianoActiveNote(note);
    const ctx = getSharedAudioContext();
    if (ctx) {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const freqs: Record<string, number> = {
          C4: 261.63,
          'C#4': 277.18,
          D4: 293.66,
          'D#4': 311.13,
          E4: 329.63,
          F4: 349.23,
          'F#4': 369.99,
          G4: 392.0,
          'G#4': 415.3,
          A4: 440.0,
          'A#4': 466.16,
          B4: 493.88,
          C5: 523.25,
        };
        osc.type = 'triangle';
        osc.frequency.value = freqs[note] || 440;
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 1.15);
      } catch {
        // Ignore playback error
      }
    }
    if (noteTimerRef.current !== null) window.clearTimeout(noteTimerRef.current);
    noteTimerRef.current = window.setTimeout(() => setPianoActiveNote(null), 280);
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={modalContainerRef}
      dir="rtl"
      className="fixed inset-0 z-[100] bg-[#0A0C10] text-white flex flex-col overflow-hidden animate-fade-in font-sans h-[100dvh]"
      role="dialog"
      aria-modal="true"
      aria-label={`پنجره اتاق زنده: ${courseTitle}`}
    >
      {/* Dedicated App Bar */}
      <div className="bg-[#12141A] border-b border-white/10 px-4 sm:px-6 py-3 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#BF1C2C] text-white flex items-center justify-center font-bold text-[14px] shrink-0">
            چنگ
          </div>
          <div className="min-w-0">
            <h2 className="text-[14px] sm:text-[16px] font-bold text-white truncate">
              اتاق زنده: {courseTitle}
            </h2>
            <p className="text-[11.5px] text-gray-400 truncate">
              هنرجو: {studentName} · شناسه: <span className="font-mono text-gray-300">{roomCode}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={copyRoomLink}
            className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[12px] text-gray-300 flex items-center gap-1.5 transition-colors cursor-pointer"
            title="کپی لینک ورود به این اتاق"
          >
            {copiedLink ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">{copiedLink ? 'کپی شد' : 'کپی لینک'}</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-300 transition-colors cursor-pointer"
            title={isFullscreen ? 'خروج از تمام‌صفحه' : 'تمام‌صفحه'}
            aria-label={isFullscreen ? 'خروج از تمام‌صفحه' : 'تمام‌صفحه'}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white font-bold text-[12px] flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <PhoneOff className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">خروج از کلاس</span>
          </button>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        <div className="lg:col-span-8 p-3 sm:p-5 flex flex-col justify-between overflow-y-auto overscroll-contain border-b lg:border-b-0 lg:border-l border-white/10">
          {/* Feeds */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 min-h-[240px]">
            <div className="relative rounded-2xl overflow-hidden bg-black/60 border border-white/10 flex flex-col justify-between p-3 aspect-video sm:aspect-auto">
              <img
                src={normalizePublicAssetUrl('images/teacher-arghavan.webp')}
                srcSet={`${normalizePublicAssetUrl('images/teacher-arghavan_400.webp')} 400w, ${normalizePublicAssetUrl('images/teacher-arghavan.webp')} 600w`}
                sizes="(max-width: 640px) 100vw, 480px"
                width={600}
                height={800}
                alt="استاد راهنما"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

              <div className="relative z-10 flex justify-between items-center text-[12px]">
                <span className="bg-black/65 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                  تصویر استاد راهنما
                </span>
                <span className="bg-black/65 backdrop-blur-md p-1.5 rounded-lg">
                  <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                </span>
              </div>

              <div className="relative z-10 flex items-center justify-between text-[11px] text-gray-200">
                <span>زاویه دید دست‌ها و ساز</span>
                <span className="font-mono text-[#E5C787]">48kHz</span>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-[#12141A] border border-white/10 flex flex-col justify-between p-3 aspect-video sm:aspect-auto">
              {isVideoOn ? (
                <video
                  ref={localVideoRef}
                  autoPlay
                  playsInline
                  muted
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 p-4 text-center">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-2">
                    <VideoOff className="w-6 h-6 text-gray-500" />
                  </div>
                  <p className="text-[13px] font-medium text-gray-300">تصویر شما خاموش است</p>
                  <p className="text-[11px] text-gray-500 mt-1">
                    جهت بررسی پوزیسیون ساز دوربین را روشن کنید
                  </p>
                </div>
              )}

              <div className="relative z-10 flex justify-between items-center text-[12px]">
                <span className="bg-black/65 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                  تصویر شما ({studentName})
                </span>
                <span className="bg-black/65 backdrop-blur-md p-1.5 rounded-lg">
                  {isMicOn ? (
                    <Mic className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <MicOff className="w-3.5 h-3.5 text-red-400" />
                  )}
                </span>
              </div>

              <div className="relative z-10 text-[11px] text-gray-300 font-mono">
                WebRTC
              </div>
            </div>
          </div>

          {/* Virtual Piano */}
          <div className="mt-3 pt-3 border-t border-white/10 select-none">
            <div className="flex items-center justify-between mb-1.5 text-[12px]">
              <span className="font-bold text-gray-300 flex items-center gap-1.5">
                <Music className="w-3.5 h-3.5 text-[#BF1C2C]" />
                <span>کلاویه‌های پیانوی مجازی برای سلفژ و کوک:</span>
              </span>
            </div>

            <div className="flex justify-center items-start overflow-x-auto py-1">
              <div className="relative flex bg-[#111317] p-1.5 rounded-xl border border-white/10 shadow-lg">
                {pianoKeys.map((key) => {
                  const isActive = pianoActiveNote === key.note;
                  if (key.isBlack) {
                    return (
                      <button
                        key={key.note}
                        type="button"
                        onClick={() => playSynthNote(key.note)}
                        className={`w-6 sm:w-7 h-16 sm:h-20 -mx-3 sm:-mx-3.5 z-20 rounded-b-md bg-[#242730] border border-black shadow-md transition-all active:scale-95 cursor-pointer ${
                          isActive ? 'bg-[#BF1C2C] ring-2 ring-[#BF1C2C]' : 'hover:bg-[#343845]'
                        }`}
                        title={`نت ${key.label}`}
                      >
                        <span className="text-[8px] text-gray-300 block mt-10 sm:mt-12 font-mono">
                          {key.label}
                        </span>
                      </button>
                    );
                  }
                  return (
                    <button
                      key={key.note}
                      type="button"
                      onClick={() => playSynthNote(key.note)}
                      className={`w-8 sm:w-10 h-24 sm:h-28 rounded-b-lg bg-[#FCFCFB] border border-gray-300 transition-all active:scale-95 flex flex-col justify-end pb-1.5 items-center text-[#141414] cursor-pointer ${
                        isActive ? 'bg-[#F3C7CA] ring-2 ring-[#BF1C2C]' : 'hover:bg-white'
                      }`}
                      title={`نت ${key.label}`}
                    >
                      <span className="text-[10px] font-bold font-mono">{key.label}</span>
                      <span className="text-[8px] text-gray-500 font-mono">{key.note}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Hardware & Metronome Controls */}
          <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsMicOn(!isMicOn)}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                  isMicOn ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-[#BF1C2C] text-white'
                }`}
                title={isMicOn ? 'قطع میکروفون' : 'وصل میکروفون'}
                aria-label={isMicOn ? 'قطع میکروفون' : 'وصل میکروفون'}
              >
                {isMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setIsVideoOn(!isVideoOn)}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                  isVideoOn ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-[#BF1C2C] text-white'
                }`}
                title={isVideoOn ? 'خاموش کردن دوربین' : 'روشن کردن دوربین'}
                aria-label={isVideoOn ? 'خاموش کردن دوربین' : 'روشن کردن دوربین'}
              >
                {isVideoOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setHighFidelityAudio(!highFidelityAudio)}
                className={`px-3 py-2 rounded-xl text-[12px] font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  highFidelityAudio
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-white/5 text-gray-400 border border-white/10'
                }`}
              >
                <Music className="w-3.5 h-3.5" />
                <span>صدای ساز: {highFidelityAudio ? 'روشن' : 'خاموش'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlayingMetronome(!isPlayingMetronome)}
                className={`px-3.5 py-2 rounded-xl text-[12px] font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  isPlayingMetronome
                    ? 'bg-amber-600 text-white'
                    : 'bg-white/10 hover:bg-white/20 text-gray-300'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>مترونوم ({bpm})</span>
              </button>

              <div className="flex items-center gap-1 bg-white/5 px-2.5 py-1.5 rounded-xl border border-white/10 text-[12px]">
                <button
                  type="button"
                  onClick={() => setBpm((b) => Math.max(40, b - 5))}
                  aria-label="کاهش سرعت مترونوم"
                  className="text-gray-300 hover:text-white px-1 font-mono cursor-pointer"
                >
                  -
                </button>
                <span className="font-mono text-[#E5C787] font-bold tabular-nums">{bpm}</span>
                <button
                  type="button"
                  onClick={() => setBpm((b) => Math.min(220, b + 5))}
                  aria-label="افزایش سرعت مترونوم"
                  className="text-gray-300 hover:text-white px-1 font-mono cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Column */}
        <div className="lg:col-span-4 bg-[#12141A] p-4 flex flex-col min-h-0 justify-between text-right">
          <div className="flex items-center justify-between pb-3 border-b border-white/10 shrink-0">
            <span className="text-[14px] font-bold flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-[#BF1C2C]" />
              <span>گفت‌وگوی متنی کلاس</span>
            </span>
          </div>

          <div className="flex-1 min-h-0 space-y-3 py-3 overflow-y-auto overscroll-contain">
            {chatMessages.map((msg, i) => (
              <div
                key={i}
                className={`p-3 rounded-xl text-[12.5px] leading-relaxed ${
                  msg.isTeacher
                    ? 'bg-[#BF1C2C]/20 border border-[#BF1C2C]/30 text-white mr-auto max-w-[92%]'
                    : 'bg-white/5 border border-white/10 text-gray-200 ml-auto max-w-[92%]'
                }`}
              >
                <div className="flex justify-between items-center text-[10.5px] text-gray-400 mb-1">
                  <span className="font-bold text-[#E5C787]">{msg.sender}</span>
                  <span className="font-mono tabular-nums">{msg.time}</span>
                </div>
                <p>{msg.text}</p>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSendMessage}
            className="pt-3 border-t border-white/10 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              placeholder="ارسال پیام به استاد..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-[13px] text-white focus:outline-none focus:border-[#BF1C2C]"
            />
            <button
              type="submit"
              className="w-9 h-9 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              aria-label="ارسال پیام"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>,
    document.body
  );
};
