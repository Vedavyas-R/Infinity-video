import React, { useEffect, useMemo, useRef, useState } from "react";
import { Player, type PlayerRef } from "@remotion/player";
import { staticFile } from "remotion";
import { ColdOpen, COLD_OPEN_DURATION_FRAMES } from "../coldOpen/ColdOpen";
import { Part5, PART5_DURATION_FRAMES } from "../part5/Part5";
import { Part4, PART4_DURATION_FRAMES } from "../part4/Part4";
import { Part3, PART3_DURATION_FRAMES } from "../part3/Part3";
import { Part2, PART2_DURATION_FRAMES } from "../part2/Part2";
import { Part1, PART1_DURATION_FRAMES } from "../part1/Part1";
import { FullVideo, FULL_VIDEO_DURATION_FRAMES } from "../FullVideo";

const PRELOAD_ASSETS = [
  "images/cold_doom_throne.jpg",
  "images/cold_doom_real.jpg",
  "images/cold_thor_real.jpg",
  "images/cold_loki_real.jpg",
  "images/cold_steve_real.jpg",
  "images/cold_mjolnir_mud.jpg",
  "images/cold_incursion_collision.jpg",
  "images/cold_battleworld_planet.jpg",
  "images/cold_survivors_real.jpg",
  "images/cold_magic_vault.jpg",
  "images/cold_pod_crash.jpg",
  "images/part5_new_earth_reset.jpg",
  "images/captives/scarlet_witch.jpg",
  "images/captives/doctor_strange.jpg",
  "images/captives/spider_man.jpg",
  "images/captives/hulk.jpg",
  "images/captives/captain_marvel.jpg",
  "images/captives/monica_rambeau.jpg",
  "images/part5/young_franklin.jpg",
  "images/part5/noah_jupe.jpg",
  "images/part5/sue_storm.jpg",
  "images/part5/ben_grimm.jpg",
  "images/part5/reed_richards.jpg",
  "images/part5/vision.jpg",
  "images/part5/russos_doom.jpg",
  "images/part5/kevin_feige.jpg",
  "images/part5/xmen_2028.jpg",
  "images/part5/ghostrider_2028.jpg",
  "images/part5/blackpanther_2028.jpg",
  "images/part4/loki_throne_s2.jpg",
  "images/part4/loki_door_doomsday.jpg",
  "images/part4/loki_timeslip.jpg",
  "images/part4/steve_peggy.jpg",
  "images/part4/steve_doomsday.jpg",
  "images/part4/thanos_timestone.jpg",
  "images/part4/council_kangs_comic.jpg",
  "images/part4/kang_conqueror.jpg",
  "images/part4/tva_yggdrasil_hand.jpg",
  "images/part4/tva_card_pair.jpg",
  "images/part3/acdc_concert.jpg",
  "images/part3/acdc_back_in_black.jpg",
  "images/part3/ironman_616.jpg",
  "images/part3/tony_endgame.jpg",
  "images/part3/doom_witches.jpg",
  "images/part3/ironman_graveyard.jpg",
  "images/part3/im_empty_suit.jpg",
  "images/part3/tony_retired_helmet.jpg",
  "images/part3/stark_tower.jpg",
  "images/part3/tony_cave_arc.jpg",
  "images/part3/tony_cave_hammer.jpg",
  "images/part3/red_hulk_dino.jpg",
  "images/part3/devil_dino_comic.jpg",
  "images/part3/jean_grey_sadie.jpg",
  "images/part3/strange_spell.jpg",
  "images/part3/joe_russo.jpg",
  "images/part3/trio_rdj.jpg",
  "images/part3/trio_chris.jpg",
  "images/part3/trio_tom.jpg",
  "images/part3/ironman_doom_split.jpg",
  "images/part3/trojan_horse.jpg",
  "images/part2/valhalla_halls.jpg",
  "images/part2/valhalla_real_mcu.jpg",
  "images/part2/thor_doomsday_flight.jpg",
  "images/part2/thor_lightning_stance.jpg",
  "images/part2/thor_doom_cathedral.jpg",
  "images/part2/thor_doom_tony_split.jpg",
  "images/part2/ironman_doom_mask_split.jpg",
  "images/part2/doom_witches_entrance.jpg",
  "images/part2/god_emperor_doom_throne.jpg",
  "images/part2/stormbreaker_sunlight.jpg",
  "images/part2/ig_battleworld_grid.jpg",
  "images/part2/ig_thor_valhalla.jpg",
  "images/part2/ig_loki_valhalla.jpg",
  "images/part2/loki_tesseract_promise.jpg",
  "images/part2/jane_valhalla.jpg",
  "images/part2/heimdall_valhalla.jpg",
  "images/part2/rune_king_thor_ravens.jpg",
  "images/part2/rune_king_thor_odinforce.jpg",
  "images/part2/chris_hemsworth_portrait.jpg",
  "images/part1/doom_chalkboard_lab.jpg",
  "images/part1/doom_reactor_blast.jpg",
  "images/part1/valeria_sandra_huller.jpg",
  "images/part1/doom_valeria_malachi.jpg",
  "images/part1/nomad_doomsday.jpg",
  "images/part1/victor_lab_rdj.jpg",
  "images/part1/ff_annual2_explosion.jpg",
  "images/part1/steve_doom_confrontation.jpg",
  "images/part1/reed_chalkboard_first_steps.jpg",
  "images/part1/steve_mjolnir_doomsday.jpg",
  "images/part1/cap_mjolnir_endgame.jpg",
  "images/part1/nomad_steve_iw.jpg",
];

