import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { createClient } from "@supabase/supabase-js";
import "./style.css";

const POINTS = [
  { name:"Sol çit at", kind:"AT", x:987, y:871, min:11, px:.125, py:.275 },
  { name:"Sol çit", kind:"DISPATCH", x:1012, y:921, min:4, px:.222, py:.425 },
  { name:"BF monu at", kind:"AT", x:1017, y:981, min:9, px:.365, py:.475 },
  { name:"BF gate at", kind:"AT", x:1001, y:1038, min:11, px:.575, py:.480 },
  { name:"BF gate dispatch", kind:"DISPATCH", x:996, y:1045, min:6, px:.675, py:.385 },
  { name:"Orta çit", kind:"DISPATCH", x:1046, y:1007, min:4, px:.455, py:.665 },
  { name:"Karus giriş", kind:"DISPATCH", x:1101, y:991, min:6, px:.355, py:.875 },
  { name:"Ağaç altı", kind:"DISPATCH", x:972, y:1105, min:4, px:.745, py:.195 },
  { name:"Karus felo tepe", kind:"DISPATCH", x:1045, y:1080, min:6, px:.700, py:.770 },
  { name:"Sağ çit at", kind:"AT", x:1039, y:1100, min:9, px:.820, py:.695 }
];
const BOWL_POINTS = [
  "Human bahçe pride",
  "Human giriş pride",
  "Sol çit pride",
  "Sağ çit pride",
  "Karus bahçe pride",
  "Karus giriş pride"
];
const MONU = { px:.465, py:.435 };
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = SUPABASE_URL && SUPABASE_ANON ? createClient(SUPABASE_URL, SUPABASE_ANON) : null;
const freshState = () => Object.fromEntries([...POINTS.map(p => p.name), ...BOWL_POINTS].map(name => [name, null]));
const fmt = n => { const s=Math.max(0,Math.ceil(n)); return `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`; };
const validRoom = s => /^[A-Z0-9-]{4,24}$/.test(s);

function App(){
  const [roomInput,setRoomInput] = useState("");
  const [room,setRoom] = useState("");
  const [mode,setMode] = useState("map");
  const [bowlMode,setBowlMode] = useState(false);
  const [mute,setMute] = useState(false);
  const [voiceVolume,setVoiceVolume] = useState(() => {
    const saved=Number(localStorage.getItem("saha-voice-volume"));
    return Number.isFinite(saved) && saved>=0 && saved<=1 ? saved : 0.8;
  });
  const [darkMode,setDarkMode] = useState(() => localStorage.getItem("saha-dark-mode") === "true");
  const [state,setState] = useState(freshState);
  const [now,setNow] = useState(Date.now());
