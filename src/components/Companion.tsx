import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle, X, Send, Volume2, VolumeX, Mic, MicOff, Sparkles } from "lucide-react";

type ChatMessage = { role: "buddy" | "visitor"; text: string };
type SpeechRecognitionInstance = {
  lang: string; interimResults: boolean; continuous: boolean;
  onresult: ((event: any) => void) | null; onerror: (() => void) | null;
  onend: (() => void) | null; start: () => void; stop: () => void;
};

function ThreeBuddy({ onReady, onActivate }: { onReady: () => void; onActivate: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let disposed = false;
    let renderer: any;
    let frame = 0;
    let cleanup = () => {};
    const mount = async () => {
      try {
        const THREE: any = (window as any).THREE;
        if (!THREE) throw new Error("Three.js library did not load");
        if (disposed || !host.current) return;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, 1, .1, 100);
        camera.position.set(0, .05, 6.1);
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.setClearColor(0x000000, 0);
        renderer.domElement.setAttribute("aria-hidden", "true");
        renderer.domElement.style.pointerEvents = "none";
        host.current.appendChild(renderer.domElement);
        scene.add(new THREE.HemisphereLight(0xfff2df, 0x78452b, 2.5));
        const key = new THREE.DirectionalLight(0xffffff, 3.5); key.position.set(-3, 5, 6); scene.add(key);
        const rim = new THREE.PointLight(0xffa05c, 2.1, 12); rim.position.set(3, 1, 3); scene.add(rim);

        const buddy = new THREE.Group(); scene.add(buddy);
        const orange = new THREE.MeshStandardMaterial({ color: 0xf07816, roughness: .38 });
        const orangeShade = new THREE.MeshStandardMaterial({ color: 0xd65b0b, roughness: .48 });
        const cream = new THREE.MeshStandardMaterial({ color: 0xffe8cc, roughness: .68 });
        const eyeWhite = new THREE.MeshStandardMaterial({ color: 0xfffbf2, roughness: .2 });
        const iris = new THREE.MeshStandardMaterial({ color: 0x176d68, roughness: .24 });
        const pupil = new THREE.MeshStandardMaterial({ color: 0x171b18, roughness: .16 });
        const shine = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const mouthMat = new THREE.MeshStandardMaterial({ color: 0x51251b, roughness: .5 });

        const addSphere = (parent: any, material: any, pos: number[], scale: number[]) => {
          const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 32), material);
          mesh.position.set(pos[0], pos[1], pos[2]); mesh.scale.set(scale[0], scale[1], scale[2]); parent.add(mesh); return mesh;
        };
        const body = addSphere(buddy, orange, [0, -.02, 0], [.88, 1.13, .69]);
        addSphere(buddy, cream, [0, -.39, .59], [.59, .52, .17]);
        addSphere(buddy, orangeShade, [0, -.88, -.02], [.48, .16, .4]);
        const head = new THREE.Group(); head.position.set(0, .38, .02); buddy.add(head);
        addSphere(head, orangeShade, [-.83, .02, -.01], [.31, .4, .19]);
        addSphere(head, orangeShade, [.83, .02, -.01], [.31, .4, .19]);
        addSphere(head, cream, [-.84, .02, .15], [.19, .27, .07]);
        addSphere(head, cream, [.84, .02, .15], [.19, .27, .07]);
        addSphere(head, orange, [0, .12, .36], [.72, .66, .43]);
        const eyeL = addSphere(head, eyeWhite, [-.29, .02, .735], [.19, .23, .09]);
        const eyeR = addSphere(head, eyeWhite, [.29, .02, .735], [.19, .23, .09]);
        addSphere(head, iris, [-.27, -.015, .81], [.105, .135, .045]);
        addSphere(head, iris, [.31, -.015, .81], [.105, .135, .045]);
        addSphere(head, pupil, [-.26, -.025, .847], [.065, .09, .025]);
        addSphere(head, pupil, [.32, -.025, .847], [.065, .09, .025]);
        addSphere(head, shine, [-.29, .045, .871], [.027, .035, .012]);
        addSphere(head, shine, [.29, .045, .871], [.027, .035, .012]);
        addSphere(head, orangeShade, [0, -.17, .79], [.085, .055, .04]);
        const smileCurve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-.16,-.29,.78),new THREE.Vector3(0,-.43,.82),new THREE.Vector3(.16,-.29,.78));
        const smile = new THREE.Mesh(new THREE.TubeGeometry(smileCurve, 24, .025, 8, false), mouthMat); head.add(smile);
        addSphere(head, mouthMat, [0, -.345, .785], [.16, .065, .025]);
        const browsMat = new THREE.MeshStandardMaterial({color:0x8e3d1d,roughness:.6});
        const browL = new THREE.Mesh(new THREE.CapsuleGeometry(.025,.18,4,10),browsMat); browL.position.set(-.29,.32,.78); browL.rotation.z=.45; head.add(browL);
        const browR = browL.clone(); browR.position.x=.29; browR.rotation.z=-.45; head.add(browR);

        const armL = new THREE.Group(); armL.position.set(-.73,-.27,.05); buddy.add(armL);
        const armMesh = new THREE.Mesh(new THREE.CapsuleGeometry(.13,.36,8,18),orange); armMesh.rotation.z=.45; armMesh.position.set(-.04,-.05,0); armL.add(armMesh);
        addSphere(armL, cream, [-.11,-.29,.02], [.16,.16,.14]);
        const armR = new THREE.Group(); armR.position.set(.73,-.23,.05); buddy.add(armR);
        const arm2 = new THREE.Mesh(new THREE.CapsuleGeometry(.13,.36,8,18),orange); arm2.rotation.z=-.45; arm2.position.set(.04,-.05,0); armR.add(arm2);
        addSphere(armR, cream, [.11,-.29,.02], [.16,.16,.14]);
        addSphere(buddy, orangeShade, [-.36,-1.02,.02], [.25,.3,.3]);
        addSphere(buddy, orangeShade, [.36,-1.02,.02], [.25,.3,.3]);
        addSphere(buddy, cream, [-.36,-1.14,.19], [.2,.12,.22]);
        addSphere(buddy, cream, [.36,-1.14,.19], [.2,.12,.22]);

        let tx = 0, ty = 0;
        const pointer = (event: PointerEvent) => { const rect = host.current?.getBoundingClientRect(); if (!rect) return; tx = ((event.clientX - rect.left) / rect.width - .5) * .22; ty = ((event.clientY - rect.top) / rect.height - .5) * .12; };
        const resize = () => { if (!host.current || !renderer) return; const w = Math.max(host.current.clientWidth, 1); const h = Math.max(host.current.clientHeight, 1); renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix(); };
        window.addEventListener("pointermove",pointer,{passive:true});
        const observer = new ResizeObserver(resize); observer.observe(host.current); resize();
        const clock = new THREE.Clock();
        const animate = () => {
          if (disposed) return;
          frame = requestAnimationFrame(animate);
          const t=clock.getElapsedTime();
          buddy.position.y=Math.sin(t*1.8)*.045;
          buddy.rotation.y+=(tx-buddy.rotation.y)*.035;
          buddy.rotation.x+=(-ty-buddy.rotation.x)*.035;
          body.scale.y=1.13+Math.sin(t*1.8)*.012;
          head.rotation.z=Math.sin(t*1.15)*.018;
          armR.rotation.z=.12+Math.sin(t*2.4)*.045;
          armL.rotation.z=-.45+Math.sin(t*3.1)*.28;
          const blink=Math.pow(Math.max(0,Math.sin(t*.72-1.1)),34);
          eyeL.scale.y=.23*(1-blink*.9); eyeR.scale.y=.23*(1-blink*.9);
          renderer.render(scene,camera);
        };
        animate();
        cleanup=()=>{window.removeEventListener("pointermove",pointer);observer.disconnect();cancelAnimationFrame(frame);scene.traverse((o:any)=>{o.geometry?.dispose?.();if(Array.isArray(o.material))o.material.forEach((m:any)=>m.dispose?.());else o.material?.dispose?.();});renderer?.dispose();renderer?.domElement?.remove();};
        onReady();
      } catch(error) { console.warn("3D buddy could not initialize; using illustrated fallback.",error); }
    };
    mount();
    return ()=>{disposed=true;cleanup();};
  },[onReady]);
  return <div className="buddy-canvas" ref={host} role="img" aria-label="Cute animated orange 3D companion" onClick={onActivate}/>;
}