type ChapterId =
  | "full-live"
  | "cold-open"
  | "part-5"
  | "part-4"
  | "part-3"
  | "part-2"
  | "part-1";

interface BeatMarker {
  label: string;
  time: string;
  frame: number;
}

interface ChapterConfig {
  id: ChapterId;
  badge: string;
  title: string;
  subtitle: string;
  ready: boolean;
  durationInFrames: number;
  component?: React.FC;
  beats: BeatMarker[];
}

const FULL_VIDEO_BEATS: BeatMarker[] = [
  { label: "00 Cold Open", time: "0:00", frame: 0 },
  { label: "05 Ten-Year Jump", time: "0:50", frame: 1495 },
  { label: "Noah Jupe / Franklin", time: "1:28", frame: 2633 },
  { label: "04 Loki's Trap", time: "2:02", frame: 3654 },
  { label: "Yggdrasil TVA Card", time: "2:18", frame: 4142 },
  { label: "03 Earth-1438 Life Raft", time: "3:10", frame: 5711 },
  { label: "ACDC Cue", time: "3:17", frame: 5903 },
  { label: "02 Valhalla Loophole", time: "4:24", frame: 7907 },
  { label: "16 IG Bios Wiped", time: "4:55", frame: 8845 },
  { label: "Rune King Thor Army", time: "5:16", frame: 9470 },
  { label: "01 The 2.0024 Mistake", time: "5:33", frame: 9977 },
  { label: "Chalkboard 2.0024", time: "5:56", frame: 10675 },
  { label: "1964 FF Annual #2", time: "6:22", frame: 11471 },
  { label: "Mjolnir Flies Home", time: "6:49", frame: 12267 },
  { label: "randrop Outro", time: "7:03", frame: 12692 },
];

