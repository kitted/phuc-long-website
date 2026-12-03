"use client";

import { Facebook, MessageCircle, Phone, Shrink } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { SIZE, actionOffsets, compactTray, isDrag, keepInView, type Bounds, type Point } from "./contactDialGeometry";
import styles from "./FloatingContact.module.css";

const channels = [
  { name: "Nhắn Zalo Phúc Long", href: "https://zalo.me/0939449861", icon: <img src="/zalo.png" alt="" width="32" height="32" /> },
  { name: "Facebook Phúc Long", href: "https://www.facebook.com/daunhotphutungPHUCLONG", icon: <Facebook size={24} /> },
  { name: "Gọi 0939 449 861", href: "tel:0939449861", icon: <Phone size={23} /> },
];

function viewport(): Bounds {
  const v = window.visualViewport;
  return { left: v?.offsetLeft ?? 0, top: v?.offsetTop ?? 0,
    width: v?.width ?? document.documentElement.clientWidth,
    height: v?.height ?? document.documentElement.clientHeight };
}

type Gesture = { id: number; start: Point; origin: Point; dragged: boolean };
const initialOffsets = channels.map((_, i) => ({ x: 0, y: -(channels.length - i) * (SIZE + 8) }));

export default function FloatingContact() {
  const [bounds, setBounds] = useState<Bounds | null>(null);
  const [position, setPosition] = useState<Point | null>(null);
  const [folded, setFolded] = useState(false);
  const gesture = useRef<Gesture | null>(null);
  const blockClick = useRef(false);
  const dial = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => setBounds(viewport());
    const release = () => {
      if (gesture.current) blockClick.current = true;
      gesture.current = null;
      setFolded(false);
    };
    const onVisibility = () => { if (document.hidden) release(); };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("blur", release);
    document.addEventListener("visibilitychange", onVisibility);
    const visual = window.visualViewport;
    visual?.addEventListener("resize", update);
    visual?.addEventListener("scroll", update);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("blur", release);
      document.removeEventListener("visibilitychange", onVisibility);
      visual?.removeEventListener("resize", update);
      visual?.removeEventListener("scroll", update);
    };
  }, []);

  const point = bounds && keepInView(position, bounds);
  const slots = bounds && point ? actionOffsets(point, bounds).reverse() : initialOffsets;
  const tray = bounds && point && slots.length < channels.length ? compactTray(point, bounds) : undefined;

  function start(e: PointerEvent<HTMLAnchorElement | HTMLButtonElement>, hold = false) {
    if (!e.isPrimary || e.button !== 0 || gesture.current) return;
    const rect = (hold ? dial.current! : e.currentTarget).getBoundingClientRect();
    gesture.current = { id: e.pointerId, start: { x: e.clientX, y: e.clientY },
      origin: { x: rect.left, y: rect.top }, dragged: false };
    blockClick.current = hold;
    // Capture on the link (not its parent) so an ordinary tap retains native navigation.
    e.currentTarget.setPointerCapture(e.pointerId);
    if (hold) setFolded(true);
  }

  function move(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || e.pointerId !== g.id) return;
    const dx = e.clientX - g.start.x, dy = e.clientY - g.start.y;
    if (!g.dragged && !isDrag(dx, dy)) return;
    g.dragged = true;
    blockClick.current = true;
    setFolded(true);
    setPosition(keepInView({ x: g.origin.x + dx, y: g.origin.y + dy }, viewport()));
  }
  function release(e: PointerEvent<HTMLDivElement>, cancelled = false) {
    if (gesture.current?.id !== e.pointerId) return;
    if (!cancelled) move(e);
    else blockClick.current = true;
    gesture.current = null;
    setFolded(false);
  }

  function link(i: number) {
    const c = channels[i];
    const shift = slots[i] ?? { x: 0, y: 0 };
    return <a key={c.href} href={c.href} title={c.name} aria-label={c.name}
      className={styles.channel} data-channel={i} draggable={false}
      style={{ "--shift-x": shift.x + "px", "--shift-y": shift.y + "px" } as CSSProperties}
      onPointerDown={e => start(e)}
      {...(!c.href.startsWith("tel:") && { target: "_blank", rel: "noopener noreferrer" })}>
      {c.icon}
    </a>;
  }
  return <div ref={dial} className={styles.dial} role="group" aria-label="Liên hệ Phúc Long"
    data-folded={folded} style={{ width: SIZE, height: SIZE,
      ...(point && { inset: "0 auto auto 0", transform: `translate3d(${point.x}px,${point.y}px,0)` }),
    }}
    onPointerMove={move} onPointerUp={e => release(e)}
    onPointerCancel={e => release(e, true)} onLostPointerCapture={e => release(e, true)}
    onDragStart={e => e.preventDefault()}
    onClickCapture={e => {
      if (blockClick.current && e.detail !== 0) { e.preventDefault(); e.stopPropagation(); }
    }}>
    <div style={tray} className={tray ? styles.tray : undefined}>{channels.map((_, i) => link(i))}</div>
    <button type="button" className={styles.hold} aria-label="Giữ để thu gọn, thả để mở lại"
      onPointerDown={e => start(e, true)}
      onKeyDown={e => {
        if (e.key === " " || e.key === "Enter") { e.preventDefault(); setFolded(true); }
      }}
      onKeyUp={e => {
        if (e.key === " " || e.key === "Enter") { e.preventDefault(); setFolded(false); }
      }} onBlur={() => { if (!gesture.current) setFolded(false); }}>
      <Shrink size={23} strokeWidth={2} aria-hidden="true" />
    </button>
    <span className={styles.bubble} aria-hidden="true"><MessageCircle size={26}/></span>
  </div>;
}
