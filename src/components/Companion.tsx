import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle, X, Send, Volume2, VolumeX, Mic, MicOff, Sparkles } from "lucide-react";

type ChatMessage = { role: "buddy" | "visitor"; text: string };
type SpeechRecognitionInstance = {
  lang: string; interimResults: boolean; continuous: boolean;
  onresult: ((event: any) => void) | null; onerror: ((event: any) => void) | null;
  onend: (() => void) | null; start: () => void; stop: () => void;
};

function ThreeBuddy({ onReady }: { onReady: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let disposed = false, renderer: any, frame = 0, cleanup = () => {};
    const mount = async () => {
      try {
        // @ts-expect-error Three.js is loaded from the ESM CDN at runtime.
        const THREE: any = await import(/* @vite-ignore */ "https://esm.sh/three@0.181.2");
        if (disposed || !host.current) return;
        const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(34, 1, .1, 100);
        camera.position.set(0, 0, 5.4);
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.setClearColor(0, 0);
        host.current.appendChild(renderer.domElement);
        scene.add(new THREE.HemisphereLight(0xfff4df, 0x6e4936, 2.2));
        const key = new THREE.DirectionalLight(0xffffff, 3.2); key.position.set(-3, 4, 5); scene.add(key);
        const rim = new THREE.PointLight(0xd98258, 2.2, 10); rim.position.set(3, 1, 3); scene.add(rim);
        const buddy = new THREE.Group(); scene.add(buddy);
        const clay = new THREE.MeshStandardMaterial({ color: 0xc66a42, roughness: .42 });
        const cream = new THREE.MeshStandardMaterial({ color: 0xffe7c8, roughness: .56 });
        const dark = new THREE.MeshStandardMaterial({ color: 0x29271f, roughness: .35 });
        const body = new THREE.Mesh(new THREE.SphereGeometry(.76, 48, 48), clay); body.scale.set(.82, 1.02, .66); body.position.y = -.12; buddy.add(body);
        const belly = new THREE.Mesh(new THREE.SphereGeometry(.48, 40, 40), cream); belly.scale.set(.9, .78, .22); belly.position.set(0, -.26, .52); buddy.add(belly);
        const ear = new THREE.Mesh(new THREE.SphereGeometry(.2, 28, 28), clay); ear.scale.set(.65, 1.18, .62); ear.position.set(-.51, .49, -.02); buddy.add(ear);
        const ear2 = ear.clone(); ear2.position.x = .51; buddy.add(ear2);
        const eye = new THREE.Mesh(new THREE.SphereGeometry(.105, 24, 24), dark); eye.position.set(-.22, .16, .61); buddy.add(eye);
        const eye2 = eye.clone(); eye2.position.x = .22; buddy.add(eye2);
        const antenna = new THREE.Mesh(new THREE.CapsuleGeometry(.035, .28, 5, 12), clay); antenna.position.set(0, .88, -.02); buddy.add(antenna);
        const tip = new THREE.Mesh(new THREE.SphereGeometry(.12, 24, 24), cream); tip.position.set(-.035, 1.08, -.02); buddy.add(tip);
        const arms = new THREE.Mesh(new THREE.CapsuleGeometry(.095, .25, 5, 16), clay); arms.position.set(-.67, -.23, .05); arms.rotation.z = -.72; buddy.add(arms);
        const arm2 = arms.clone(); arm2.position.x = .67; arm2.rotation.z = .72; buddy.add(arm2);
        const foot = new THREE.Mesh(new THREE.SphereGeometry(.19, 24, 24), cream); foot.scale.set(1.15, .7, 1); foot.position.set(-.28, -.79, .16); buddy.add(foot);
        const foot2 = foot.clone(); foot2.position.x = .28; buddy.add(foot2);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.02, .012, 8, 100), new THREE.MeshBasicMaterial({ color: 0xc66a42, transparent: true, opacity: .55 })); ring.rotation.x = 1.18; ring.position.y = -.12; buddy.add(ring);
        let tx = 0, ty = 0;
        const pointer = (e: PointerEvent) => { tx = (e.clientX / innerWidth - .5) * .34; ty = (e.clientY / innerHeight - .5) * .2; };
        window.addEventListener("pointermove", pointer, { passive: true });
        const resize = () => { if (!host.current) return; const w = host.current.clientWidth || 200, h = host.current.clientHeight || 200; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); };
        const observer = new ResizeObserver(resize); observer.observe(host.current); resize();
        const clock = new THREE.Clock();
        const animate = () => { if (disposed) return; frame = requestAnimationFrame(animate); const t = clock.getElapsedTime(); buddy.position.y = Math.sin(t * 1.65) * .075; buddy.rotation.y += (tx - buddy.rotation.y) * .035; buddy.rotation.x += (-ty - buddy.rotation.x) * .035; buddy.rotation.z = Math.sin(t * .8) * .035; ring.rotation.z = t * .16; const blink = Math.pow(Math.max(0, Math.sin(t * .8 - 1.2)), 32); eye.scale.y = eye2.scale.y = 1 - blink * .88; renderer.render(scene, camera); };
        animate();
        cleanup = () => { window.removeEventListener("pointermove", pointer); observer.disconnect(); cancelAnimationFrame(frame); renderer?.dispose(); renderer?.domElement?.remove(); scene.traverse((o: any) => { o.geometry?.dispose?.(); o.material?.dispose?.(); }); };
        onReady();
      } catch (e) { console.warn("3D companion fallback active", e); }
    };
    mount(); return () => { disposed = true; cleanup(); };
  }, [onReady]);
  return <div className="buddy-canvas" ref={host} aria-label="Animated 3D companion" />;
}