const knowledge = [
  { keys:["agentichub","agentic hub"], answer:"AgenticHub is Raza’s final-year project: a natural-language platform for building and managing AI agents and workflows. Its stack includes React, FastAPI, LangGraph, LangChain, Composio and MongoDB." },
  { keys:["skill","technology","tech stack","know"], answer:"Raza works across backend engineering, React and Next.js, Python, Node.js, databases, Docker, machine learning, LangChain, LangGraph, RAG and agentic AI." },
  { keys:["experience","10pearls","intern"], answer:"Raza completed a Data Science Internship at 10Pearls, working on end-to-end ML pipelines, Hopsworks, serverless inference and CI/CD. He also trained as a Backend Engineer at 360XpertSolutions." },
  { keys:["project","work","portfolio"], answer:"Explore the Work section for AgenticHub, RAG & Agentic RAG Document Chat, Pearls AQI Predictor, Disaster Prediction System, Push Notification System, Google Forms automation and CHARSE." },
  { keys:["education","cgpa","university"], answer:"Raza completed a BS in Computer Science at Iqra University with a 3.86 out of 4.00 CGPA." },
  { keys:["contact","email","hire","reach"], answer:"You can reach Raza at muhammadraza3009@gmail.com, or use the LinkedIn and GitHub links in the Contact section." },
  { keys:["resume","cv"], answer:"You can view or download Raza’s CV using the Resume link in the navigation or the résumé panel near the Education section." }
];
function replyTo(message:string){const q=message.toLowerCase();return knowledge.find(item=>item.keys.some(key=>q.includes(key)))?.answer??"I’m still learning that one! Try asking about Raza’s projects, skills, experience, education, AgenticHub or how to contact him.";}

