import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence } from 'framer-motion';

// --- Types & Constants ---
type AppState = 'INTRO' | 'QUIZ' | 'ANALYZING' | 'RESULTS' | 'SITE';

const WHATSAPP_URL = "https://api.whatsapp.com/send/?phone=5547996573446&text&type=phone_number&app_absent=0&utm_source=ig";
const INSTAGRAM_URL = "https://www.instagram.com/gabiniehueshof/";

const EXPERT_PHOTOS = [
  "https://i.imgur.com/hLJ9SWq.png", // Main
  "https://i.imgur.com/87uwe8c.png", // Authority
  "https://i.imgur.com/5QJG962.png"  // BTS
];

const GALLERY_IMAGES = [
  "https://i.imgur.com/SVoCZau.png", "https://i.imgur.com/aUyo7qS.png",
  "https://i.imgur.com/fZpXXfq.png", "https://i.imgur.com/dX3jaeE.png",
  "https://i.imgur.com/THv1ZTj.png", "https://i.imgur.com/Y5XF8Bs.png",
  "https://i.imgur.com/qIuF0M1.png", "https://i.imgur.com/L7OBGhg.png",
  "https://i.imgur.com/4jiXF2o.png", "https://i.imgur.com/etJ0JkM.png",
  "https://i.imgur.com/rIcnq6d.png", "https://i.imgur.com/AOuY2L7.png",
  "https://i.imgur.com/xZCxsnD.png", "https://i.imgur.com/PmNKJae.png"
];

const FACIAL_GALLERY = [
  "https://i.imgur.com/vYUKDC1.png", "https://i.imgur.com/feejo0s.png",
  "https://i.imgur.com/lHFSebt.png", "https://i.imgur.com/gMuapIJ.png",
  "https://i.imgur.com/bFp2vHq.png", "https://i.imgur.com/N8YbDU8.png"
];

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "Você já realizou algum procedimento de preenchimento labial anteriormente?",
    options: ["Sim, já realizei", "Não, seria minha primeira vez"],
  },
  {
    id: 2,
    question: "O que você mais busca em um procedimento labial hoje?",
    options: ["Mais volume e destaque", "Correção de assimetria", "Definição do contorno", "Apenas hidratação e brilho"],
  },
  {
    id: 3,
    question: "Qual o seu maior medo em relação ao preenchimento?",
    options: ["Ficar artificial (boca de pato)", "Sentir muita dor", "Resultado não durar", "Não saber escolher a profissional"],
  }
];

const ANALYSIS_MESSAGES = [
  "Mapeando estrutura labial...",
  "Identificando perfil de naturalidade...",
  "Sincronizando objetivos com o Método HOF...",
  "Verificando disponibilidade na agenda da Dra...",
  "Gerando recomendação personalizada..."
];

// --- Components ---

const Button = ({ children, onClick, className = "", primary = true, icon = null }: any) => (
  <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={`w-full py-4 px-6 rounded-full font-bold flex items-center justify-center gap-2 text-center text-sm md:text-base uppercase tracking-wider transition-all shadow-lg ${
      primary 
        ? "btn-gradient text-white" 
        : "bg-white text-feminine-taupe border-2 border-feminine-blush"
    } ${className}`}
  >
    {icon}
    {children}
  </motion.button>
);

