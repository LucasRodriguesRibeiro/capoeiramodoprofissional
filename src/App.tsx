import { motion } from 'motion/react';
import { Check, X, ShieldCheck, Zap, Target, Flame, Award, Star, Lock, ChevronDown } from 'lucide-react';

/* ── helpers ── */
const XPBar = ({ label, value, color }: { label: string; value: number; color: string }) => (
  <div className="mb-4">
    <div className="flex justify-between text-xs mb-1" style={{ color: '#c9a96e' }}>
      <span>{label}</span>
      <span>{value}%</span>
    </div>
    <div className="h-2 rounded-full bg-[#1a1008]">
      <motion.div
        className="h-2 rounded-full"
        style={{ backgroundColor: color }}
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />
    </div>
  </div>
);

const Badge = ({ icon, label, sub }: { icon: string; label: string; sub: string }) => (
  <motion.div
    whileHover={{ scale: 1.08 }}
    className="flex flex-col items-center p-4 rounded-2xl border text-center"
    style={{ background: 'linear-gradient(145deg,#1c1006,#120b04)', borderColor: '#c9a96e33' }}
  >
    <span className="text-3xl mb-2">{icon}</span>
    <span className="font-bold text-sm" style={{ color: '#f5d78e' }}>{label}</span>
    <span className="text-xs mt-1" style={{ color: '#7a6040' }}>{sub}</span>
  </motion.div>
);

const LevelCard = ({
  num, title, desc, unlocked
}: { num: number; title: string; desc: string; unlocked: boolean }) => (
  <motion.div
    whileHover={unlocked ? { y: -4 } : {}}
    className="relative rounded-2xl p-6 border overflow-hidden"
    style={{
      background: unlocked ? 'linear-gradient(135deg,#1e1106,#2a1a08)' : '#0e0904',
      borderColor: unlocked ? '#c9a96e55' : '#2a1a0833',
    }}
  >
    {/* glow top */}
    {unlocked && (
      <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #f97316, transparent)' }} />
    )}
    <div className="flex items-center gap-4 mb-3">
      <div className="w-10 h-10 rounded-full flex items-center justify-center font-black text-lg shrink-0"
        style={{
          background: unlocked ? 'linear-gradient(135deg,#f97316,#fbbf24)' : '#1a1008',
          color: unlocked ? '#fff' : '#4a3020',
        }}>
        {unlocked ? num : <Lock className="w-4 h-4" />}
      </div>
      <h3 className="font-bold text-base" style={{ color: unlocked ? '#f5d78e' : '#4a3020' }}>{title}</h3>
    </div>
    <p className="text-sm leading-relaxed" style={{ color: unlocked ? '#a07840' : '#2e1e0e' }}>{desc}</p>
  </motion.div>
);