export default function Companion(){
  const [open,setOpen]=useState(false),[ready,setReady]=useState(false);
  const [messages,setMessages]=useState<ChatMessage[]>([{role:"buddy",text:"Hey! I’m Raza’s build buddy. Ask me about his projects, skills or experience. You can type or use your microphone."}]);
  const [draft,setDraft]=useState(""),[speaking,setSpeaking]=useState(false),[listening,setListening]=useState(false),[voiceOn,setVoiceOn]=useState(true);
  const recognition=useRef<SpeechRecognitionInstance|null>(null);
  const chatRef=useRef<HTMLElement|null>(null);
  const messagesRef=useRef<HTMLDivElement|null>(null);
  useEffect(()=>{if(!open)return;const previous=document.activeElement as HTMLElement|null;const focusTimer=window.setTimeout(()=>chatRef.current?.querySelector<HTMLInputElement>("input")?.focus(),50);const onKeyDown=(event:KeyboardEvent)=>{if(event.key==="Escape"){event.preventDefault();setOpen(false);}};window.addEventListener("keydown",onKeyDown);return()=>{window.clearTimeout(focusTimer);window.removeEventListener("keydown",onKeyDown);previous?.focus?.();};},[open]);
  useEffect(()=>{if(open&&messagesRef.current)messagesRef.current.scrollTop=messagesRef.current.scrollHeight;},[messages,open]);
  const markReady=useCallback(()=>setReady(true),[]);
  const send=useCallback((raw:string)=>{const text=raw.trim();if(!text)return;const answer=replyTo(text);setMessages(prev=>[...prev,{role:"visitor",text},{role:"buddy",text:answer}]);setDraft("");if(voiceOn&&"speechSynthesis"in window){window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(answer);utterance.rate=.98;utterance.pitch=1.08;utterance.onstart=()=>setSpeaking(true);utterance.onend=()=>setSpeaking(false);window.speechSynthesis.speak(utterance);}},[voiceOn]);
  const submit=(event:FormEvent)=>{event.preventDefault();send(draft);};
  const toggleMic=()=>{if(listening){recognition.current?.stop();setListening(false);return;}const SpeechAPI=(window as any).SpeechRecognition||(window as any).webkitSpeechRecognition;if(!SpeechAPI){setMessages(prev=>[...prev,{role:"buddy",text:"Voice input is not supported in this browser. Try Chrome or type your message instead."}]);return;}const instance:SpeechRecognitionInstance=new SpeechAPI();instance.lang="en-US";instance.interimResults=false;instance.continuous=false;instance.onresult=(event:any)=>{const transcript=event.results?.[0]?.[0]?.transcript??"";if(transcript)send(transcript);};instance.onerror=()=>setListening(false);instance.onend=()=>setListening(false);recognition.current=instance;setListening(true);instance.start();};
  useEffect(()=>()=>{recognition.current?.stop();if("speechSynthesis"in window)window.speechSynthesis.cancel();},[]);
  return <div className="companion-widget">
    <div className="companion-label">{open?"YOUR BUILD BUDDY":"TALK TO MY BUDDY"}</div>
    <button type="button" className="companion-character" onClick={()=>setOpen(value=>!value)} aria-label="Open chat with the orange companion">
      <ThreeBuddy onReady={markReady} onActivate={()=>setOpen(true)}/>
      {!ready&&<div className="buddy-fallback" aria-hidden="true"><span className="buddy-eye left"/><span className="buddy-eye right"/><span className="buddy-mouth"/><i/></div>}
    </button>
    {open&&<section ref={chatRef} className="buddy-chat" role="dialog" aria-modal="false" aria-label="Chat with Raza companion">
      <header className="buddy-chat-head"><span className="buddy-avatar"><Sparkles size={15}/></span><div><b>Raza’s build buddy</b><small><i/> Here to help you explore</small></div><button type="button" onClick={()=>setOpen(false)} aria-label="Close chat"><X size={17}/></button></header>
      <div ref={messagesRef} className="buddy-chat-messages" aria-live="polite">{messages.map((message,index)=><div className={message.role==="visitor"?"buddy-message visitor":"buddy-message"} key={index}>{message.text}</div>)}</div>
      <form className="buddy-chat-form" onSubmit={submit}><button type="button" className={listening?"buddy-tool active":"buddy-tool"} onClick={toggleMic} aria-label={listening?"Stop listening":"Speak"}>{listening?<MicOff size={17}/>:<Mic size={17}/>}</button><input value={draft} onChange={event=>setDraft(event.target.value)} placeholder={listening?"Listening…":"Ask me anything…"} aria-label="Message the companion"/><button className="buddy-send" type="submit" aria-label="Send message" disabled={!draft.trim()}><Send size={16}/></button></form>
      <footer className="buddy-chat-foot"><span>{listening?"LISTENING TO YOU":speaking?"SPEAKING…":"VOICE CHAT READY"}</span><button type="button" onClick={()=>{if(speaking)window.speechSynthesis.cancel();setVoiceOn(value=>!value);}} aria-label={voiceOn?"Mute voice replies":"Enable voice replies"}>{voiceOn?<Volume2 size={14}/>:<VolumeX size={14}/>} {voiceOn?"Voice on":"Voice off"}</button></footer>
    </section>}
    <button type="button" className="companion-toggle" onClick={()=>setOpen(value=>!value)} aria-label={open?"Close build buddy":"Chat with build buddy"}>{open?<X size={17}/>:<MessageCircle size={17}/>}</button>
  </div>;
}