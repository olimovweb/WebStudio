import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const styles = `
.ws-promo-root {
  color-scheme: dark;
  --bg: #040a17;
  --ink: #f5f9ff;
  --sky: #7cc8ff;
  --line: #ffffff24;
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100dvh;
  background: var(--bg);
  color: var(--ink);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-sizing: border-box;
  z-index: 9999;
}
.ws-promo-root * { box-sizing: border-box; margin: 0; }
.ws-wrap { flex: 1; min-height: 0; position: relative; }
.ws-stage {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 1920px;
  height: 1080px;
  overflow: hidden;
  background: #061126;
}
.ws-stage .scene { position: absolute; inset: 0; opacity: 0; }
.ws-stage .scene svg { width: 100%; height: 100%; display: block; transform-origin: 50% 50%; }
.ws-stage .cap {
  position: absolute; left: 0; right: 0; top: 70px;
  text-align: center; font-size: 82px; font-weight: 650;
  letter-spacing: -.025em; text-shadow: 0 4px 30px #000a;
}
.ws-stage #end { top: 60px; font-size: 100px; }
.ws-stage #contact {
  position: absolute; left: 0; right: 0; bottom: 45px;
  display: flex; justify-content: center; gap: 70px;
  font-size: 36px; font-weight: 500;
}
.ws-stage #contact b { color: var(--sky); font-weight: 500; margin-right: 14px; }
.ws-nav {
  display: flex; gap: 10px; align-items: center; padding: 12px 16px;
  max-width: 1100px; width: 100%; margin: 0 auto;
  flex-wrap: wrap; justify-content: center;
}
.ws-nav button {
  font: inherit; font-size: 14px; color: var(--ink);
  background: #ffffff12; border: 1px solid var(--line);
  border-radius: 20px; padding: 7px 16px; cursor: pointer;
}
.ws-nav button:focus-visible, .ws-bar:focus-visible { outline: 2px solid var(--sky); outline-offset: 2px; }
.ws-bar { flex: 1 1 220px; display: flex; gap: 4px; height: 20px; align-items: center; cursor: pointer; }
.ws-bar i { flex: 1; height: 5px; border-radius: 3px; background: var(--line); overflow: hidden; }
.ws-bar u { display: block; height: 100%; width: 0; background: var(--sky); }
.ws-time { font-size: 13px; font-variant-numeric: tabular-nums; min-width: 74px; text-align: center; }
`;