const knowledge = [
  { keys: ["agentichub", "agentic hub"], answer: "AgenticHub is Raza’s final-year project: a natural-language platform for building and managing AI agents and workflows. Its stack includes React, FastAPI, LangGraph, LangChain, Composio and MongoDB." },
  { keys: ["skill", "technology", "tech stack", "know"], answer: "Raza works across backend engineering, React and Next.js, Python, Node.js, databases, Docker, machine learning, LangChain, LangGraph, RAG and agentic AI." },
  { keys: ["experience", "10pearls", "intern"], answer: "Raza completed a Data Science Internship at 10Pearls, working on end-to-end ML pipelines, Hopsworks, serverless inference and CI/CD. He also trained as a Backend Engineer at 360XpertSolutions." },
  { keys: ["project", "work", "portfolio"], answer: "Explore the Work section for AgenticHub, RAG & Agentic RAG Document Chat, Pearls AQI Predictor, Disaster Prediction System, Push Notification System, Google Forms automation and CHARSE." },
  { keys: ["education", "cgpa", "university"], answer: "Raza completed a BS in Computer Science at Iqra University with a 3.86 out of 4.00 CGPA." },
  { keys: ["contact", "email", "hire", "reach"], answer: "You can reach Raza at muhammadraza3009@gmail.com, or use the LinkedIn and GitHub links in the Contact section." },
  { keys: ["resume", "cv"], answer: "You can view or download Raza’s CV using the Resume link in the navigation or the résumé panel near the Education section." }
];
function replyTo(message: string) {
  const q = message.toLowerCase();
  const match = knowledge.find(item => item.keys.some(key => q.includes(key)));
  return match?.answer ?? "I’m still learning that one! Try asking about Raza’s projects, skills, experience, education, AgenticHub or how to contact him.";
}

export default function Companion() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([{ role: "buddy", text: "Hey! I’m Raza’s build buddy. Ask me about his projects, skills or experience. You can type or use your microphone." }]);
  const [draft, setDraft] = useState("");
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const recognition = useRef<SpeechRecognitionInstance | null>(null);
  const markReady = useCallback(() => setReady(true), []);
  const send = useCallback((raw: string) => {
    const text = raw.trim(); if (!text) return;
    const answer = replyTo(text);
    setMessages(prev => [...prev, { role: "visitor", text }, { role: "buddy", text: answer }]);
    setDraft("");
    if (voiceOn && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(answer);
      utterance.rate = .98; utterance.pitch = 1.08;
      utterance.onstart = () => setSpeaking(true); utterance.onend = () => setSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  }, [voiceOn]);
  const submit = (e: FormEvent) => { e.preventDefault(); send(draft); };
  const toggleMic = () => {
    if (listening) { recognition.current?.stop(); setListening(false); return; }
    const SpeechAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechAPI) { setMessages(prev => [...prev, { role: "buddy", text: "Voice input is not supported in this browser. Try Chrome or type your message instead." }]); return; }
    const instance: SpeechRecognitionInstance = new SpeechAPI();
    instance.lang = "en-US"; instance.interimResults = false; instance.continuous = false;
    instance.onresult = (event: any) => { const transcript = event.results?.[0]?.[0]?.transcript ?? ""; if (transcript) send(transcript); };
    instance.onerror = () => setListening(false);
    instance.onend = () => setListening(false);
    recognition.current = instance; setListening(true); instance.start();
  };
  useEffect(() => () => { recognition.current?.stop(); if ("speechSynthesis" in window) window.speechSynthesis.cancel(); }, []);
  return <div className="companion-widget">
    <div className="companion-label">{open ? "YOUR BUILD BUDDY" : "TALK TO MY BUDDY"}</div>
    <div className="companion-character"><ThreeBuddy onReady={markReady} />{!ready && <div className="buddy-fallback"><span className="buddy-eye left" /><span className="buddy-eye right" /><span className="buddy-mouth" /><i /></div>}</div>
    {open && <section className="buddy-chat" aria-label="Chat with Raza's companion">
      <header className="buddy-chat-head"><span className="buddy-avatar"><Sparkles size={15}/></span><div><b>Raza’s build buddy</b><small><i/> Here to help you explore</small></div><button onClick={() => setOpen(false)} aria-label="Close chat"><X size={17}/></button></header>
      <div className="buddy-chat-messages" aria-live="polite">{messages.map((m, i) => <div className={m.role === "visitor" ? "buddy-message visitor" : "buddy-message"} key={i}>{m.text}</div>)}</div>
      <form className="buddy-chat-form" onSubmit={submit}><button type="button" className={listening ? "buddy-tool active" : "buddy-tool"} onClick={toggleMic} aria-label={listening ? "Stop listening" : "Speak"}>{listening ? <MicOff size={17}/> : <Mic size={17}/>}</button><input value={draft} onChange={e => setDraft(e.target.value)} placeholder={listening ? "Listening…" : "Ask me anything…"} aria-label="Message the companion"/><button className="buddy-send" type="submit" aria-label="Send message" disabled={!draft.trim()}><Send size={16}/></button></form>
      <footer className="buddy-chat-foot"><span>{listening ? "LISTENING TO YOU" : speaking ? "SPEAKING…" : "VOICE CHAT READY"}</span><button onClick={() => { if (speaking) window.speechSynthesis.cancel(); setVoiceOn(!voiceOn); }} aria-label={voiceOn ? "Mute voice replies" : "Enable voice replies"}>{voiceOn ? <Volume2 size={14}/> : <VolumeX size={14}/>} {voiceOn ? "Voice on" : "Voice off"}</button></footer>
    </section>}
    <button className="companion-toggle" onClick={() => setOpen(v => !v)} aria-label={open ? "Close build buddy" : "Chat with build buddy"}>{open ? <X size={17}/> : <MessageCircle size={17}/>}</button>
  </div>;
}
