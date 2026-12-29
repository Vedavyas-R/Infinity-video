import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Player, type CallbackListener, type PlayerRef } from "@remotion/player";
import { staticFile } from "remotion";
import type { StudioComposition, StudioProjectConfig } from "./types";

interface StudioAppProps {
  project: StudioProjectConfig | null;
}

const SPEED_OPTIONS = [0.5, 0.75, 1, 1.25, 1.5, 2] as const;
const ZOOM_OPTIONS = [
  { id: "fit", label: "Fit" },
  { id: "50", label: "50%" },
  { id: "75", label: "75%" },
  { id: "100", label: "100%" },
] as const;

type ZoomMode = (typeof ZOOM_OPTIONS)[number]["id"];

function formatTimecode(frame: number, fps: number): string {
  const safeFrame = Math.max(0, Math.round(frame));
  const totalSeconds = Math.floor(safeFrame / fps);
  const remFrames = safeFrame % fps;
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  const mm = String(mins).padStart(2, "0");
  const ss = String(secs).padStart(2, "0");
  const ff = String(remFrames).padStart(2, "0");
  return hrs > 0 ? `${String(hrs).padStart(2, "0")}:${mm}:${ss}:${ff}` : `${mm}:${ss}:${ff}`;
}

function formatClock(frame: number, fps: number): string {
  const totalSeconds = Math.max(0, Math.floor(frame / fps));
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export const StudioApp: React.FC<StudioAppProps> = ({ project }) => {
  const compositions = useMemo(() => project?.compositions ?? [], [project]);
  const [selectedId, setSelectedId] = useState<string>(() => compositions[0]?.id ?? "");
  const [folderOpen, setFolderOpen] = useState(true);
  const [showInspector, setShowInspector] = useState(true);
  const [showGuides, setShowGuides] = useState(false);
  const [zoomMode, setZoomMode] = useState<ZoomMode>("fit");
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [loop, setLoop] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(1);
  const [muted, setMuted] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [currentFrame, setCurrentFrame] = useState<number>(0);
  const [inFrame, setInFrame] = useState<number | null>(null);
  const [outFrame, setOutFrame] = useState<number | null>(null);
  const [timelineZoom, setTimelineZoom] = useState<number>(1);
  const [hoverInfo, setHoverInfo] = useState<{ frame: number; label?: string } | null>(null);
  const [isScrubbing, setIsScrubbing] = useState<boolean>(false);

  const playerRef = useRef<PlayerRef>(null);
  const laneTrackRef = useRef<HTMLDivElement>(null);

  const activeComp: StudioComposition | null = useMemo(() => {
    if (compositions.length === 0) return null;
    return compositions.find((c) => c.id === selectedId) ?? compositions[0];
  }, [compositions, selectedId]);

  useEffect(() => {
    if (!project || project.preloadAssets.length === 0) return;
    const imgs = project.preloadAssets.map((path) => {
      const img = new Image();
      img.decoding = "async";
      img.src = staticFile(path);
      if (typeof img.decode === "function") {
        img.decode().catch(() => undefined);
      }
      return img;
    });
    return () => {
      imgs.length = 0;
    };
  }, [project]);

  const handleSelectComposition = useCallback((id: string) => {
    setSelectedId(id);
    setCurrentFrame(0);
    setIsPlaying(false);
    setIsFullscreen(false);
    setInFrame(null);
    setOutFrame(null);
  }, []);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const onFrame: CallbackListener<"frameupdate"> = (e) => {
      setCurrentFrame(e.detail.frame);
    };
    const onPlay: CallbackListener<"play"> = () => setIsPlaying(true);
    const onPause: CallbackListener<"pause"> = () => setIsPlaying(false);
    const onEnded: CallbackListener<"ended"> = () => setIsPlaying(false);
    const onMute: CallbackListener<"mutechange"> = (e) => setMuted(e.detail.isMuted);
    const onVol: CallbackListener<"volumechange"> = (e) => setVolume(e.detail.volume);
    const onFullscreen: CallbackListener<"fullscreenchange"> = (e) =>
      setIsFullscreen(e.detail.isFullscreen);

    player.addEventListener("frameupdate", onFrame);
    player.addEventListener("play", onPlay);
    player.addEventListener("pause", onPause);
    player.addEventListener("ended", onEnded);
    player.addEventListener("mutechange", onMute);
    player.addEventListener("volumechange", onVol);
    player.addEventListener("fullscreenchange", onFullscreen);

    return () => {
      player.removeEventListener("frameupdate", onFrame);
      player.removeEventListener("play", onPlay);
      player.removeEventListener("pause", onPause);
      player.removeEventListener("ended", onEnded);
      player.removeEventListener("mutechange", onMute);
      player.removeEventListener("volumechange", onVol);
      player.removeEventListener("fullscreenchange", onFullscreen);
    };
  }, [activeComp?.id]);

  const seekToFrame = useCallback(
    (frame: number, autoPlay?: boolean) => {
      const player = playerRef.current;
      if (!player || !activeComp) return;
      const clamped = Math.max(0, Math.min(activeComp.durationInFrames - 1, Math.round(frame)));
      player.seekTo(clamped);
      setCurrentFrame(clamped);
      if (autoPlay) {
        player.play();
      }
    },
    [activeComp],
  );

  const togglePlay = useCallback(() => {
    const player = playerRef.current;
    if (!player) return;
    player.toggle();
  }, []);

  const stepFrames = useCallback(
    (delta: number) => {
      const player = playerRef.current;
      if (!player || !activeComp) return;
      if (player.isPlaying()) {
        player.pause();
      }
      seekToFrame(currentFrame + delta);
    },
    [activeComp, currentFrame, seekToFrame],
  );

  const activeBeatIndex = useMemo(() => {
    if (!activeComp || activeComp.beats.length === 0) return -1;
    let idx = 0;
    for (let i = 0; i < activeComp.beats.length; i++) {
      if (activeComp.beats[i].frame <= currentFrame) {
        idx = i;
      } else {
        break;
      }
    }
    return idx;
  }, [activeComp, currentFrame]);

  const jumpRelativeBeat = useCallback(
    (dir: -1 | 1) => {
      if (!activeComp || activeComp.beats.length === 0) return;
      const currentIdx = Math.max(0, activeBeatIndex);
      const nextIdx = Math.max(0, Math.min(activeComp.beats.length - 1, currentIdx + dir));
      seekToFrame(activeComp.beats[nextIdx].frame);
    },
    [activeBeatIndex, activeComp, seekToFrame],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "SELECT" || target.tagName === "TEXTAREA")) {
        return;
      }
      if (!activeComp) return;

      if (e.code === "Space" || e.key === "k" || e.key === "K") {
        e.preventDefault();
        togglePlay();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepFrames(e.shiftKey ? -15 : -1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepFrames(e.shiftKey ? 15 : 1);
      } else if (e.key === "j" || e.key === "J") {
        e.preventDefault();
        stepFrames(-activeComp.fps);
      } else if (e.key === "l" || e.key === "L") {
        e.preventDefault();
        stepFrames(activeComp.fps);
      } else if (e.key === "Home") {
        e.preventDefault();
        seekToFrame(0);
      } else if (e.key === "End") {
        e.preventDefault();
        seekToFrame(activeComp.durationInFrames - 1);
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        playerRef.current?.requestFullscreen();
      } else if (e.key === "i" || e.key === "I") {
        setInFrame(currentFrame);
      } else if (e.key === "o" || e.key === "O") {
        setOutFrame(currentFrame > (inFrame ?? 0) ? currentFrame : null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeComp, currentFrame, inFrame, seekToFrame, stepFrames, togglePlay]);

  const clientXToFrame = useCallback(
    (clientX: number) => {
      const el = laneTrackRef.current;
      if (!el || !activeComp) return 0;
      const rect = el.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
      return Math.round(ratio * (activeComp.durationInFrames - 1));
    },
    [activeComp],
  );

  useEffect(() => {
    if (!isScrubbing) return;
    const onMove = (e: PointerEvent) => {
      const f = clientXToFrame(e.clientX);
      seekToFrame(f);
      setHoverInfo({ frame: f });
    };
    const onUp = () => {
      setIsScrubbing(false);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [clientXToFrame, isScrubbing, seekToFrame]);

  const rulerTicks = useMemo(() => {
    if (!activeComp) return [];
    const total = activeComp.durationInFrames;
    const fps = activeComp.fps;
    const totalSec = total / fps;
    const targetTicks = Math.max(8, Math.round(10 * timelineZoom));
    const rawStep = totalSec / targetTicks;
    const niceSteps = [1, 2, 5, 10, 15, 20, 30, 45, 60];
    const stepSec = niceSteps.find((s) => s >= rawStep) ?? 60;
    const ticks: { frame: number; label: string }[] = [];
    for (let s = 0; s <= totalSec; s += stepSec) {
      const frame = Math.min(total - 1, Math.round(s * fps));
      ticks.push({ frame, label: formatClock(frame, fps) });
    }
    return ticks;
  }, [activeComp, timelineZoom]);

  const playheadPct = activeComp
    ? (currentFrame / Math.max(1, activeComp.durationInFrames - 1)) * 100
    : 0;

  const activeBeat =
    activeComp && activeBeatIndex >= 0 ? activeComp.beats[activeBeatIndex] : null;

  const activeChapterClip = useMemo(() => {
    if (!activeComp) return null;
    const primaryTrack = activeComp.tracks[0];
    if (!primaryTrack) return null;
    return (
      primaryTrack.clips.find(
        (c) => currentFrame >= c.startFrame && currentFrame < c.startFrame + c.durationInFrames,
      ) ?? null
    );
  }, [activeComp, currentFrame]);

  const canvasMaxWidth =
    zoomMode === "fit"
      ? "100%"
      : zoomMode === "50"
        ? "52%"
        : zoomMode === "75"
          ? "76%"
          : "1180px";

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        background: "#090c11",
        color: "#e2e8f0",
        fontFamily: "Inter, system-ui, -apple-system, sans-serif",
        userSelect: isScrubbing ? "none" : "auto",
      }}
    >
      {/* Top Studio Header Bar */}
      <header
        style={{
          height: 48,
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          padding: "0 14px",
          background: "#0d1118",
          borderBottom: "1px solid rgba(148, 163, 184, 0.14)",
        }}
      >
        {/* Left: Brand + Static Viewer Notice */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "4px 10px",
              borderRadius: 6,
              background: "linear-gradient(135deg, rgba(16,185,129,0.18), rgba(56,189,248,0.14))",
              border: "1px solid rgba(52, 211, 153, 0.35)",
              flexShrink: 0,
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path d="M4 5L20 12L4 19V5Z" fill="#34d399" />
            </svg>
            <span
              style={{
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: "#f8fafc",
              }}
            >
              INFINITY STUDIO
            </span>
          </div>

          {activeComp && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12,
                color: "#94a3b8",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              <span>{activeComp.folder}</span>
              <span style={{ color: "#475569" }}>/</span>
              <span style={{ color: "#f8fafc", fontWeight: 700 }}>{activeComp.title}</span>
            </div>
          )}

          {/* Static Read-Only Note requested by user */}
          <div
            title="Static remote preview hosted on GitHub Pages. Adding files, saving edits, or rendering MP4s happens via Antigravity & Google Drive."
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "3px 9px",
              borderRadius: 999,
              background: "rgba(245, 158, 11, 0.12)",
              border: "1px solid rgba(245, 158, 11, 0.35)",
              color: "#fbbf24",
              fontSize: 11,
              fontWeight: 700,
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#fbbf24",
              }}
            />
            Static Remote Viewer · Read-Only (Cannot Add / Edit / Export)
          </div>
        </div>

        {/* Right: Studio Controls */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          {activeComp && (
            <div
              style={{
                fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                fontSize: 12,
                fontWeight: 700,
                padding: "4px 10px",
                borderRadius: 6,
                background: "#070a0f",
                border: "1px solid rgba(148, 163, 184, 0.18)",
                color: "#38bdf8",
                letterSpacing: "0.03em",
              }}
            >
              {formatTimecode(currentFrame, activeComp.fps)}
              <span style={{ color: "#64748b", marginLeft: 8 }}>
                F {String(currentFrame).padStart(5, "0")} / {activeComp.durationInFrames}
              </span>
            </div>
          )}

          {/* Zoom */}
          <select
            aria-label="Canvas zoom"
            value={zoomMode}
            onChange={(e) => setZoomMode(e.target.value as ZoomMode)}
            style={toolbarSelectStyle}
          >
            {ZOOM_OPTIONS.map((z) => (
              <option key={z.id} value={z.id}>
                Zoom: {z.label}
              </option>
            ))}
          </select>

          {/* Speed */}
          <select
            aria-label="Playback speed"
            value={playbackRate}
            onChange={(e) => setPlaybackRate(Number(e.target.value))}
            style={toolbarSelectStyle}
          >
            {SPEED_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}× Speed
              </option>
            ))}
          </select>

          {/* Safe Area Guides */}
          <button
            type="button"
            onClick={() => setShowGuides((v) => !v)}
            style={toolbarButtonStyle(showGuides, "#38bdf8")}
          >
            Guides
          </button>

          {/* Loop */}
          <button
            type="button"
            onClick={() => setLoop((v) => !v)}
            style={toolbarButtonStyle(loop, "#34d399")}
          >
            Loop
          </button>

          {/* Mute + Volume */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "3px 8px",
              borderRadius: 6,
              background: "#131922",
              border: "1px solid rgba(148, 163, 184, 0.18)",
            }}
          >
            <button
              type="button"
              onClick={() => {
                const p = playerRef.current;
                if (!p) return;
                if (p.isMuted()) {
                  p.unmute();
                } else {
                  p.mute();
                }
              }}
              style={{
                background: "transparent",
                border: "none",
                color: muted ? "#f87171" : "#e2e8f0",
                fontSize: 11,
                fontWeight: 700,
                cursor: "pointer",
                padding: 0,
              }}
            >
              {muted ? "MUTED" : `VOL ${Math.round(volume * 100)}%`}
            </button>
            <input
              aria-label="Master preview volume"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={muted ? 0 : volume}
              onChange={(e) => {
                const val = Number(e.target.value);
                const p = playerRef.current;
                if (!p) return;
                if (val > 0 && p.isMuted()) p.unmute();
                p.setVolume(val);
                setVolume(val);
              }}
              style={{ width: 64, accentColor: "#34d399", cursor: "pointer" }}
            />
          </div>

          <button
            type="button"
            onClick={() => playerRef.current?.requestFullscreen()}
            style={toolbarButtonStyle(false, "#e2e8f0")}
          >
            Fullscreen
          </button>

          <button
            type="button"
            onClick={() => setShowInspector((v) => !v)}
            style={toolbarButtonStyle(showInspector, "#34d399")}
          >
            Inspector
          </button>
        </div>
      </header>

      {/* Main 3-Pane Studio Workspace */}
      <div style={{ flex: 1, minHeight: 0, display: "flex", overflow: "hidden" }}>
        {/* Left Sidebar: Compositions Tree & Beat Index */}
        <aside
          style={{
            width: 268,
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            background: "#0b0f16",
            borderRight: "1px solid rgba(148, 163, 184, 0.14)",
            minHeight: 0,
          }}
        >
          {/* Compositions Section */}
          <div style={{ padding: "10px 12px 6px", borderBottom: "1px solid rgba(148, 163, 184, 0.1)" }}>
            <div style={sidebarHeadingStyle}>COMPOSITIONS</div>
            {project && compositions.length > 0 ? (
              <div>
                <button
                  type="button"
                  onClick={() => setFolderOpen((v) => !v)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "5px 4px",
                    background: "transparent",
                    border: "none",
                    color: "#cbd5e1",
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  <span style={{ fontSize: 10, color: "#64748b" }}>{folderOpen ? "▼" : "▶"}</span>
                  <span style={{ color: "#34d399" }}>📁</span>
                  <span>{compositions[0].folder}</span>
                  <span style={{ marginLeft: "auto", fontSize: 11, color: "#64748b" }}>
                    {compositions.length}
                  </span>
                </button>

                {folderOpen && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 3, marginTop: 4 }}>
                    {compositions.map((comp) => {
                      const active = comp.id === activeComp?.id;
                      return (
                        <button
                          key={comp.id}
                          type="button"
                          onClick={() => handleSelectComposition(comp.id)}
                          style={{
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 8,
                            padding: "6px 8px 6px 18px",
                            borderRadius: 6,
                            border: active
                              ? "1px solid rgba(52, 211, 153, 0.45)"
                              : "1px solid transparent",
                            background: active ? "rgba(16, 185, 129, 0.14)" : "transparent",
                            color: active ? "#f8fafc" : "#94a3b8",
                            fontSize: 12,
                            fontWeight: active ? 700 : 500,
                            cursor: "pointer",
                            textAlign: "left",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
                            <span
                              style={{
                                fontSize: 10,
                                fontWeight: 800,
                                padding: "1px 5px",
                                borderRadius: 4,
                                background:
                                  comp.badge === "FULL"
                                    ? "rgba(56, 189, 248, 0.18)"
                                    : "rgba(250, 204, 21, 0.14)",
                                color: comp.badge === "FULL" ? "#38bdf8" : "#facc15",
                                flexShrink: 0,
                              }}
                            >
                              {comp.badge}
                            </span>
                            <span
                              style={{
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {comp.title.replace(/^SecretWars-/, "")}
                            </span>
                          </div>
                          <span
                            style={{
                              fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                              fontSize: 11,
                              color: "#64748b",
                              flexShrink: 0,
                            }}
                          >
                            {formatClock(comp.durationInFrames, comp.fps)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div style={{ fontSize: 12, color: "#64748b", padding: "8px 4px" }}>
                No active project loaded.
              </div>
            )}
          </div>

          {/* Quick Beat Index */}
          <div
            style={{
              flex: 1,
              minHeight: 0,
              display: "flex",
              flexDirection: "column",
              padding: "10px 12px",
            }}
          >
            <div style={sidebarHeadingStyle}>SCENE & BEAT INDEX</div>
            <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 4 }}>
              {activeComp ? (
                activeComp.beats.map((b, idx) => {
                  const isCurrent = idx === activeBeatIndex;
                  return (
                    <button
                      key={`${b.frame}-${b.label}`}
                      type="button"
                      onClick={() => seekToFrame(b.frame, true)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 8,
                        padding: "6px 8px",
                        borderRadius: 6,
                        border: isCurrent
                          ? "1px solid rgba(56, 189, 248, 0.45)"
                          : "1px solid rgba(148, 163, 184, 0.08)",
                        background: isCurrent ? "rgba(56, 189, 248, 0.14)" : "rgba(15, 23, 42, 0.45)",
                        color: isCurrent ? "#f8fafc" : "#cbd5e1",
                        fontSize: 12,
                        fontWeight: isCurrent ? 700 : 500,
                        cursor: "pointer",
                        textAlign: "left",
                      }}
                    >
                      <span
                        style={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {b.label}
                      </span>
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                          fontSize: 11,
                          color: isCurrent ? "#38bdf8" : "#64748b",
                          flexShrink: 0,
                        }}
                      >
                        {b.time}
                      </span>
                    </button>
                  );
                })
              ) : (
                <div style={{ fontSize: 12, color: "#475569" }}>Markers appear here when a project is active.</div>
              )}
            </div>
          </div>
        </aside>

        {/* Center Canvas Viewport */}
        <main
          style={{
            flex: 1,
            minWidth: 0,
            minHeight: 0,
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px 24px",
            background:
              "radial-gradient(circle at 50% 45%, rgba(16, 185, 129, 0.07) 0%, #07090e 70%)",
            backgroundImage:
              "linear-gradient(rgba(148,163,184,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.03) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            overflow: "auto",
          }}
        >
          {activeComp ? (
            <div
              style={{
                position: "relative",
                width: "100%",
                maxWidth: canvasMaxWidth,
                maxHeight: "100%",
                aspectRatio: `${activeComp.width} / ${activeComp.height}`,
                background: "#000",
                borderRadius: 8,
                overflow: "hidden",
                border: "1px solid rgba(52, 211, 153, 0.28)",
                boxShadow: "0 24px 80px rgba(0, 0, 0, 0.82)",
              }}
            >
              <Player
                ref={playerRef}
                key={activeComp.id}
                component={activeComp.component}
                durationInFrames={activeComp.durationInFrames}
                compositionWidth={activeComp.width}
                compositionHeight={activeComp.height}
                fps={activeComp.fps}
                playbackRate={playbackRate}
                loop={loop}
                inFrame={inFrame}
                outFrame={outFrame}
                style={{ width: "100%", height: "100%" }}
                controls={isFullscreen}
                showVolumeControls
                showPlaybackRateControl
                initiallyShowControls={isFullscreen ? 2500 : false}
                hideControlsWhenPointerDoesntMove={2000}
                allowFullscreen
                doubleClickToFullscreen
                clickToPlay
                spaceKeyToPlayOrPause={false}
                acknowledgeRemotionLicense
              />

              {/* Optional Safe-Zone + Rule of Thirds Studio Overlay */}
              {showGuides && (
                <svg
                  viewBox="0 0 1920 1080"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    pointerEvents: "none",
                    zIndex: 5,
                  }}
                >
                  {/* Rule of thirds */}
                  <line x1="640" y1="0" x2="640" y2="1080" stroke="rgba(56,189,248,0.35)" strokeWidth="2" />
                  <line x1="1280" y1="0" x2="1280" y2="1080" stroke="rgba(56,189,248,0.35)" strokeWidth="2" />
                  <line x1="0" y1="360" x2="1920" y2="360" stroke="rgba(56,189,248,0.35)" strokeWidth="2" />
                  <line x1="0" y1="720" x2="1920" y2="720" stroke="rgba(56,189,248,0.35)" strokeWidth="2" />
                  {/* Action safe (90%) & Title safe (80%) */}
                  <rect
                    x="96"
                    y="54"
                    width="1728"
                    height="972"
                    fill="none"
                    stroke="rgba(52,211,153,0.45)"
                    strokeWidth="2"
                    strokeDasharray="10 8"
                  />
                  <rect
                    x="192"
                    y="108"
                    width="1536"
                    height="864"
                    fill="none"
                    stroke="rgba(250,204,21,0.4)"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                </svg>
              )}
            </div>
          ) : (
            <div
              style={{
                maxWidth: 560,
                padding: 32,
                borderRadius: 12,
                background: "rgba(13, 17, 24, 0.92)",
                border: "1px solid rgba(52, 211, 153, 0.3)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: "0.18em",
                  color: "#34d399",
                  marginBottom: 8,
                }}
              >
                INFINITY VIDEO REMOTE STUDIO
              </div>
              <h2 style={{ margin: "0 0 10px", fontSize: 22, color: "#f8fafc" }}>
                Viewer Shell Ready for Next Project
              </h2>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "#94a3b8" }}>
                Previous completed videos are archived cleanly in Google Drive. Start a new conversation with your Infinity Video skill to load your next Remotion project into this live remote viewer.
              </p>
            </div>
          )}

          {/* Subtle keyboard shortcut legend */}
          <div
            style={{
              position: "absolute",
              bottom: 10,
              right: 14,
              fontSize: 11,
              color: "#64748b",
              background: "rgba(9, 12, 17, 0.78)",
              padding: "4px 10px",
              borderRadius: 6,
              border: "1px solid rgba(148, 163, 184, 0.12)",
            }}
          >
            Space Play/Pause · ←/→ Step · J/K/L Shuttle · I/O Range · F Fullscreen
          </div>
        </main>

        {/* Right Inspector Sidebar */}
        {showInspector && (
          <aside
            style={{
              width: 280,
              flexShrink: 0,
              background: "#0b0f16",
              borderLeft: "1px solid rgba(148, 163, 184, 0.14)",
              padding: 12,
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {/* Static Viewer Constraint Note */}
            <div
              style={{
                padding: "10px 12px",
                borderRadius: 8,
                background: "rgba(245, 158, 11, 0.08)",
                border: "1px solid rgba(245, 158, 11, 0.3)",
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 800, color: "#fbbf24", letterSpacing: "0.06em" }}>
                STATIC REMOTE VIEWER NOTE
              </div>
              <p style={{ margin: "6px 0 0", fontSize: 12, lineHeight: 1.5, color: "#cbd5e1" }}>
                This GitHub Pages player is <strong>read-only</strong>: you cannot add files, edit timelines, or export MP4s directly in the browser. All code updates and final exports run via Antigravity &amp; Google Drive.
              </p>
            </div>

            {/* Active Composition Specs */}
            {activeComp && (
              <div style={inspectorCardStyle}>
                <div style={sidebarHeadingStyle}>COMPOSITION SPECS</div>
                <div style={specGridStyle}>
                  <span style={specKeyStyle}>Resolution</span>
                  <span style={specValStyle}>
                    {activeComp.width} × {activeComp.height}
                  </span>
                  <span style={specKeyStyle}>Frame Rate</span>
                  <span style={specValStyle}>{activeComp.fps} fps</span>
                  <span style={specKeyStyle}>Total Frames</span>
                  <span style={specValStyle}>{activeComp.durationInFrames.toLocaleString()}</span>
                  <span style={specKeyStyle}>Duration</span>
                  <span style={specValStyle}>{formatTimecode(activeComp.durationInFrames, activeComp.fps)}</span>
                </div>
              </div>
            )}

            {/* Live Playhead Inspector */}
            {activeComp && (
              <div style={inspectorCardStyle}>
                <div style={sidebarHeadingStyle}>PLAYHEAD TELEMETRY</div>
                <div style={{ fontSize: 12, color: "#cbd5e1", marginBottom: 8 }}>
                  <div style={{ color: "#64748b", fontSize: 11 }}>Current Section</div>
                  <div style={{ fontWeight: 700, color: "#34d399", marginTop: 2 }}>
                    {activeChapterClip?.label ?? activeComp.title}
                  </div>
                  <div style={{ color: "#64748b", fontSize: 11, marginTop: 8 }}>Current Beat</div>
                  <div style={{ fontWeight: 600, color: "#38bdf8", marginTop: 2 }}>
                    {activeBeat ? `${activeBeat.time} · ${activeBeat.label}` : "—"}
                  </div>
                </div>

                <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                  <button
                    type="button"
                    onClick={() => setInFrame(currentFrame)}
                    style={miniActionButtonStyle}
                  >
                    In {inFrame !== null ? `(${inFrame})` : "[I]"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOutFrame(currentFrame > (inFrame ?? 0) ? currentFrame : null)}
                    style={miniActionButtonStyle}
                  >
                    Out {outFrame !== null ? `(${outFrame})` : "[O]"}
                  </button>
                  {(inFrame !== null || outFrame !== null) && (
                    <button
                      type="button"
                      onClick={() => {
                        setInFrame(null);
                        setOutFrame(null);
                      }}
                      style={miniActionButtonStyle}
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Audio Mix Overview */}
            {project && project.audioSummary.length > 0 && (
              <div style={inspectorCardStyle}>
                <div style={sidebarHeadingStyle}>AUDIO MIX (BAKED IN COMP)</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {project.audioSummary.map((track) => (
                    <div
                      key={track.label}
                      style={{
                        padding: "7px 9px",
                        borderRadius: 6,
                        background: "rgba(15, 23, 42, 0.7)",
                        border: "1px solid rgba(148, 163, 184, 0.12)",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                        <span style={{ fontWeight: 700, color: "#f8fafc" }}>{track.label}</span>
                        <span style={{ fontWeight: 800, color: track.color }}>{track.levelLabel}</span>
                      </div>
                      <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>{track.detail}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>
        )}
      </div>

      {/* Bottom Multi-Track Studio Timeline */}
      <section
        style={{
          height: 228,
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          background: "#0b0f16",
          borderTop: "1px solid rgba(148, 163, 184, 0.16)",
        }}
      >
        {/* Transport Strip */}
        <div
          style={{
            height: 38,
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 14px",
            background: "#0e131b",
            borderBottom: "1px solid rgba(148, 163, 184, 0.1)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <button
              type="button"
              disabled={!activeComp}
              onClick={() => seekToFrame(0)}
              style={transportBtnStyle}
              title="Jump to start (Home)"
            >
              |◀
            </button>
            <button
              type="button"
              disabled={!activeComp}
              onClick={() => jumpRelativeBeat(-1)}
              style={transportBtnStyle}
              title="Previous beat"
            >
              ◀ Beat
            </button>
            <button
              type="button"
              disabled={!activeComp}
              onClick={() => stepFrames(-1)}
              style={transportBtnStyle}
              title="Step -1 frame (Left Arrow)"
            >
              -1f
            </button>
            <button
              type="button"
              disabled={!activeComp}
              onClick={togglePlay}
              style={{
                padding: "4px 16px",
                borderRadius: 6,
                border: "1px solid rgba(52, 211, 153, 0.5)",
                background: isPlaying ? "rgba(239, 68, 68, 0.22)" : "rgba(16, 185, 129, 0.22)",
                color: "#f8fafc",
                fontSize: 12,
                fontWeight: 800,
                cursor: activeComp ? "pointer" : "not-allowed",
              }}
            >
              {isPlaying ? "⏸ PAUSE" : "▶ PLAY"}
            </button>
            <button
              type="button"
              disabled={!activeComp}
              onClick={() => stepFrames(1)}
              style={transportBtnStyle}
              title="Step +1 frame (Right Arrow)"
            >
              +1f
            </button>
            <button
              type="button"
              disabled={!activeComp}
              onClick={() => jumpRelativeBeat(1)}
              style={transportBtnStyle}
              title="Next beat"
            >
              Beat ▶
            </button>
            <button
              type="button"
              disabled={!activeComp}
              onClick={() => activeComp && seekToFrame(activeComp.durationInFrames - 1)}
              style={transportBtnStyle}
              title="Jump to end (End)"
            >
              ▶|
            </button>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {hoverInfo && activeComp && (
              <span
                style={{
                  fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                  fontSize: 11,
                  color: "#94a3b8",
                }}
              >
                Hover: {formatClock(hoverInfo.frame, activeComp.fps)} (F {hoverInfo.frame})
                {hoverInfo.label ? ` · ${hoverInfo.label}` : ""}
              </span>
            )}
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#94a3b8" }}>
              <span>Timeline Zoom</span>
              <input
                aria-label="Timeline horizontal zoom"
                type="range"
                min={1}
                max={6}
                step={0.25}
                value={timelineZoom}
                onChange={(e) => setTimelineZoom(Number(e.target.value))}
                style={{ width: 84, accentColor: "#38bdf8", cursor: "pointer" }}
              />
              <span style={{ width: 28, textAlign: "right", color: "#cbd5e1", fontWeight: 700 }}>
                {timelineZoom.toFixed(1)}×
              </span>
            </div>
          </div>
        </div>

        {/* Track Headers + Scrollable Ruler & Tracks */}
        <div style={{ flex: 1, minHeight: 0, display: "flex", overflow: "hidden" }}>
          {/* Fixed Left Track Labels */}
          <div
            style={{
              width: 152,
              flexShrink: 0,
              background: "#090d13",
              borderRight: "1px solid rgba(148, 163, 184, 0.14)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                height: 26,
                borderBottom: "1px solid rgba(148, 163, 184, 0.1)",
                padding: "0 10px",
                display: "flex",
                alignItems: "center",
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: "#64748b",
              }}
            >
              TRACKS
            </div>
            {(activeComp?.tracks ?? []).map((t) => (
              <div
                key={t.id}
                style={{
                  flex: 1,
                  minHeight: 32,
                  padding: "0 10px",
                  display: "flex",
                  alignItems: "center",
                  fontSize: 11,
                  fontWeight: 600,
                  color: t.kind === "audio" ? "#34d399" : "#cbd5e1",
                  borderBottom: "1px solid rgba(148, 163, 184, 0.08)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {t.label}
              </div>
            ))}
          </div>

          {/* Scrollable Ruler + Multi-Track Scrub Canvas */}
          <div style={{ flex: 1, overflowX: "auto", overflowY: "hidden", position: "relative" }}>
            <div
              ref={laneTrackRef}
              onPointerDown={(e) => {
                if (!activeComp) return;
                setIsScrubbing(true);
                seekToFrame(clientXToFrame(e.clientX));
              }}
              onPointerMove={(e) => {
                if (!activeComp) return;
                setHoverInfo({ frame: clientXToFrame(e.clientX) });
              }}
              onPointerLeave={() => setHoverInfo(null)}
              style={{
                position: "relative",
                width: `${timelineZoom * 100}%`,
                minWidth: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                cursor: activeComp ? "ew-resize" : "default",
              }}
            >
              {/* Time Ruler */}
              <div
                style={{
                  height: 26,
                  flexShrink: 0,
                  position: "relative",
                  background: "#0d121a",
                  borderBottom: "1px solid rgba(148, 163, 184, 0.12)",
                }}
              >
                {activeComp &&
                  rulerTicks.map((tk) => {
                    const leftPct = (tk.frame / Math.max(1, activeComp.durationInFrames - 1)) * 100;
                    return (
                      <div
                        key={tk.frame}
                        style={{
                          position: "absolute",
                          left: `${leftPct}%`,
                          top: 0,
                          bottom: 0,
                          borderLeft: "1px solid rgba(148, 163, 184, 0.25)",
                          paddingLeft: 4,
                          fontSize: 10,
                          fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                          color: "#64748b",
                          display: "flex",
                          alignItems: "center",
                          pointerEvents: "none",
                        }}
                      >
                        {tk.label}
                      </div>
                    );
                  })}

                {/* In / Out highlight strip */}
                {activeComp && inFrame !== null && outFrame !== null && outFrame > inFrame && (
                  <div
                    style={{
                      position: "absolute",
                      left: `${(inFrame / Math.max(1, activeComp.durationInFrames - 1)) * 100}%`,
                      width: `${((outFrame - inFrame) / Math.max(1, activeComp.durationInFrames - 1)) * 100}%`,
                      top: 0,
                      height: 4,
                      background: "#38bdf8",
                    }}
                  />
                )}
              </div>

              {/* Stacked Sequence Lanes */}
              {(activeComp?.tracks ?? []).map((track) => (
                <div
                  key={track.id}
                  style={{
                    flex: 1,
                    minHeight: 32,
                    position: "relative",
                    borderBottom: "1px solid rgba(148, 163, 184, 0.08)",
                    background: "rgba(9, 13, 19, 0.65)",
                  }}
                >
                  {activeComp &&
                    track.clips.map((clip) => {
                      const leftPct = (clip.startFrame / activeComp.durationInFrames) * 100;
                      const widthPct = (clip.durationInFrames / activeComp.durationInFrames) * 100;
                      return (
                        <div
                          key={clip.id}
                          onPointerDown={(e) => {
                            e.stopPropagation();
                            seekToFrame(clip.startFrame, true);
                          }}
                          onPointerEnter={() =>
                            setHoverInfo({ frame: clip.startFrame, label: clip.label })
                          }
                          title={clip.detail ? `${clip.label} (${clip.detail})` : clip.label}
                          style={{
                            position: "absolute",
                            left: `${leftPct}%`,
                            width: `calc(${widthPct}% - 2px)`,
                            top: 4,
                            bottom: 4,
                            borderRadius: 4,
                            background: clip.color,
                            border: "1px solid rgba(255, 255, 255, 0.16)",
                            padding: "0 6px",
                            display: "flex",
                            alignItems: "center",
                            fontSize: 11,
                            fontWeight: 700,
                            color: "#f8fafc",
                            overflow: "hidden",
                            whiteSpace: "nowrap",
                            textOverflow: "ellipsis",
                            cursor: "pointer",
                          }}
                        >
                          {clip.label}
                        </div>
                      );
                    })}
                </div>
              ))}

              {/* Global Vertical Playhead Needle */}
              {activeComp && (
                <div
                  style={{
                    position: "absolute",
                    left: `${playheadPct}%`,
                    top: 0,
                    bottom: 0,
                    width: 2,
                    background: "#ef4444",
                    boxShadow: "0 0 10px rgba(239, 68, 68, 0.75)",
                    pointerEvents: "none",
                    zIndex: 10,
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: -5,
                      width: 0,
                      height: 0,
                      borderLeft: "6px solid transparent",
                      borderRight: "6px solid transparent",
                      borderTop: "9px solid #ef4444",
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const toolbarSelectStyle: React.CSSProperties = {
  background: "#131922",
  border: "1px solid rgba(148, 163, 184, 0.2)",
  borderRadius: 6,
  color: "#e2e8f0",
  fontSize: 11,
  fontWeight: 600,
  padding: "4px 8px",
  cursor: "pointer",
};

function toolbarButtonStyle(active: boolean, accent: string): React.CSSProperties {
  return {
    background: active ? "rgba(16, 185, 129, 0.14)" : "#131922",
    border: active ? `1px solid ${accent}` : "1px solid rgba(148, 163, 184, 0.2)",
    borderRadius: 6,
    color: active ? accent : "#cbd5e1",
    fontSize: 11,
    fontWeight: 700,
    padding: "4px 10px",
    cursor: "pointer",
  };
}

const sidebarHeadingStyle: React.CSSProperties = {
  fontSize: 10,
  fontWeight: 800,
  letterSpacing: "0.14em",
  color: "#64748b",
  marginBottom: 8,
};

const inspectorCardStyle: React.CSSProperties = {
  padding: "10px 12px",
  borderRadius: 8,
  background: "rgba(15, 23, 42, 0.55)",
  border: "1px solid rgba(148, 163, 184, 0.14)",
};

const specGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr auto",
  rowGap: 6,
  columnGap: 10,
  fontSize: 12,
};

const specKeyStyle: React.CSSProperties = {
  color: "#64748b",
};

const specValStyle: React.CSSProperties = {
  fontFamily: "'JetBrains Mono', ui-monospace, monospace",
  fontWeight: 700,
  color: "#e2e8f0",
  textAlign: "right",
};

const miniActionButtonStyle: React.CSSProperties = {
  flex: 1,
  padding: "4px 6px",
  borderRadius: 5,
  background: "#131922",
  border: "1px solid rgba(148, 163, 184, 0.2)",
  color: "#cbd5e1",
  fontSize: 11,
  fontWeight: 600,
  cursor: "pointer",
};

const transportBtnStyle: React.CSSProperties = {
  padding: "4px 9px",
  borderRadius: 5,
  background: "#131922",
  border: "1px solid rgba(148, 163, 184, 0.2)",
  color: "#cbd5e1",
  fontSize: 11,
  fontWeight: 700,
  cursor: "pointer",
};