export default function WebStudioPromo({ onSkip }) {
  const navigate = useNavigate();
  const wrapRef = useRef(null);
  const stageRef = useRef(null);
  const barRef = useRef(null);
  const timeRef = useRef(null);
  const playBtnRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [soundOn, setSoundOn] = useState(false);

  const stateRef = useRef({
    t: 0,
    playing: true,
    last: null,
    ac: null,
    sound: false,
    prev: -1,
  });

  useEffect(() => {
    const stage = stageRef.current;
    const wrap = wrapRef.current;
    if (!stage || !wrap) return;

    const R = (x, y, w, h, f, r = 0, extra = "") =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${extra}/>`;
    const C = (x, y, r, f, e = "") =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
    const P = (d, s, w, e = "") =>
      `<path d="${d}" stroke="${s}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
    const T = (x, y, t, s, f, e = "") =>
      `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" ${e}>${t}</text>`;

    const person = (x, y, shirt, mood, hair = "#111a30") =>
      `<g transform="translate(${x} ${y})"><g class="bob">
      ${P("M-120 330 Q-125 100 0 100 Q125 100 120 330Z", shirt, 8, `style="fill:${shirt}"`)}
      ${R(-24, 60, 48, 60, "#d99f7d", 20)}${C(0, 0, 78, "#edb992")}
      <path d="M-82 5C-95-105 70-125 84-20L78 8Q55-55-5-48Q-55-45-82 5Z" fill="${hair}"/>
      ${C(-27, 5, 7, "#17223a")}${C(27, 5, 7, "#17223a")}
      ${P(mood > 0 ? "M-27 34Q0 60 27 34" : "M-22 48Q0 30 22 48", "#8b3f38", 7)}
      ${mood < 0 ? P("M-42-20L-15-30M42-20L15-30", "#111a30", 7) : ""}</g></g>`;

    const desk = R(0, 830, 1920, 250, "#0b1833") + R(0, 830, 1920, 4, "#7cc8ff", 0, 'opacity=".45"');
    const bg = (id, glow) =>
      `<defs><radialGradient id="${id}"><stop stop-color="${glow}" stop-opacity=".34"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient></defs>${R(0, 0, 1920, 1080, "#061126")}<ellipse cx="960" cy="520" rx="1100" ry="650" fill="url(#${id})"/>`;
    const code = (x, y, n, bad) =>
      Array.from({ length: n }, (_, i) =>
        `<g class="ln">${R(x + (i % 3) * 30, y + i * 42, [260, 380, 200, 330][i % 4], 14, i === bad ? "#ff6b72" : ["#7cc8ff", "#dbe9ff", "#4d79b8"][i % 3], 7)}</g>`
      ).join("");
    const screen = (x, y, w, h, inner) =>
      R(x, y, w, h, "#22385f", 22) + R(x + 14, y + 14, w - 28, h - 28, "#081328", 12) + inner;
    const win = (x, y, w, t, f) =>
      R(x, y, w, 110, "#101f3f", 22, `stroke="${f}" stroke-width="3"`) +
      C(x + 58, y + 55, 25, f) +
      T(x + 58, y + 67, f === "#ff6b72" ? "!" : "✓", 36, "#061126", 'text-anchor="middle" font-weight="700"') +
      T(x + 105, y + 68, t, 36, "#f5f9ff");

    const scenes = [
      bg("a", "#3b78d8") + person(640, 500, "#31466f", -1) + desk +
        screen(900, 390, 700, 440, code(960, 450, 8, 4)) + R(840, 830, 820, 28, "#6c83ad", 12) +
        P("M560 690Q650 850 900 815", "#31466f", 58) + P("M720 690Q780 800 960 815", "#31466f", 58) +
        `<g class="err">${win(1340, 290, 460, "SyntaxError", "#ff6b72")}</g>` +
        `<g class="err">${win(150, 350, 370, "500 Error", "#ff6b72")}</g>` +
        `<g class="err">${R(0, 0, 1920, 1080, "#ff3348", 0, 'opacity=".09"')}</g>`,
      bg("b", "#58b7ff") + [0, 1, 2, 3].map((i) => R(120 + i * 440, 250, 380, 5, "#7cc8ff", 2, 'opacity=".3"')).join("") +
        screen(560, 290, 800, 450, code(640, 350, 8, -1) + `<g id="bug">${R(668, 512, 400, 30, "#ff6b72", 10)}</g><g id="fix">${R(668, 512, 400, 30, "#63e6b5", 10)}</g>`) +
        P("M960 740V830", "#22385f", 40) + person(380, 530, "#1f6fb5", 1) + person(1550, 530, "#dbe9ff", 1, "#4a2e25") + desk +
        P("M450 690Q600 640 690 540", "#1f6fb5", 48) +
        `<g id="lens">${C(0, 0, 70, "#7cc8ff22", 'stroke="#dbe9ff" stroke-width="14"')}${P("M50 50L125 125", "#dbe9ff", 24)}</g>` +
        `<g id="ok">${win(1260, 230, 450, "Xato tuzatildi", "#63e6b5")}</g>`,
      bg("c", "#4a9cff") + [1, 2, 3].map((i) => C(830, 500, 110 + i * 90, "none", `class="ring" stroke="#7cc8ff" stroke-width="5"`)).join("") +
        person(700, 520, "#1f6fb5", 1) + P("M790 770Q930 700 815 540", "#1f6fb5", 56) +
        R(780, 450, 62, 140, "#dbe9ff", 20, 'transform="rotate(-12 811 520)"') + desk +
        R(1230, 240, 370, 650, "#22385f", 60) + R(1246, 256, 338, 618, "#081328", 48) +
        C(1415, 430, 75, "#7cc8ff") + T(1415, 455, "M", 72, "#061126", 'text-anchor="middle" font-weight="600"') +
        T(1415, 575, "Mijoz", 48, "#f5f9ff", 'text-anchor="middle"') + T(1415, 630, "Qo‘ng‘iroq…", 32, "#7cc8ff", 'text-anchor="middle"') +
        C(1415, 765, 55, "#35d58a") + P("M1392 765l17 17 30-34", "#fff", 10),
      bg("d", "#7cc8ff") + person(470, 520, "#e8f2ff", 1) + desk +
        screen(800, 260, 860, 540,
          R(850, 310, 760, 460, "#f5f9ff", 8) + R(890, 345, 180, 24, "#0a1a3a", 8) + R(1420, 342, 150, 34, "#2488d8", 17) +
          R(890, 420, 420, 42, "#0a1a3a", 10) + R(890, 480, 330, 18, "#8ba0c0", 9) + R(890, 530, 170, 50, "#2488d8", 25) +
          `<g id="cards">${[0, 1, 2].map((i) => R(890 + i * 235, 625, 210, 110, "#cfe6fb", 16)).join("")}</g>` +
          R(850, 310, 760, 6, "#35d58a", 0, 'id="load"')
        ) +
        R(740, 800, 980, 30, "#8fa6cc", 14) + P("M400 710Q520 860 830 815", "#e8f2ff", 58) +
        `<g id="ok2">${win(1430, 230, 400, "Tez ishlaydi", "#63e6b5")}</g>`,
    ];

    const caps = [
      "Saytingizda xatolikmi?",
      "Xatoni topdik va to'g'irladik",
      "Xato tuzatildi — aloqadamiz!",
      "Sayt tayyor! · WebStudio",
    ];

    stage.innerHTML = scenes
      .map(
        (s, i) =>
          `<section class="scene"><svg viewBox="0 0 1920 1080" aria-hidden="true">${s}</svg><h2 class="cap"${i === 3 ? ' id="end"' : ""}>${caps[i]}</h2>${
            i === 3
              ? '<div id="contact"><span><b>Telegram</b>@OlimovAbdulloh2010</span><span><b>Email</b>77abosam77@gmail.com</span></div>'
              : ""
          }</section>`
      )
      .join("");

    const els = [...stage.children];
    const fills = [...barRef.current.querySelectorAll("u")];
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (v) => Math.max(0, Math.min(1, v));
    const ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
    const set = (sel, a, v) => {
      const el = stage.querySelector(sel);
      if (el) el.setAttribute(a, v);
    };

    const tone = (freq, delay = 0, dur = 0.35, vol = 0.07) => {
      const ac = stateRef.current.ac;
      if (!ac) return;
      const o = ac.createOscillator();
      const g = ac.createGain();
      const s = ac.currentTime + delay;
      o.frequency.value = freq;
      g.gain.setValueAtTime(0, s);
      g.gain.linearRampToValueAtTime(vol, s + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, s + dur);
      o.connect(g).connect(ac.destination);
      o.start(s);
      o.stop(s + dur);
    };

    const cues = [
      [0.7, () => { tone(220); tone(175, 0.16); }],
      [6.2, () => { tone(660); tone(990, 0.1, 0.5); }],
      [8.2, () => [0, 0.18, 0.6, 0.78].forEach((d) => tone(880, d, 0.16))],
      [12.9, () => [523, 659, 784, 1047].forEach((n, i) => tone(n, i * 0.09, 0.8, 0.05))],
    ];

    const render = () => {
      const t = stateRef.current.t;
      const cur = Math.floor(t / 4) % 4;
      els.forEach((el, i) => {
        const l = t - i * 4;
        const o = i === cur ? ease(l / 0.45) : i === (cur + 3) % 4 && t - cur * 4 < 0.45 ? 1 : 0;
        el.style.opacity = o;
        el.style.zIndex = i === cur ? 2 : 1;
        const k = clamp((i === cur ? l : 4) / 4);
        const z = calm ? 1 : 1.01 + 0.055 * k;
        const svgEl = el.querySelector("svg");
        if (svgEl) {
          svgEl.style.transform = `scale(${z}) translateX(${calm ? 0 : (i % 2 ? 1 : -1) * (k - 0.5) * 18}px)`;
        }
        const c = el.querySelector(".cap");
        const a = ease((l - 0.25) / 0.6);
        if (c) {
          c.style.opacity = i === cur ? a : 1;
          c.style.transform = `translateY(${i === cur ? (1 - a) * 30 : 0}px)`;
        }
        el.querySelectorAll(".bob").forEach((b) => {
          b.style.transform = calm ? "" : `translateY(${Math.sin(t * (i ? 2.5 : 7)) * (i ? 4 : 3)}px)`;
        });
        el.querySelectorAll(".ln").forEach((n, j) => {
          n.style.opacity = i === 1 || i === 0 ? clamp((l - j * 0.22) * 4) : 1;
        });
      });

      stage.querySelectorAll(".err").forEach((e, j) => {
        e.style.opacity = t > 0.7 + j * 0.55 && (j < 2 || calm || t % 1 < 0.45) ? 1 : 0;
      });
      const f = ease((t - 6.1) / 0.35);
      const m = ease((t - 4.4) / 1.4);
      set("#bug", "opacity", 1 - f);
      set("#fix", "opacity", f);
      set("#ok", "opacity", ease((t - 6.5) / 0.4));
      set("#lens", "transform", `translate(${1240 - 370 * m} ${350 + 180 * m})`);
      stage.querySelectorAll(".ring").forEach((r, j) => {
        r.style.opacity = 0.55 * (1 - ((t * 0.9 + j / 3) % 1));
      });
      set("#load", "width", 760 * ease((t - 12.2) / 0.7));
      set("#cards", "opacity", ease((t - 12.8) / 0.4));
      set("#ok2", "opacity", ease((t - 13.3) / 0.4));
      const contact = stage.querySelector("#contact");
      if (contact) contact.style.opacity = ease((t - 13) / 0.7);

      fills.forEach((u, i) => {
        u.style.width = clamp((t - i * 4) / 4) * 100 + "%";
      });
      if (timeRef.current) timeRef.current.textContent = `${Math.floor(t)} / 16 s`;
      if (barRef.current) barRef.current.setAttribute("aria-valuenow", Math.floor(t));
    };

    const fit = () => {
      if (!wrap || !stage) return;
      const scale = Math.min(wrap.clientWidth / 1920, wrap.clientHeight / 1080);
      stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
    };

    let rafId;
    const frame = (now) => {
      const st = stateRef.current;
      if (st.playing && st.last !== null) {
        st.t += Math.min((now - st.last) / 1000, 0.1);
        if (st.t >= 16) {
          st.t %= 16;
          st.prev = -1;
        }
        if (st.sound) {
          cues.forEach(([at, fn]) => {
            if (st.prev < at && st.t >= at) fn();
          });
        }
        st.prev = st.t;
      }
      st.last = now;
      render();
      rafId = requestAnimationFrame(frame);
    };

    const onKeyDown = (e) => {
      if (e.code === "Space" && e.target.tagName !== "BUTTON") {
        e.preventDefault();
        togglePlay();
      }
    };

    window.addEventListener("resize", fit);
    window.addEventListener("keydown", onKeyDown);
    fit();
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", fit);
      window.removeEventListener("keydown", onKeyDown);
      if (stateRef.current.ac) {
        stateRef.current.ac.close().catch(() => {});
      }
    };
  }, []);

  const togglePlay = () => {
    const st = stateRef.current;
    st.playing = !st.playing;
    setIsPlaying(st.playing);
    if (st.ac) st.playing && st.sound ? st.ac.resume() : st.ac.suspend();
  };

  const handleReplay = () => {
    const st = stateRef.current;
    st.t = 0;
    st.prev = -1;
    st.playing = true;
    setIsPlaying(true);
    if (st.ac && st.sound) st.ac.resume();
  };

  const handleSkip = () => {
    if (onSkip) {
      onSkip();
    } else {
      navigate("/");
    }
  };

  const handleSound = () => {
    const st = stateRef.current;
    st.sound = !st.sound;
    try {
      st.ac = st.ac || new (window.AudioContext || window.webkitAudioContext)();
      st.sound && st.playing ? st.ac.resume() : st.ac.suspend();
    } catch {
      st.sound = false;
    }
    setSoundOn(st.sound);
  };

  const handleBarClick = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nextT = Math.max(0, Math.min(15.99, ((e.clientX - r.left) / r.width) * 16));
    stateRef.current.t = nextT;
    stateRef.current.prev = nextT;
  };

  return (
    <div className="ws-promo-root">
      <style>{styles}</style>
      <div className="ws-wrap" ref={wrapRef}>
        <div className="ws-stage" ref={stageRef} />
      </div>
      <nav className="ws-nav">
        <button ref={playBtnRef} onClick={togglePlay}>
          {isPlaying ? "Pauza" : "Ijro"}
        </button>
        <button onClick={handleReplay}>Qayta</button>
        <button onClick={handleSkip}>Skip</button>
        <div
          className="ws-bar"
          ref={barRef}
          role="slider"
          tabIndex={0}
          aria-label="Video vaqti"
          aria-valuemin="0"
          aria-valuemax="16"
          onClick={handleBarClick}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") stateRef.current.t = Math.min(15.99, stateRef.current.t + 1);
            if (e.key === "ArrowLeft") stateRef.current.t = Math.max(0, stateRef.current.t - 1);
          }}
        >
          <i><u /></i><i><u /></i><i><u /></i><i><u /></i>
        </div>
        <span className="ws-time" ref={timeRef}>0 / 16 s</span>
        <button onClick={handleSound} aria-pressed={soundOn}>
          {soundOn ? "Ovoz: yoniq" : "Ovoz: o‘chiq"}
        </button>
      </nav>
    </div>
  );
}