export default function App() {
  const scrollToCheckout = () => {
    document.getElementById('checkout')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen font-sans" style={{ background: '#0a0603', color: '#e8d5b0' }}>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">
        {/* bg image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/imagens/hero.jpg"
            onError={e => { e.currentTarget.src = 'https://picsum.photos/seed/capoeira/1920/1080'; e.currentTarget.onerror = null; }}
            alt="Capoeira background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, #0a060399 0%, #0a0603cc 60%, #0a0603 100%)' }} />
        </div>

        {/* roda decorativa */}
        <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
          <motion.div
            className="w-[520px] h-[520px] rounded-full border opacity-10"
            style={{ borderColor: '#f97316', borderWidth: 2 }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
          />
          <motion.div
            className="absolute w-[380px] h-[380px] rounded-full border opacity-10"
            style={{ borderColor: '#fbbf24', borderWidth: 1, borderStyle: 'dashed' }}
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
          />
        </div>

        <motion.div
          className="relative z-10 max-w-3xl mx-auto px-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <h1 className="text-5xl md:text-6xl font-black leading-tight tracking-tight mb-6"
            style={{ color: '#fff', textShadow: '0 0 40px #f9731630' }}>
            Se o corpo trava na roda,<br />
            <span style={{ background: 'linear-gradient(90deg,#f97316,#fbbf24)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              não adianta só treinar golpe.
            </span>
          </h1>

          <p className="text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto" style={{ color: '#b08050' }}>
            Solte a carcaça e firme a base. Um guia direto ao ponto pra você
            ganhar liberdade de movimento e jogar capoeira de verdade.
          </p>


          <motion.div
            className="mt-16"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            style={{ color: '#f9731650' }}
          >
            <ChevronDown className="w-6 h-6 mx-auto" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── STATUS DO JOGO ── */}
      <section className="px-6 py-16" style={{ background: '#0e0904', borderTop: '1px solid #f9731615' }}>
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Target className="w-5 h-5" style={{ color: '#f97316' }} />
            <h2 className="text-sm font-bold uppercase tracking-widest" style={{ color: '#f97316' }}>Diagnóstico do Jogador</h2>
          </div>
          <p className="text-2xl font-black mb-2" style={{ color: '#f5d78e' }}>Tá sentindo o corpo "quadrado"?</p>
          <p className="mb-10 text-sm" style={{ color: '#7a6040' }}>Essas limitações derrubam seu potencial dentro da roda:</p>

          <div className="grid gap-4 md:grid-cols-2">
            {[
              { label: 'Quadril preso na hora de chutar', xp: 72 },
              { label: 'Joelho reclama na negativa', xp: 85 },
              { label: 'Sem força pra segurar a queda de rins', xp: 60 },
              { label: 'Medo de se machucar e ficar parado', xp: 78 },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-4 rounded-xl"
                style={{ background: '#140d04', border: '1px solid #f9731620' }}
              >
                <div className="flex justify-between text-sm mb-2">
                  <span style={{ color: '#c9a96e' }}>{item.label}</span>
                  <span className="text-xs font-bold" style={{ color: '#f97316' }}>-{item.xp} XP</span>
                </div>
                <div className="h-1.5 rounded-full" style={{ background: '#1a1008' }}>
                  <motion.div
                    className="h-1.5 rounded-full"
                    style={{ background: 'linear-gradient(90deg,#f97316,#fbbf24)' }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.xp}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MÓDULOS / NÍVEIS ── */}
      <section className="px-6 py-20" style={{ background: '#0a0603' }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#f97316' }}>Conteúdo do Guia</span>
            <h2 className="text-3xl font-black mt-2" style={{ color: '#f5d78e' }}>Desbloqueie seu potencial</h2>
            <p className="mt-3 text-sm" style={{ color: '#7a6040' }}>Cada módulo libera um nível do seu jogo</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <LevelCard num={1} title="Soltar a Carcaça — Mobilidade" desc="A sequência certa pra destravar quadril e coluna. Sem enrolação, sem perder tempo." unlocked={true} />
            <LevelCard num={2} title="Firmar a Base — Força" desc="Exercícios só com o peso do corpo pra ganhar firmeza no jogo e não despencar." unlocked={true} />
            <LevelCard num={3} title="Treino Sem Enrolação" desc="Treino pronto de 15 a 25 minutos. É chegar e fazer — antes da roda ou no dia livre." unlocked={true} />
            <LevelCard num={4} title="Direcionamento Fora da Roda" desc="Saiba o que fazer fora do treino pra render mais dentro da roda." unlocked={true} />
          </div>
        </div>
      </section>

      {/* ── XP STATS ── */}
      <section className="px-6 py-16" style={{ background: '#0e0904', borderTop: '1px solid #f9731615' }}>
        <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#f97316' }}>Atributos que você vai evoluir</span>
            <h2 className="text-2xl font-black mt-2 mb-8" style={{ color: '#f5d78e' }}>Pra jogar solto e firme</h2>
            <XPBar label="Quadril (Meia-lua)" value={90} color="#f97316" />
            <XPBar label="Tornozelo (Base)" value={75} color="#fbbf24" />
            <XPBar label="Coluna (Esquiva)" value={85} color="#f97316" />
            <XPBar label="Ombros (Chão)" value={70} color="#fbbf24" />
            <XPBar label="Posterior (Chutes)" value={80} color="#f97316" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Badge icon="🎖️" label="Domínio do Corpo" sub="Carregue seu peso com leveza" />
            <Badge icon="🛡️" label="Sustentação" sub="Bananeira e queda de rins" />
            <Badge icon="⚡" label="Controle" sub="Entrar e sair macio" />
            <Badge icon="🔥" label="Resistência" sub="Durar até o final da roda" />
          </div>
        </div>
      </section>

      {/* ── PAPO RETO ── */}
      <section className="px-6 py-16" style={{ background: '#0a0603' }}>
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl p-8"
            style={{ background: '#0e0904', border: '1px solid #f9731620' }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-5 h-5" style={{ color: '#f97316' }} />
              <h3 className="font-black text-lg" style={{ color: '#f5d78e' }}>Papo Reto: O que esse guia NÃO é</h3>
            </div>
            <p className="text-sm mb-6" style={{ color: '#7a6040' }}>Aqui não tem promessa milagrosa. É fundamento pra quem quer durar na capoeira.</p>
            <ul className="space-y-3">
              {[
                'Não é curso de floreio ou acrobacia',
                'Não é treino de academia (bodybuilding)',
                'Não substitui o treino com seu Mestre',
                'Não é mágica — é treino de base',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm" style={{ color: '#6a503a' }}>
                  <X className="w-4 h-4 shrink-0" style={{ color: '#f9731650' }} />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* ── COMO USAR ── */}
      <section className="px-6 py-16" style={{ background: '#0e0904', borderTop: '1px solid #f9731615' }}>
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#f97316' }}>Missões do guia</span>
          <h2 className="text-2xl font-black mt-2 mb-12" style={{ color: '#f5d78e' }}>Encaixa na sua rotina</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: '🌅', title: 'Antes de Jogar', desc: 'Aquecimento específico pra preparar o corpo pra roda.' },
              { icon: '🛠️', title: 'Dia sem Treino', desc: 'Manutenção ativa pra não deixar a ferrugem pegar.' },
              { icon: '⚡', title: 'Rapidinho', desc: '15 minutos. Série curta que resolve o problema.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="p-6 rounded-2xl text-center"
                style={{ background: '#140d04', border: '1px solid #f9731620' }}
              >
                <span className="text-4xl block mb-4">{item.icon}</span>
                <h3 className="font-black mb-2 text-sm" style={{ color: '#f5d78e' }}>{item.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: '#7a6040' }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRA QUEM É ── */}
      <section className="px-6 py-16" style={{ background: '#0a0603', borderTop: '1px solid #f9731615' }}>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {/* sim */}
          <div className="p-6 rounded-2xl" style={{ background: '#071408', border: '1px solid #22c55e30' }}>
            <h3 className="font-black text-base mb-4 flex items-center gap-2" style={{ color: '#4ade80' }}>
              <Check className="w-5 h-5" /> Esse guia é pra você se...
            </h3>
            <ul className="space-y-3">
              {[
                'Quer soltar o jogo e melhorar a ginga',
                'Quer parar de sentir dor depois da roda',
                'Quer treinar consciente e evitar lesão',
                'Quer durar mais na roda sem quebrar o corpo',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm" style={{ color: '#4a7a50' }}>
                  <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: '#4ade80' }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {/* não */}
          <div className="p-6 rounded-2xl" style={{ background: '#140604', border: '1px solid #ef444430' }}>
            <h3 className="font-black text-base mb-4 flex items-center gap-2" style={{ color: '#f87171' }}>
              <X className="w-5 h-5" /> Não é pra você se...
            </h3>
            <ul className="space-y-3">
              {[
                'Acha que vai virar mestre em uma semana',
                'Quer atalho sem suar a camisa',
                'Não tá afim de cuidar da própria base',
                'Espera milagre sem comprometimento',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm" style={{ color: '#7a4040' }}>
                  <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: '#f87171' }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── CAPA + O QUE LEVA ── */}
      <section className="px-6 py-20" style={{ background: '#0e0904', borderTop: '1px solid #f9731615' }}>
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-14">
          {/* capa com brilho */}
          <div className="shrink-0 relative">
            <div className="absolute -inset-4 rounded-2xl opacity-30 blur-2xl"
              style={{ background: 'radial-gradient(circle,#f97316,transparent)' }} />
            <motion.img
              src="/imagens/capalivro.png"
              alt="Capa do Guia Prático de Mobilidade e Força para Capoeira"
              className="relative w-52 md:w-60 rounded-2xl"
              style={{
                boxShadow: '0 20px 60px #f9731630, 0 0 0 1px #f9731620',
                transform: 'perspective(800px) rotateY(-8deg)',
                transition: 'transform 0.3s ease',
              }}
              whileHover={{ rotateY: 0 } as any}
            />
          </div>
          {/* detalhes */}
          <div>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#f97316' }}>Recompensa desbloqueada</span>
            <h2 className="text-2xl font-black mt-2 mb-6" style={{ color: '#f5d78e' }}>O que você leva</h2>
            <ul className="space-y-4">
              {[
                { icon: '📄', text: 'PDF Digital — leia no celular, tablet ou PC' },
                { icon: '⚡', text: 'Acesso imediato após a compra' },
                { icon: '📌', text: 'Linguagem direta, sem enrolação' },
                { icon: '🔁', text: 'Consult sempre que precisar — sem prazo' },
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm" style={{ color: '#a07840' }}>
                  <span className="text-lg">{item.icon}</span>
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section id="checkout" className="relative px-6 py-24 text-center overflow-hidden"
        style={{ background: '#0a0603' }}>
        {/* glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-64 rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle,#f97316,transparent)' }} />

        <div className="relative max-w-xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Award className="w-6 h-6" style={{ color: '#fbbf24' }} />
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#fbbf24' }}>Oferta especial</span>
          </div>
          <h2 className="text-4xl font-black mb-4" style={{ color: '#f5d78e' }}>Invista na sua capoeira.</h2>
          <p className="mb-10 text-base" style={{ color: '#7a6040' }}>
            Menos que uma mensalidade.<br />Mais clareza pra anos de jogo.
          </p>

          {/* preço */}
          <div className="mb-10">
            <div className="inline-block px-8 py-6 rounded-2xl"
              style={{ background: '#140d04', border: '1px solid #f9731640' }}>
              <p className="text-xs uppercase tracking-widest mb-2" style={{ color: '#7a6040' }}>Hoje por apenas</p>
              <span className="text-6xl font-black" style={{
                background: 'linear-gradient(90deg,#f97316,#fbbf24)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
              }}>R$ 7,00</span>
              <p className="text-xs mt-2" style={{ color: '#5a4020' }}>Pagamento único • Acesso imediato</p>
            </div>
          </div>

          <motion.a
            href="https://pay.kiwify.com.br/0BbhJbH"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px #f9731650' }}
            whileTap={{ scale: 0.97 }}
            className="inline-block w-full md:w-auto px-10 py-5 rounded-full font-black text-xl text-white mb-6 no-underline"
            style={{ background: 'linear-gradient(135deg,#f97316,#fbbf24)', boxShadow: '0 0 25px #f9731640' }}
          >
            🥋 Quero o Guia Prático — R$ 7,00
          </motion.a>

          <div className="flex items-center justify-center gap-2 text-xs" style={{ color: '#4a3020' }}>
            <ShieldCheck className="w-4 h-4" style={{ color: '#f9731650' }} />
            Compra 100% Segura • Garantia de 7 dias
          </div>
        </div>
      </section>

      {/* ── GARANTIA ── */}
      <section className="px-6 py-14 text-center" style={{ background: '#0e0904', borderTop: '1px solid #f9731615' }}>
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: '#140d04', border: '2px solid #f9731640' }}>
            <ShieldCheck className="w-8 h-8" style={{ color: '#f97316' }} />
          </div>
          <h3 className="font-black text-lg mb-2" style={{ color: '#f5d78e' }}>Garantia de 7 Dias</h3>
          <p className="text-sm" style={{ color: '#6a503a' }}>
            Se achar que o guia não ajudou seu jogo, devolvemos seu dinheiro. Sem conversa fiada. Axé!
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="px-6 py-8 text-center text-xs" style={{ borderTop: '1px solid #f9731615', color: '#4a3020' }}>
        <div className="flex items-center justify-center gap-2 mb-2">
          <Star className="w-3 h-3" style={{ color: '#f97316' }} />
          <span style={{ color: '#f9731660' }}>Axé!</span>
          <Star className="w-3 h-3" style={{ color: '#f97316' }} />
        </div>
        <p>© {new Date().getFullYear()} Guia Prático de Mobilidade e Força para Capoeira.</p>
        <p className="mt-1" style={{ color: '#3a2010' }}>Este material é de apoio e não substitui orientação profissional.</p>
      </footer>
    </div>
  );
}