const App = () => {
  const [state, setState] = useState<AppState>('INTRO');
  const [quizIndex, setQuizIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [analysisIndex, setAnalysisIndex] = useState(0);

  const handleQuizAnswer = (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);
    if (quizIndex < QUIZ_QUESTIONS.length - 1) {
      setQuizIndex(quizIndex + 1);
    } else {
      setState('ANALYZING');
    }
  };

  useEffect(() => {
    if (state === 'ANALYZING') {
      const interval = setInterval(() => {
        setAnalysisIndex((prev) => {
          if (prev < ANALYSIS_MESSAGES.length - 1) return prev + 1;
          return prev;
        });
      }, 800);

      const timeout = setTimeout(() => {
        setState('RESULTS');
      }, 4500);

      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [state]);

  const sendWhatsAppQuiz = () => {
    const message = `Olá Dra. Gabrielly! Acabei de realizar sua avaliação personalizada.\n\nResultados:\n- Já fez preenchimento: ${answers[0]}\n- Objetivo: ${answers[1]}\n- Maior receio: ${answers[2]}\n\nGostaria de agendar minha consulta gratuita!`;
    const url = `${WHATSAPP_URL}&text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const navigateToSite = () => setState('SITE');

  // Render Logic
  return (
    <div className="min-h-screen">
      <AnimatePresence mode="wait">
        
        {/* --- INTRO / LANDING INITIAL --- */}
        {state === 'INTRO' && (
          <motion.div 
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-feminine-cream"
          >
            <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: `url(${EXPERT_PHOTOS[0]})` }} />
            <div className="relative z-10 px-8 text-center max-w-md w-full">
              <motion.img 
                src={EXPERT_PHOTOS[0]} 
                alt="Dra Gabrielly" 
                className="w-32 h-32 rounded-full mx-auto border-4 border-feminine-rose object-cover mb-6 shadow-2xl"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              />
              <motion.h1 
                className="text-3xl font-bold mb-2 tracking-tight text-feminine-taupe"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Dra. Gabrielly Niehues
              </motion.h1>
              <p className="text-feminine-rose font-bold mb-8 italic">Referência em Naturalidade Labial</p>
              
              <div className="space-y-4">
                <Button onClick={() => setState('QUIZ')}>
                  ✨ Iniciar Avaliação Personalizada
                </Button>
                <Button primary={false} onClick={() => setState('SITE')}>
                  Ir direto para o site
                </Button>
              </div>
            </div>
          </motion.div>
        )}

        {/* --- QUIZ OVERLAY --- */}
        {state === 'QUIZ' && (
          <motion.div 
            key="quiz"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[60] bg-feminine-taupe/60 backdrop-blur-md flex items-center justify-center p-4"
          >
             <div className="absolute inset-0 z-0 bg-cover bg-center opacity-30 pointer-events-none" style={{ backgroundImage: `url(${EXPERT_PHOTOS[0]})` }} />
             
             <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-3xl p-6 w-full max-w-sm relative z-10 shadow-2xl border border-feminine-blush"
             >
                {/* Header Compact */}
                <div className="flex items-center gap-3 mb-6">
                  <img src={EXPERT_PHOTOS[0]} className="w-10 h-10 rounded-full object-cover border-2 border-feminine-rose" />
                  <div>
                    <h4 className="font-bold text-sm text-feminine-taupe">Dra. Gabrielly Niehues</h4>
                    <p className="text-[10px] text-feminine-rose font-black uppercase tracking-widest">Avaliação Exclusiva</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-feminine-blush h-2 rounded-full mb-8 overflow-hidden">
                  <motion.div 
                    className="h-full bg-feminine-rose" 
                    initial={{ width: 0 }}
                    animate={{ width: `${((quizIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                  />
                </div>

                {/* Question */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={quizIndex}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    className="min-h-[220px] flex flex-col justify-center"
                  >
                    <h2 className="text-xl font-bold mb-6 text-center leading-relaxed text-feminine-taupe">
                      {QUIZ_QUESTIONS[quizIndex].question}
                    </h2>
                    <div className="space-y-3">
                      {QUIZ_QUESTIONS[quizIndex].options.map((option, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleQuizAnswer(option)}
                          className="w-full py-4 px-5 text-sm bg-feminine-cream hover:bg-feminine-blush border-2 border-feminine-blush rounded-xl transition-all text-left font-bold active:scale-[0.98] text-feminine-taupe shadow-sm"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <button 
                  onClick={() => setState('SITE')}
                  className="mt-6 w-full text-[10px] text-feminine-deepRose uppercase tracking-[0.2em] hover:text-feminine-taupe transition-colors font-black"
                >
                  Sair da avaliação e ver site
                </button>
             </motion.div>
          </motion.div>
        )}

        {/* --- ANALYZING STATE --- */}
        {state === 'ANALYZING' && (
          <motion.div 
            key="analyzing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[65] bg-feminine-cream flex flex-col items-center justify-center p-8 text-center"
          >
            <div className="max-w-xs w-full">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-24 h-24 rounded-full border-4 border-feminine-rose border-t-transparent animate-spin mx-auto mb-10"
              />
              
              <AnimatePresence mode="wait">
                <motion.p
                  key={analysisIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-feminine-taupe text-lg font-bold mb-8 h-12"
                >
                  {ANALYSIS_MESSAGES[analysisIndex]}
                </motion.p>
              </AnimatePresence>

              <div className="w-full bg-feminine-blush h-3 rounded-full overflow-hidden shadow-inner">
                <motion.div 
                  className="h-full bg-feminine-rose"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 4.5, ease: "easeInOut" }}
                />
              </div>
              <p className="mt-4 text-[10px] text-feminine-deepRose uppercase tracking-[0.3em] font-black">
                Processando Perfil Exclusivo
              </p>
            </div>
          </motion.div>
        )}

        {/* --- RESULTS PAGE --- */}
        {state === 'RESULTS' && (
          <motion.div 
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[70] bg-feminine-cream overflow-y-auto"
          >
            <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
              <div className="w-full max-w-md">
                <div className="text-center mb-8">
                  <span className="inline-block py-2 px-6 bg-feminine-rose text-white text-[10px] font-black uppercase rounded-full tracking-[0.15em] mb-4 shadow-md">
                    Perfil Compatível. Você é a Paciente ideal.
                  </span>
                  <h2 className="text-3xl font-bold mb-4 serif text-feminine-taupe">
                    Análise Concluída com Sucesso!
                  </h2>
                </div>

                <div className="relative mb-8 rounded-3xl overflow-hidden shadow-2xl group border-4 border-white">
                  <img src={EXPERT_PHOTOS[0]} alt="Dra Gabrielly" className="w-full aspect-[4/5] object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-feminine-taupe via-transparent to-transparent flex flex-col justify-end p-8">
                    <p className="text-white text-base italic leading-relaxed font-medium">
                      "Com base nas suas respostas, o Método da <span className="text-feminine-rose font-black italic">Dra. Gabrielly Niehues</span> consegue entregar exatamente a naturalidade e segurança que você procura."
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button onClick={sendWhatsAppQuiz} className="animate-pulse py-5 text-lg shadow-feminine-rose/40">
                    1 - Enviar minha avaliação DRA
                  </Button>
                  <Button primary={false} onClick={() => window.open(WHATSAPP_URL, '_blank')} className="border-feminine-rose text-feminine-deepRose">
                    2 - CHAMAR NO WHATSAPP SEM COMPROMISSO
                  </Button>
                  <Button primary={false} className="opacity-70 text-[10px] tracking-tighter border-transparent" onClick={() => setState('SITE')}>
                    3 - NÃO ENVIAR E CONTINUAR NO SITE
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* --- MAIN SITE --- */}
        {state === 'SITE' && (
          <motion.div 
            key="site"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-feminine-cream"
          >
            {/* HERO SECTION */}
            <section className="relative min-h-[95vh] flex items-end overflow-hidden">
              <div className="absolute inset-0">
                <img src={EXPERT_PHOTOS[0]} alt="Dra Gabrielly Niehues" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-feminine-cream via-feminine-cream/40 to-transparent" />
              </div>
              
              <div className="relative z-10 w-full px-6 pb-16 max-w-4xl mx-auto">
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <span className="text-feminine-rose font-black tracking-[0.3em] text-xs uppercase mb-4 block">Premium Lip Specialist</span>
                  <h1 className="text-5xl md:text-7xl font-bold mb-6 serif leading-tight text-feminine-taupe">
                    Eu sou a <br/> <span className="text-feminine-rose">Dra. Gabrielly Niehues</span>
                  </h1>
                  <p className="text-feminine-taupe text-xl md:text-2xl mb-10 leading-relaxed max-w-md font-semibold">
                    Transformando sorrisos através da naturalidade e da elegância.
                  </p>
                  <Button onClick={() => window.open(WHATSAPP_URL, '_blank')} className="md:w-auto px-16 py-6 shadow-feminine-rose/30">
                    Agendar consulta gratuita agora
                  </Button>
                  <p className="text-center md:text-left text-sm text-feminine-deepRose mt-6 italic font-bold">Totalmente gratuito e focado no seu desejo</p>
                </motion.div>
              </div>
            </section>

            {/* WHO AM I */}
            <section className="py-24 px-6 max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
              <div className="order-2 md:order-1">
                <h2 className="text-4xl font-bold mb-8 serif text-feminine-taupe">A arte da beleza natural</h2>
                <div className="space-y-6 text-feminine-taupe text-lg leading-relaxed font-medium">
                  <p>Minha missão é devolver a autoestima através de procedimentos que respeitam sua anatomia e história.</p>
                  <p>Aqui, cada milímetro é planejado para realçar o que você já tem de melhor, sem exageros.</p>
                  <ul className="space-y-5 mt-10">
                    {[
                      'Referência em Preenchimento Labial', 
                      'Foco total em segurança e naturalidade', 
                      'Atendimento 100% exclusivo', 
                      'Protocolos de última geração'
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-4">
                        <span className="w-3 h-3 rounded-full bg-feminine-rose shadow-md" />
                        <span className="text-base font-bold text-feminine-taupe">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <div className="relative">
                  <div className="absolute -inset-6 bg-feminine-blush rounded-[3rem] -z-10" />
                  <img src={EXPERT_PHOTOS[1]} alt="Autoridade" className="rounded-[3rem] shadow-2xl w-full border-4 border-white" />
                </div>
              </div>
            </section>

            {/* RESULTS GALLERY */}
            <section className="py-24 bg-white">
              <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl font-bold serif mb-6 text-feminine-taupe">Resultados Reais</h2>
                  <p className="text-feminine-rose text-xl font-bold italic">Naturalidade que transforma</p>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {GALLERY_IMAGES.map((img, i) => (
                    <motion.div 
                      key={i} 
                      className="gallery-item cursor-pointer overflow-hidden rounded-[2rem] aspect-square bg-feminine-cream border-2 border-feminine-blush shadow-md"
                      whileHover={{ scale: 0.98 }}
                      onClick={() => setLightbox(img)}
                    >
                      <img src={img} className="w-full h-full object-cover" loading="lazy" />
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-16 text-center">
                   <p className="text-xs text-feminine-deepRose uppercase tracking-[0.2em] mb-10 font-black">Resultados individuais podem variar. Fotos autorizadas.</p>
                   <Button onClick={() => window.open(WHATSAPP_URL, '_blank')} className="md:w-auto px-16 mx-auto py-6">
                    QUERO MEU MOMENTO DE TRANSFORMAÇÃO
                   </Button>
                </div>
              </div>
            </section>

            {/* WHY TRUST */}
            <section className="py-24 bg-feminine-cream">
              <div className="max-w-6xl mx-auto px-6">
                <h2 className="text-4xl font-bold text-center serif mb-16 text-feminine-taupe">Diferenciais Exclusivos</h2>
                <div className="grid md:grid-cols-3 gap-10">
                  {[
                    { title: "Avaliação Ética", desc: "Sinceridade total sobre o que trará o melhor resultado para você." },
                    { title: "Atendimento VIP", desc: "Você é única e meu atendimento reflete exatamente essa exclusividade." },
                    { title: "Clareza nos Procedimentos", desc: "Tiramos todas as suas dúvidas antes de qualquer aplicação." },
                    { title: "Pós-Procedimento Atento", desc: "Acompanhamento próximo para garantir sua total satisfação." },
                    { title: "Tecnologia de Ponta", desc: "Os melhores materiais do mercado para sua segurança." },
                    { title: "Experiência Premium", desc: "Um ambiente acolhedor, longe da frieza de uma clínica comum." }
                  ].map((card, i) => (
                    <div key={i} className="bg-white p-10 rounded-[3rem] shadow-xl border-2 border-feminine-blush flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-300">
                      <div className="w-16 h-16 bg-feminine-rose rounded-full flex items-center justify-center mb-8 shadow-lg">
                        <span className="text-white text-2xl font-black">0{i+1}</span>
                      </div>
                      <h3 className="font-bold mb-4 serif text-2xl text-feminine-taupe">{card.title}</h3>
                      <p className="text-base text-feminine-deepRose leading-relaxed font-bold">{card.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="py-24 bg-white">
              <div className="max-w-4xl mx-auto px-6">
                <h2 className="text-4xl font-bold text-center serif mb-16 text-feminine-taupe">Sua Jornada Conosco</h2>
                <div className="space-y-16 relative">
                  <div className="absolute left-7 top-0 bottom-0 w-[3px] bg-feminine-blush hidden md:block" />
                  {[
                    { title: "Primeiro Contato", desc: "Agende sua conversa pelo WhatsApp de forma rápida e segura." },
                    { title: "Diagnóstico Personalizado", desc: "Uma conversa detalhada para alinhar expectativas e sonhos." },
                    { title: "Realização do Sonho", desc: "Procedimento seguro, tranquilo e com foco na sua beleza natural." }
                  ].map((step, i) => (
                    <div key={i} className="flex gap-8 items-start relative z-10">
                      <div className="w-14 h-14 rounded-full btn-gradient flex items-center justify-center text-white text-xl font-black shrink-0 shadow-2xl">
                        {i+1}
                      </div>
                      <div className="pt-3">
                        <h4 className="text-2xl font-bold mb-3 serif text-feminine-taupe">{step.title}</h4>
                        <p className="text-feminine-deepRose text-lg font-bold">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* MORE PROOFS (Facial Harmony) */}
            <section className="py-24 bg-feminine-blush/40">
              <div className="max-w-6xl mx-auto px-6">
                <h2 className="text-4xl font-bold text-center serif mb-16 text-feminine-taupe">Protocolos de Harmonização Facial</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {FACIAL_GALLERY.map((img, i) => (
                    <div key={i} className="rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white hover:scale-[1.02] transition-transform duration-500">
                      <img src={img} className="w-full h-auto object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* CTA FINAL */}
            <section className="py-28 px-6 bg-feminine-taupe text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 opacity-25 blur-[100px] w-[500px] h-[500px] bg-feminine-rose rounded-full translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 left-0 opacity-15 blur-[80px] w-96 h-96 bg-feminine-rose rounded-full -translate-x-1/2 translate-y-1/2" />
              <div className="relative z-10 max-w-4xl mx-auto text-center">
                <h2 className="text-5xl md:text-6xl font-bold serif mb-10 leading-tight">
                  <span className="text-feminine-rose">Pronta para sua</span> <br/> <span className="text-white">Melhor Versão?</span>
                </h2>
                <p className="text-feminine-blush text-xl mb-14 font-medium tracking-wide max-w-2xl mx-auto">
                  Garanta sua primeira consulta gratuita e comece sua transformação com a maior especialista da região.
                </p>
                <div className="max-w-lg mx-auto">
                  <Button onClick={() => window.open(WHATSAPP_URL, '_blank')} className="py-7 text-xl shadow-white/10">
                    Agendar minha consulta gratuita agora
                  </Button>
                </div>
              </div>
            </section>

            {/* FOOTER */}
            <footer className="py-20 bg-white text-center border-t-2 border-feminine-blush">
              <div className="max-w-4xl mx-auto px-6">
                <h3 className="signature text-6xl mb-8 text-feminine-rose">Gabrielly Niehues</h3>
                <p className="text-feminine-taupe text-base font-black mb-3 uppercase tracking-[0.3em]">
                  Referência em Harmonização Labial
                </p>
                <p className="text-feminine-deepRose text-sm mb-10 font-bold">
                  Rua Jaraguá, 604 - América, Joinville, SC
                </p>
                <div className="flex justify-center gap-10 mb-12">
                  <a href={INSTAGRAM_URL} target="_blank" className="text-feminine-taupe hover:text-feminine-rose transition-colors font-black uppercase text-xs tracking-widest border-b-2 border-transparent hover:border-feminine-rose pb-1">
                    Instagram
                  </a>
                  <a href={WHATSAPP_URL} target="_blank" className="text-feminine-taupe hover:text-feminine-rose transition-colors font-black uppercase text-xs tracking-widest border-b-2 border-transparent hover:border-feminine-rose pb-1">
                    WhatsApp
                  </a>
                </div>
                <div className="w-24 h-1 bg-feminine-blush mx-auto mb-10 rounded-full" />
                <p className="text-[11px] text-feminine-taupe font-black uppercase tracking-widest">
                  © {new Date().getFullYear()} Dra. Gabrielly Niehues. Todos os direitos reservados.
                </p>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightbox && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-feminine-taupe/98 backdrop-blur-xl flex items-center justify-center p-4 cursor-zoom-out"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="relative max-w-full max-h-full"
            >
               <img 
                src={lightbox} 
                className="max-w-full max-h-[90vh] rounded-[2.5rem] shadow-2xl border-4 border-white/20" 
              />
              <button className="absolute -top-16 right-0 text-white text-5xl font-light hover:text-feminine-rose transition-colors">&times;</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);