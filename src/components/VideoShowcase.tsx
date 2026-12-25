import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Link2,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { COMMERCIAL_VIDEOS, CommercialVideo } from '../data/showroomData';

interface VideoShowcaseProps {
  onInquireVehicle: (vehicleName: string, campaignNote: string) => void;
}

interface ReelCardProps {
  reel: CommercialVideo;
  featured?: boolean;
  onInquire: (vehicleName: string, campaignNote: string) => void;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function CommercialReelCard({ reel, featured = false, onInquire }: ReelCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const objectUrlRef = useRef<string | null>(null);

  const [videoSrc, setVideoSrc] = useState<string>(reel.defaultSrc);
  const [sourceLabel, setSourceLabel] = useState<string>('Default Commercial Stream');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [hasError, setHasError] = useState<boolean>(false);

  const [attachOpen, setAttachOpen] = useState<boolean>(false);
  const [urlDraft, setUrlDraft] = useState<string>('');
  const [attachMessage, setAttachMessage] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    setHasError(false);
    el.muted = isMuted;
    el.load();
    const attempt = el.play();
    if (attempt !== undefined) {
      attempt
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, [videoSrc]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play()
        .then(() => {
          setIsPlaying(true);
          setHasError(false);
        })
        .catch(() => setHasError(true));
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleSeek = (nextPercent: number) => {
    const el = videoRef.current;
    if (!el || !Number.isFinite(el.duration) || el.duration <= 0) return;
    el.currentTime = (nextPercent / 100) * el.duration;
    setProgress(nextPercent);
  };

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  const handleApplyUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = urlDraft.trim();
    if (!trimmed) {
      setAttachMessage('Enter a valid direct MP4 or WebM video URL.');
      return;
    }
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        setAttachMessage('Only http:// or https:// video URLs are supported.');
        return;
      }
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
      setVideoSrc(trimmed);
      setSourceLabel(`Custom URL · ${parsed.hostname}`);
      setAttachMessage('Stream updated.');
      setHasError(false);
      setUrlDraft('');
    } catch {
      setAttachMessage('Please enter a complete URL starting with https://');
    }
  };

  const handleLocalFile = (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      setAttachMessage('Select an MP4, WebM, or MOV video file.');
      return;
    }
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }
    const localUrl = URL.createObjectURL(file);
    objectUrlRef.current = localUrl;
    setVideoSrc(localUrl);
    setSourceLabel(`Local File · ${file.name}`);
    setAttachMessage(`Loaded ${file.name}`);
    setHasError(false);
  };

  const handleResetDefault = () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    setVideoSrc(reel.defaultSrc);
    setSourceLabel('Default Commercial Stream');
    setAttachMessage('Restored default commercial reel.');
    setHasError(false);
  };

  const isCustom = videoSrc !== reel.defaultSrc;

  return (
    <article
      className={`reveal glass-panel rounded-2xl overflow-hidden border border-white/[0.1] ${
        featured
          ? 'lg:col-span-2 grid grid-cols-1 lg:grid-cols-12'
          : 'flex flex-col'
      }`}
    >
      {/* HTML5 Video Stage */}
      <div
        className={`relative aspect-video bg-[#06080C] overflow-hidden group ${
          featured ? 'lg:col-span-7 lg:aspect-auto lg:min-h-[380px]' : ''
        }`}
      >
        <video
          ref={videoRef}
          src={videoSrc}
          poster={reel.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onLoadedMetadata={(e) => {
            setDuration(e.currentTarget.duration || 0);
            setHasError(false);
          }}
          onTimeUpdate={(e) => {
            const vid = e.currentTarget;
            setCurrentTime(vid.currentTime);
            if (vid.duration > 0) {
              setProgress((vid.currentTime / vid.duration) * 100);
            }
          }}
          onError={() => setHasError(true)}
          className="w-full h-full object-cover"
        />

        {/* Poster fallback overlay when remote stream is unavailable */}
        {hasError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#090B10]/80 backdrop-blur-sm">
            <img
              src={reel.poster}
              alt={reel.title}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-35 -z-10"
            />
            <p className="text-sm font-medium text-white mb-1">
              Preview stream unavailable right now
            </p>
            <p className="text-xs text-[#B8C0CC] max-w-xs mb-4">
              Attach a direct MP4 link or drop a local video file below to preview your commercial cut.
            </p>
            <button
              type="button"
              onClick={() => setAttachOpen(true)}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#D4AF37] text-[#090B10] hover:bg-[#E5C65C] transition-colors cursor-pointer"
            >
              Attach Video URL / Local MP4
            </button>
          </div>
        )}

        {/* Top scrim & quiet reel metadata */}
        <div
          className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#090B10]/80 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 text-xs">
          <span className="text-white/90 font-medium tracking-wide drop-shadow">
            {reel.reelLabel}
          </span>
          <span className="font-mono-tabular text-[#E5C65C] drop-shadow">
            {duration > 0 ? formatTime(duration) : reel.durationLabel}
          </span>
        </div>

        {/* Click-to-toggle center area */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? `Pause ${reel.title}` : `Play ${reel.title}`}
          className="absolute inset-0 w-full h-full flex items-center justify-center cursor-pointer focus-visible:outline-none"
        >
          {!isPlaying && !hasError && (
            <span className="w-14 h-14 rounded-full bg-[#090B10]/70 backdrop-blur-md border border-[#D4AF37]/60 flex items-center justify-center text-[#E5C65C] shadow-xl transition-transform duration-200 group-hover:scale-105">
              <Play className="w-6 h-6 ml-0.5" />
            </span>
          )}
        </button>

        {/* Bottom custom glass control bar */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090B10]/95 via-[#090B10]/65 to-transparent pt-8 pb-3 px-4 flex flex-col gap-2">
          <input
            type="range"
            min={0}
            max={100}
            step={0.1}
            value={progress}
            aria-label={`Seek ${reel.title}`}
            onChange={(e) => handleSeek(Number(e.target.value))}
            className="luxury-slider h-[3px]"
            style={{
              background: `linear-gradient(to right, #D4AF37 ${progress}%, rgba(255,255,255,0.22) ${progress}%)`,
            }}
          />

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5 ml-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="w-3.5 h-3.5" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                )}
              </button>

              <span className="text-[11px] font-mono-tabular text-[#C9D1DC] ml-1">
                {formatTime(currentTime)}
                {duration > 0 ? ` / ${formatTime(duration)}` : ''}
              </span>
            </div>

            <button
              type="button"
              onClick={handleFullscreen}
              aria-label="Enter fullscreen"
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Campaign Copy + Attach Source Toggle */}
      <div
        className={`p-6 flex flex-col flex-1 justify-between gap-5 ${
          featured ? 'lg:col-span-5 lg:p-7' : ''
        }`}
      >
        <div>
          <p className="text-xs text-[#9099A8] mb-2">
            {reel.campaignTag}
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug mb-2">
            {reel.title}
          </h3>
          <p className="text-sm text-[#B8C0CC] leading-relaxed">
            {reel.directorNote}
          </p>
        </div>

        <div className="space-y-4">
          {/* Action row */}
          <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setAttachOpen((prev) => !prev);
                setAttachMessage(null);
              }}
              aria-expanded={attachOpen}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                attachOpen
                  ? 'bg-[#D4AF37]/15 border-[#D4AF37]/50 text-[#E5C65C]'
                  : 'bg-white/[0.04] hover:bg-white/[0.09] border-white/[0.12] text-[#D6DBE3]'
              }`}
            >
              <Link2 className="w-3.5 h-3.5" />
              <span>Attach Video URL / Local MP4</span>
            </button>

            <button
              type="button"
              onClick={() => onInquire(reel.vehicleInterest, `Featured in ${reel.title}`)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#E5C65C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Inquire About Featured Build</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Collapsible Attach Video Panel */}
          {attachOpen && (
            <div className="p-4 rounded-xl bg-[#090B10]/85 border border-white/[0.1] space-y-3 animate-fade-in">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-[#C9D1DC] truncate">{sourceLabel}</span>
                {isCustom && (
                  <button
                    type="button"
                    onClick={handleResetDefault}
                    className="inline-flex items-center gap-1 text-[#D4AF37] hover:text-[#E5C65C] cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset Default</span>
                  </button>
                )}
              </div>

              <form onSubmit={handleApplyUrl} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="url"
                  value={urlDraft}
                  onChange={(e) => setUrlDraft(e.target.value)}
                  placeholder="https://example.com/commercial.mp4"
                  className="flex-1 min-w-0 px-3 py-2 rounded-lg text-xs bg-white/[0.05] border border-white/[0.12] text-white placeholder:text-[#6E7787] focus:outline-none focus:border-[#D4AF37]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#D4AF37] text-[#090B10] hover:bg-[#E5C65C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Load URL
                </button>
              </form>

              <div className="flex items-center justify-between gap-3 pt-1">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime,video/*"
                  className="hidden"
                  onChange={(e) => handleLocalFile(e.target.files?.[0] ?? null)}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-[#D6DBE3] bg-white/[0.06] hover:bg-white/[0.12] border border-dashed border-white/25 transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Choose Local MP4</span>
                </button>

                {attachMessage && (
                  <span className="text-xs text-[#E5C65C] truncate">
                    {attachMessage}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function VideoShowcase({ onInquireVehicle }: VideoShowcaseProps) {
  return (
    <section
      id="spotlights"
      className="relative py-20 sm:py-28 bg-[#090B10]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#D4AF37] tracking-[0.06em] mb-3">
              Dual-Mode Commercial Cinema
            </p>
            <h2
              className="font-display font-semibold text-white tracking-[-0.02em] leading-[1.1]"
              style={{
                fontSize: 'clamp(1.9rem, 3.2vw, 2.9rem)',
                textWrap: 'balance',
              }}
            >
              Brand reels &amp; commercial spotlights
            </h2>
          </div>
          <p className="text-sm text-[#A9B2C0] max-w-sm leading-relaxed">
            Autoplaying broadcast cuts with custom playback controls. Swap in your own commercial URL or local MP4 file on any card at any time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
          {COMMERCIAL_VIDEOS.map((reel, idx) => (
            <CommercialReelCard
              key={reel.id}
              reel={reel}
              featured={idx === COMMERCIAL_VIDEOS.length - 1 && COMMERCIAL_VIDEOS.length % 2 === 1}
              onInquire={onInquireVehicle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