const CHAPTERS: ChapterConfig[] = [
  {
    id: "full-live",
    badge: "FULL VIDEO",
    title: "Complete Video (7:07)",
    subtitle: "All 6 Parts Combined · Cold Open + #05 → #01 (0:00 – 7:07)",
    ready: true,
    durationInFrames: FULL_VIDEO_DURATION_FRAMES,
    component: FullVideo,
    beats: FULL_VIDEO_BEATS,
  },
  {
    id: "cold-open",
    badge: "00",
    title: "Cold Open",
    subtitle: "Doomsday Aftermath & The 3 Clues (0:00 – 0:49)",
    ready: true,
    durationInFrames: COLD_OPEN_DURATION_FRAMES,
    component: ColdOpen,
    beats: [
      { label: "Doom's Throne", time: "0:00", frame: 0 },
      { label: "Thor Fallen", time: "0:06", frame: 196 },
      { label: "Loki's World Heart", time: "0:07", frame: 232 },
      { label: "Mjolnir Denied", time: "0:10", frame: 304 },
      { label: "Battleworld Fusion", time: "0:14", frame: 414 },
      { label: "Memory Wipe & Vault", time: "0:24", frame: 708 },
      { label: "Stark Pod Crash", time: "0:29", frame: 878 },
      { label: "Evidence Pinboard", time: "0:34", frame: 1016 },
      { label: "Countdown 5 → 1", time: "0:43", frame: 1290 },
    ],
  },
  {
    id: "part-5",
    badge: "05",
    title: "Ten-Year Jump & Vault",
    subtitle: "Noah Jupe / Franklin & Scarlet Witch (0:50 – 2:01)",
    ready: true,
    durationInFrames: PART5_DURATION_FRAMES,
    component: Part5,
    beats: [
      { label: "#05 Title", time: "0:00", frame: 0 },
      { label: "10-Year Time Jump", time: "0:03", frame: 92 },
      { label: "Franklin Grown Up", time: "0:11", frame: 346 },
      { label: "Doom's Royal Court", time: "0:15", frame: 465 },
      { label: "Magic Stasis Roster", time: "0:25", frame: 770 },
      { label: "Power Batteries", time: "0:32", frame: 975 },
      { label: "Noah Jupe Call Sheet", time: "0:38", frame: 1138 },
      { label: "Russo & Wanda", time: "0:46", frame: 1384 },
      { label: "Feige 2028 Reset", time: "0:51", frame: 1546 },
      { label: "Strange & Vision", time: "0:59", frame: 1780 },
      { label: "Shatter Battleworld", time: "1:03", frame: 1895 },
      { label: "The Catch", time: "1:07", frame: 2010 },
    ],
  },
  {
    id: "part-4",
    badge: "04",
    title: "Loki's Trap",
    subtitle: "Time-Slipping & World Heart (2:02 – 3:10)",
    ready: true,
    durationInFrames: PART4_DURATION_FRAMES,
    component: Part4,
    beats: [
      { label: "#04 Title", time: "0:00", frame: 0 },
      { label: "Maybe He Didn't", time: "0:03", frame: 80 },
      { label: "Strange Parallel", time: "0:08", frame: 248 },
      { label: "Yggdrasil TVA Card", time: "0:16", frame: 488 },
      { label: "100 Rehearsed Loops", time: "0:22", frame: 668 },
      { label: "Earth-828 Push", time: "0:32", frame: 956 },
      { label: "Council of Kangs", time: "0:36", frame: 1072 },
      { label: "Cracked Kang Trophy", time: "0:40", frame: 1186 },
      { label: "Steve's Pocket Card", time: "0:45", frame: 1355 },
      { label: "Core & Thor's Dreams", time: "0:51", frame: 1526 },
      { label: "Inside The Machine", time: "0:57", frame: 1708 },
      { label: "The Catch", time: "1:00", frame: 1800 },
    ],
  },
  {
    id: "part-3",
    badge: "03",
    title: "Earth-1438 Life Raft",
    subtitle: "Stark Solutions & Nomad (3:10 – 4:23)",
    ready: true,
    durationInFrames: PART3_DURATION_FRAMES,
    component: Part3,
    beats: [
      { label: "#03 Title", time: "0:00", frame: 0 },
      { label: "Past The Spell", time: "0:03", frame: 101 },
      { label: "ACDC Cue", time: "0:06", frame: 192 },
      { label: "Not Earth-616", time: "0:11", frame: 324 },
      { label: "Earth-1438 Variant", time: "0:15", frame: 454 },
      { label: "Starks Buried", time: "0:18", frame: 549 },
      { label: "Quit Iron Man", time: "0:23", frame: 684 },
      { label: "Stark Solutions", time: "0:26", frame: 788 },
      { label: "Memories Intact", time: "0:32", frame: 957 },
      { label: "2008 Cave Parallel", time: "0:36", frame: 1088 },
      { label: "Helios & Red Hulks", time: "0:42", frame: 1254 },
      { label: "Spidey & Jean Grey", time: "0:47", frame: 1410 },
      { label: "Joe Russo Hint", time: "0:56", frame: 1672 },
      { label: "Secret Wars Trio", time: "1:01", frame: 1821 },
      { label: "Trojan Horse Twist", time: "1:07", frame: 2024 },
    ],
  },
  {
    id: "part-2",
    badge: "02",
    title: "Valhalla Loophole",
    subtitle: "16 IG Bios & Rune King Thor (4:24 – 5:32)",
    ready: true,
    durationInFrames: PART2_DURATION_FRAMES,
    component: Part2,
    beats: [
      { label: "#02 Title", time: "0:00", frame: 0 },
      { label: "God Holding Heart", time: "0:03", frame: 77 },
      { label: "Thunder God Return", time: "0:08", frame: 231 },
      { label: "Mask & Fatal Blast", time: "0:11", frame: 317 },
      { label: "Odinforce Stormbreaker", time: "0:16", frame: 476 },
      { label: "Doom's Cane Conduit", time: "0:23", frame: 678 },
      { label: "16 IG Bios Wiped", time: "0:31", frame: 938 },
      { label: "Thor & Loki: Valhalla", time: "0:40", frame: 1201 },
      { label: "Sun Will Shine Again", time: "0:47", frame: 1416 },
      { label: "Rune King Thor Army", time: "0:52", frame: 1563 },
      { label: "Hemsworth & Russo", time: "1:00", frame: 1788 },
      { label: "Endgame Callback", time: "1:06", frame: 1969 },
    ],
  },
  {
    id: "part-1",
    badge: "01",
    title: "The 2.0024 Mistake",
    subtitle: "Chalkboard Proof & Worthy Nomad (5:33 – 7:07)",
    ready: true,
    durationInFrames: PART1_DURATION_FRAMES,
    component: Part1,
    beats: [
      { label: "#01 Title", time: "0:00", frame: 0 },
      { label: "Valeria & Malachi", time: "0:08", frame: 260 },
      { label: "Mjolnir Denied", time: "0:17", frame: 528 },
      { label: "Chalkboard: 2.0024", time: "0:23", frame: 698 },
      { label: "g-Factor 2.002319", time: "0:32", frame: 965 },
      { label: "Victor's Own Math", time: "0:46", frame: 1392 },
      { label: "1964 FF Annual #2", time: "0:49", frame: 1494 },
      { label: "Joe Russo Hint", time: "1:00", frame: 1800 },
      { label: "Myth Shatters", time: "1:06", frame: 2002 },
      { label: "Mjolnir Flies Home", time: "1:16", frame: 2290 },
      { label: "Final Blow Vote", time: "1:24", frame: 2530 },
      { label: "randrop Outro", time: "1:30", frame: 2715 },
    ],
  },
];

export const App: React.FC = () => {
  const [activeId, setActiveId] = useState<ChapterId>("full-live");
  const playerRef = useRef<PlayerRef>(null);

  useEffect(() => {
    const imgs = PRELOAD_ASSETS.map((path) => {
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
  }, []);

  const activeChapter = useMemo(
    () => CHAPTERS.find((c) => c.id === activeId) ?? CHAPTERS[0],
    [activeId],
  );

  const handleJump = (frame: number) => {
    const player = playerRef.current;
    if (!player) return;
    player.seekTo(frame);
    player.play();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at 50% 0%, rgba(16, 185, 129, 0.12) 0%, #06090d 55%)",
        color: "#f8fafc",
        padding: "24px 24px 48px",
      }}
    >
      <div style={{ maxWidth: 1220, margin: "0 auto" }}>
        {/* Header */}
        <header
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            marginBottom: 20,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: "#34d399",
                textTransform: "uppercase",
                marginBottom: 4,
              }}
            >
              RANDROP // INFINITY VIDEO PLAYER
            </div>
            <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, letterSpacing: "-0.01em" }}>
              Avengers: Secret Wars — Top 5 Theories
            </h1>
          </div>
          <div
            style={{
              fontSize: 13,
              color: "#94a3b8",
              background: "rgba(15, 23, 42, 0.8)",
              border: "1px solid rgba(148, 163, 184, 0.22)",
              borderRadius: 8,
              padding: "8px 14px",
            }}
          >
            Space = Play / Pause · Double-click = Fullscreen · 1920×1080 @ 30fps
          </div>
        </header>

        {/* Chapter Switcher */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: 10,
            marginBottom: 20,
          }}
        >
          {CHAPTERS.map((ch) => {
            const isSelected = ch.id === activeChapter.id;
            return (
              <button
                key={ch.id}
                type="button"
                disabled={!ch.ready}
                onClick={() => setActiveId(ch.id)}
                style={{
                  textAlign: "left",
                  padding: "10px 14px",
                  borderRadius: 8,
                  cursor: ch.ready ? "pointer" : "not-allowed",
                  border: isSelected
                    ? "2px solid #34d399"
                    : "1px solid rgba(148, 163, 184, 0.2)",
                  background: isSelected
                    ? "rgba(16, 185, 129, 0.16)"
                    : "rgba(12, 18, 26, 0.85)",
                  color: ch.ready ? "#f8fafc" : "#64748b",
                  opacity: ch.ready ? 1 : 0.6,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: isSelected
                      ? "#34d399"
                      : ch.badge.startsWith("FULL")
                        ? "#38bdf8"
                        : "#facc15",
                  }}
                >
                  <span>{ch.badge.startsWith("FULL") ? ch.badge : `PART ${ch.badge}`}</span>
                  <span>{ch.ready ? "READY" : "NEXT"}</span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>{ch.title}</div>
              </button>
            );
          })}
        </div>

        {/* Player Stage */}
        {activeChapter.component && (
          <div
            style={{
              background: "#000",
              borderRadius: 12,
              overflow: "hidden",
              border: "1px solid rgba(52, 211, 153, 0.35)",
              boxShadow: "0 24px 64px rgba(0, 0, 0, 0.75)",
            }}
          >
            <Player
              ref={playerRef}
              key={activeChapter.id}
              component={activeChapter.component}
              durationInFrames={activeChapter.durationInFrames}
              compositionWidth={1920}
              compositionHeight={1080}
              fps={30}
              style={{ width: "100%", aspectRatio: "16 / 9" }}
              controls
              allowFullscreen
              doubleClickToFullscreen
              clickToPlay
              spaceKeyToPlayOrPause
              acknowledgeRemotionLicense
            />
          </div>
        )}

        {/* Beat Quick-Jump Scrubber */}
        <div
          style={{
            marginTop: 18,
            padding: "16px 18px",
            borderRadius: 10,
            background: "rgba(12, 18, 26, 0.9)",
            border: "1px solid rgba(148, 163, 184, 0.2)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 700, color: "#e2e8f0" }}>
              {activeChapter.subtitle}
            </div>
            <div style={{ fontSize: 12, color: "#94a3b8" }}>Click any beat to jump & play</div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {activeChapter.beats.map((b) => (
              <button
                key={b.frame}
                type="button"
                onClick={() => handleJump(b.frame)}
                style={{
                  padding: "7px 12px",
                  borderRadius: 6,
                  border: "1px solid rgba(56, 189, 248, 0.35)",
                  background: "rgba(15, 23, 42, 0.9)",
                  color: "#e2e8f0",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                <span style={{ color: "#38bdf8", marginRight: 6 }}>{b.time}</span>
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
