import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown, MoveRight, Play } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { checkoutUrl, HOTMART_CHECKOUT_URL } from "@/lib/checkout";
import { trackPixel } from "@/lib/meta-pixel";
import { cn } from "@/lib/utils";

const logo = "/assets/poder-logo-neon.png";
const poster = "/assets/capa-imersoes.jpg";
const video = "/assets/poder-imersoes.mp4";
const photo = "/assets/matheus-ravelly-terno.webp";
const CTA = "Quero meu acesso por R$ 97";

const METHOD = [
  ["P", "Persona", "Defina o papel que a inteligência artificial deve assumir.", "persona"],
  ["O", "Objetivos", "Determine exatamente o resultado que você deseja obter.", "objetivos"],
  ["D", "Detalhes", "Forneça o contexto necessário para a inteligência artificial compreender a tarefa.", "detalhes"],
  ["E", "Estrutura", "Estabeleça o formato e a organização da entrega.", "estrutura"],
  ["R", "Regras", "Determine os limites, restrições e critérios que devem ser respeitados.", "regras"],
] as const;

const ERRORS = [
  "Utilizar uma única ferramenta de IA para todas as tarefas.",
  "Pesquisar jurisprudência na IA como se estivesse utilizando o Google.",
  "Recorrer à inteligência artificial somente na hora de escrever.",
  "Começar do zero a cada novo caso.",
  "Criar comandos como se a inteligência artificial já conhecesse o contexto do processo.",
];

const LEARN = [
  ["Mapa de ferramentas", "Aprenda qual ferramenta de inteligência artificial utilizar em diferentes momentos da rotina jurídica."],
  ["Fundamentos da inteligência artificial", "Entenda como a tecnologia funciona, suas limitações e por que ela pode gerar informações incorretas."],
  ["Um caso real, do início ao fim", "Acompanhe a aplicação da inteligência artificial desde o relato do cliente até o briefing de audiência."],
  ["Criação de Skills", "Aprenda a desenvolver instruções reutilizáveis para diferentes tarefas e situações jurídicas."],
  ["Método PODER completo", "Aprenda a estruturar comandos utilizando os cinco fundamentos da metodologia."],
  ["Acesso vitalício", "Aprenda no seu ritmo e revise os conteúdos sempre que precisar, conforme as condições da oferta."],
];

const TESTIMONIALS = [
  { id: "deilma", name: "Dra. Deilma Souza", role: "Advogada", img: "/assets/depoimento-deilma.webp", w: 1774, h: 887,
    quote: "Hj eu atuo com o Claude todo dia e tô vivendo de uma advocacia que eu nem imaginei que existia",
    paras: [
      ["Eu vim do setor privado e de concurso, peguei a advocacia já na era digital. Trabalhando quase 20 horas por dia, e com IA eu era leiga, mais não era leiga pouco não"],
      [["Pra redigir um contrato eu passava 2 horas."], " Essa semana não, pq o Claude tá fazendo isso pra mim. Glória a Deus"],
      ["E o melhor foi ", ["a paciência e a sensibilidade de vcs pra ensinar quem tava começando do zero"]],
      ["Hj eu atuo com o Claude todo dia e ", ["tô vivendo de uma advocacia que eu nem imaginei que existia"]],
      ["Sabe aquele ditado, o cavalo selado passou e vc montou? Pronto. Foi isso"],
      ["Vcs são feras, meus referenciais!"],
    ] },
  { id: "carlos", name: "Dr. Carlos Alexandre", role: "Advogado", img: "/assets/depoimento-carlos.webp", w: 1672, h: 941,
    quote: "Comparando o que eu sabia antes com o que sei hoje, minha advocacia avançou muito.",
    paras: [
      ["Vou te falar com toda sinceridade"],
      ["Antes do curso eu não usava IA. Tinha receio mesmo, não sabia por onde começar e tinha medo de comprar gato por lebre"],
      [["Depois que aprendi o método de vocês a coisa mudou"]],
      ["Hj uso no meu dia a dia no escritório, mais ", ["sempre revisando tudo de cabo a rabo"]],
      ["Porque como você e Allan falaram, se coloca coisa boa sai ouro. Se coloca porcaria só sai porcaria"],
      ["Comparando o que eu sabia antes com o que sei hoje, ", ["minha advocacia avançou muito"]],
      ["Sou um eterno aluno e esse aprendizado eu devo a vocês"],
    ] },
] as const;

const FAQ = [
  ["O que é o Método PODER?", "É uma metodologia de estruturação de comandos para inteligência artificial baseada em Persona, Objetivos, Detalhes, Estrutura e Regras, aplicada à prática jurídica."],
  ["Para quem o curso é indicado?", "Para advogados e profissionais do Direito interessados em utilizar inteligência artificial de maneira estruturada na rotina profissional."],
  ["O curso é voltado apenas para uma ferramenta de IA?", "Não. O conteúdo inclui um mapa de ferramentas e fundamentos para compreender a utilização da inteligência artificial em diferentes situações."],
  ["Por quanto tempo terei acesso?", "O acesso é vitalício, conforme as condições da oferta."],
  ["Como receberei acesso ao curso?", "Após a confirmação do pagamento, você receberá as instruções de acesso pelos canais informados na Hotmart."],
  ["A inteligência artificial substitui o advogado?", "Não. A inteligência artificial é uma ferramenta de apoio. A análise, a revisão e a responsabilidade profissional permanecem com o advogado."],
  ["O curso possui garantia?", "A oferta prevê garantia de sete dias, conforme as condições de compra."],
  ["Como faço para comprar?", "Clique em qualquer botão de compra desta página. Você será direcionado imediatamente ao checkout oficial da Hotmart."],
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Método PODER | Inteligência Artificial para Profissionais do Direito" },
      { name: "description", content: "Aprenda a aplicar inteligência artificial à prática jurídica com o Método PODER, desenvolvido por Matheus Ravelly." },
      { property: "og:title", content: "Método PODER | Inteligência Artificial para Profissionais do Direito" },
      { property: "og:description", content: "Aprenda a aplicar inteligência artificial à prática jurídica com o Método PODER, desenvolvido por Matheus Ravelly." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://podermentoriasetreinamentos.com/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://podermentoriasetreinamentos.com/" }],
  }),
  component: Index,
});

/** Single purchase button: same tab, works without Pixel or database. */
function BuyButton({ place, className = "", children = CTA }: { place: string; className?: string; children?: ReactNode }) {
  const [href, setHref] = useState(HOTMART_CHECKOUT_URL);
  useEffect(() => setHref(checkoutUrl(window.location.search)), []);
  return (
    <a href={href} onClick={() => void trackPixel("CheckoutClick", { placement: place, value: 97, currency: "BRL" })}
      className={cn("inline-flex min-h-14 items-center justify-center gap-3 bg-neon px-7 text-center text-base font-bold uppercase text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-offwhite motion-reduce:transition-none", className)}>
      {children} <MoveRight aria-hidden="true" className="size-5 shrink-0" />
    </a>
  );
}

function Price({ label = "Valor promocional" }: { label?: string }) {
  return <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-offwhite/60">{label}</p><p className="mt-1 text-6xl font-black leading-none text-neon md:text-7xl">R$ 97,00</p><p className="mt-2 text-sm text-offwhite/60">à vista</p></div>;
}

const Conditions = () => <p className="mt-4 text-sm text-offwhite/60">Compra pela Hotmart · Acesso vitalício · Garantia de 7 dias</p>;
const Eyebrow = ({ children }: { children: ReactNode }) => <p className="text-xs font-bold uppercase tracking-[0.2em] text-neon">{children}</p>;
const Wrap = ({ children, className = "" }: { children: ReactNode; className?: string }) => <div className={`mx-auto max-w-[1240px] px-5 md:px-8 ${className}`}>{children}</div>;

function VideoPlayer() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const marks = useRef(new Set<number>());
  const start = () => { void ref.current?.play(); };
  return (
    <div className="relative border border-offwhite/20 bg-ink">
      <video ref={ref} className="aspect-video w-full bg-ink" controls={playing} playsInline preload="metadata" poster={poster} aria-label="Vídeo de apresentação do Método PODER com Matheus Ravelly"
        onPlay={() => { if (!playing) { setPlaying(true); void trackPixel("VideoPlay"); } }}
        onTimeUpdate={(e) => {
          const v = e.currentTarget; if (!v.duration) return;
          const pct = (v.currentTime / v.duration) * 100;
          for (const m of [25, 50, 75, 100]) if (pct >= (m === 100 ? 99 : m) && !marks.current.has(m)) { marks.current.add(m); void trackPixel("VideoProgress", { percent: m }); }
        }}>
        <source src={video} type="video/mp4" />Seu navegador não suporta vídeo.
      </video>
      {!playing && (
        <button type="button" onClick={start} aria-label="Reproduzir vídeo" className="group absolute inset-0 flex items-center justify-center focus-visible:outline-none">
          <span className="flex size-20 items-center justify-center bg-neon text-ink transition-transform group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-offwhite md:size-24"><Play className="ml-1 size-9 fill-current" aria-hidden="true" /></span>
        </button>
      )}
    </div>
  );
}

function Index() {
  const heroCta = useRef<HTMLDivElement>(null);
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    void trackPixel("ViewContent", { content_name: "IA para Profissionais do Direito", value: 97, currency: "BRL" });
    const el = heroCta.current; if (!el) return;
    const io = new IntersectionObserver(([entry]) => setShowBar(!!entry && !entry.isIntersecting && entry.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-ink pb-24 text-offwhite md:pb-0">
      <header className="border-b border-offwhite/15">
        <Wrap className="flex items-center justify-between gap-4 py-4">
          <Link to="/" aria-label="PODER — página inicial"><img src={logo} alt="PODER" width={918} height={178} className="h-auto w-[136px] md:w-[180px]" /></Link>
          <BuyButton place="header" className="hidden min-h-11 px-5 text-sm md:inline-flex" />
        </Wrap>
      </header>

      {/* Primeira dobra */}
      <section className="relative border-b border-offwhite/15">
        <img src="/assets/simbolo-estrutura.png" alt="" aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 hidden w-[420px] opacity-[0.06] lg:block" />
        <Wrap className="relative grid gap-10 py-10 md:py-16 lg:gap-14 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-[1.35fr_.65fr] lg:items-end lg:gap-16">
            <div>
            <Eyebrow>Curso de inteligência artificial para profissionais do Direito</Eyebrow>
            <h1 className="mt-5 text-[2.1rem] font-black leading-[1.03] sm:text-5xl xl:text-[3.5rem]">Aprenda a usar <span className="text-neon">inteligência artificial</span> na advocacia e <span className="text-neon">recupere tempo</span> na sua rotina jurídica.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-offwhite/75">Conheça o Método PODER, desenvolvido para ajudar profissionais do Direito a otimizar tarefas jurídicas, organizar processos de trabalho e utilizar a inteligência artificial com mais estratégia e responsabilidade.</p>
            <p className="mt-4 max-w-xl border-l-2 border-neon pl-4 leading-7 text-offwhite/85">Conheça a metodologia que, segundo Matheus Ravelly, permitiu recuperar até 4 horas de trabalho por dia em sua própria rotina.</p>
            <p className="mt-2 pl-4 text-xs text-offwhite/50">A economia de tempo varia conforme a rotina profissional e a aplicação do método.</p>
            </div>
            <div ref={heroCta} className="border-t border-offwhite/15 pt-6">
              <Price />
              <BuyButton place="hero" className="mt-6 w-full sm:w-auto" />
              <Conditions />
            </div>
          </div>
          <div>
            <VideoPlayer />
            <BuyButton place="after_video" className="mt-5 w-full sm:w-auto" />
          </div>
        </Wrap>
      </section>

      {/* Problema */}
      <section className="border-b border-offwhite/15 py-16 md:py-24">
        <Wrap>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">A advocacia não precisa consumir todo o seu tempo.</h2>
            <div className="space-y-4 text-lg leading-8 text-offwhite/70">
              <p>Horas elaborando petições, analisando processos extensos, pesquisando jurisprudências e começando documentos do zero.</p>
              <p>A rotina jurídica exige dedicação, mas parte desse esforço pode ser otimizada com a aplicação adequada da inteligência artificial.</p>
              <p className="font-bold text-offwhite">O problema não está apenas na ferramenta. Está na maneira como ela é utilizada.</p>
            </div>
          </div>
          <h3 className="mt-16 text-2xl font-bold md:text-3xl">Os 5 erros que comprometem a aplicação da IA na advocacia.</h3>
          <ol className="mt-8 grid border-t border-offwhite/20 md:grid-cols-2 lg:grid-cols-5">
            {ERRORS.map((e, i) => (
              <li key={e} className={`border-b border-offwhite/20 py-7 lg:border-b-0 lg:border-r lg:px-5 lg:first:pl-0 lg:last:border-r-0 ${i === 4 ? "bg-neon px-5 text-ink md:col-span-2 lg:col-span-1 lg:!pl-5" : ""}`}>
                <span className={`block text-5xl font-black ${i === 4 ? "" : "text-offwhite/30"}`}>0{i + 1}</span>
                {i === 4 && <span className="mt-3 block text-xs font-bold uppercase tracking-[0.2em]">O principal</span>}
                <p className="mt-4 text-lg font-bold leading-7">{e}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 text-2xl font-extrabold md:text-3xl">Usar inteligência artificial é diferente de <span className="text-neon">saber aplicá-la à prática jurídica.</span></p>
        </Wrap>
      </section>

      {/* Método */}
      <section className="border-b border-offwhite/15 py-16 md:py-24">
        <Wrap>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block bg-neon px-3 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-ink">O jeito certo</span>
            <h2 className="mt-6 text-4xl font-extrabold leading-tight md:text-5xl">O problema não era a inteligência artificial. Faltava um método.</h2>
            <p className="mt-6 text-lg leading-8 text-offwhite/70">Desenvolvido a partir de estudo, testes, erros, ajustes e aplicações na prática jurídica, o Método PODER estrutura a maneira como os profissionais do Direito interagem com a inteligência artificial.</p>
          </div>
          <div className="mt-14 grid gap-px border border-offwhite/15 bg-offwhite/15 sm:grid-cols-2 lg:grid-cols-5">
            {METHOD.map(([letter, name, text, icon]) => (
              <article key={name} className="flex flex-col bg-ink p-6">
                <span className="text-[5.5rem] font-black leading-none text-offwhite">{letter}</span>
                <span className="my-5 block h-8 w-px bg-neon" aria-hidden="true" />
                <img src={`/assets/simbolo-${icon}.png`} alt="" aria-hidden="true" className="h-12 w-auto self-start object-contain" />
                <h3 className="mt-5 text-xl font-bold">{name}</h3>
                <p className="mt-2 leading-7 text-offwhite/65">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <p className="max-w-2xl text-lg leading-8 text-offwhite/75">Ao estruturar comandos e transformá-los em instruções reutilizáveis, você aprende a organizar processos de trabalho sem precisar começar do zero a cada novo caso.</p>
            <BuyButton place="method" className="w-full sm:w-auto" />
          </div>
        </Wrap>
      </section>

      {/* Demonstração */}
      <section className="border-b border-offwhite/15 py-16 md:py-24">
        <Wrap>
          <h2 className="max-w-3xl text-4xl font-extrabold leading-tight md:text-5xl">A mesma ferramenta. Uma maneira diferente de trabalhar.</h2>
          <p className="mt-4 text-sm font-bold uppercase tracking-[0.2em] text-offwhite/50">Exemplo ilustrativo</p>
          <div className="mt-10 grid border border-offwhite/20 lg:grid-cols-2">
            <div className="border-b border-offwhite/20 p-6 md:p-10 lg:border-b-0 lg:border-r">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-offwhite/50">Sem método</p>
              <p className="mt-6 border-l-2 border-offwhite/30 pl-4 text-2xl font-bold">“Faça uma contestação de danos morais.”</p>
              <p className="mt-6 leading-7 text-offwhite/65">Um comando sem contexto, critérios ou instruções específicas pode resultar em uma resposta genérica, exigindo mais revisão e retrabalho.</p>
            </div>
            <div className="bg-offwhite/[0.03] p-6 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-neon">Com o Método PODER</p>
              <dl className="mt-6 grid gap-4">
                {[["Persona", "Atue como advogado com experiência em responsabilidade civil."], ["Objetivos", "Elaborar uma contestação de danos morais para o réu."], ["Detalhes", "Fatos do caso, documentos e pontos controversos informados pelo profissional."], ["Estrutura", "Preliminares, mérito e pedidos, em tópicos."], ["Regras", "Não citar julgados sem fonte verificável; sinalizar o que precisa ser conferido."]].map(([k, v]) => (
                  <div key={k} className="grid gap-1 border-b border-offwhite/10 pb-4 sm:grid-cols-[7.5rem_1fr]"><dt className="font-bold text-neon">{k}</dt><dd className="text-offwhite/80">{v}</dd></div>
                ))}
              </dl>
              <p className="mt-6 leading-7 text-offwhite/65">Ao fornecer contexto e estabelecer critérios, o profissional direciona a ferramenta para uma resposta mais alinhada à tarefa jurídica.</p>
            </div>
          </div>
          <p className="mt-6 text-sm text-offwhite/55">Toda resposta gerada por inteligência artificial deve ser conferida e revisada pelo profissional responsável, respeitando o sigilo profissional.</p>
        </Wrap>
      </section>

      {/* O que vai aprender */}
      <section className="border-b border-offwhite/15 py-16 md:py-24">
        <Wrap>
          <Eyebrow>O que você vai aprender</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight md:text-5xl">Inteligência artificial aplicada à realidade da advocacia.</h2>
          <div className="mt-12 grid border-t border-offwhite/20 md:grid-cols-2 lg:grid-cols-3">
            {LEARN.map(([t, d], i) => (
              <article key={t} className="border-b border-offwhite/20 py-8 md:pr-8 lg:[&:nth-child(3n+2)]:px-8 lg:[&:nth-child(3n)]:pl-8">
                <span className="text-4xl font-black text-neon">0{i + 1}</span>
                <h3 className="mt-6 text-xl font-bold">{t}</h3>
                <p className="mt-3 leading-7 text-offwhite/65">{d}</p>
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      {/* Para quem */}
      <section className="border-b border-offwhite/15 bg-offwhite py-16 text-ink md:py-24">
        <Wrap className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">Desenvolvido para quem vive a realidade do Direito.</h2>
            <p className="mt-6 text-lg leading-8 text-ink/70">O curso é destinado a advogados, advogadas e profissionais do Direito que desejam incorporar inteligência artificial à rotina profissional.</p>
          </div>
          <ul className="border-t-2 border-ink">
            {["Profissionais que dedicam muito tempo às tarefas operacionais.", "Advogados que desejam organizar melhor seus processos.", "Profissionais que já utilizam IA, mas recebem respostas genéricas.", "Pessoas que desejam compreender as limitações e possibilidades da tecnologia.", "Profissionais que desejam incorporar IA à prática jurídica de maneira estruturada."].map((t) => (
              <li key={t} className="flex gap-4 border-b border-ink/20 py-5 text-lg font-medium"><span className="mt-2 size-3 shrink-0 bg-ink" aria-hidden="true" />{t}</li>
            ))}
          </ul>
        </Wrap>
        <Wrap><p className="mt-14 text-2xl font-extrabold md:text-3xl">Mais organização. Menos trabalho repetitivo. Mais tempo para a atividade estratégica da advocacia.</p></Wrap>
      </section>

      {/* Autoridade */}
      <section className="border-b border-offwhite/15 py-16 md:py-24">
        <Wrap className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-20">
          <div className="relative border-l-4 border-neon">
            <img src={photo} alt="Matheus Ravelly, advogado e criador do Método PODER" width={810} height={1140} loading="lazy" className="aspect-[810/1140] w-full object-cover object-top" />
          </div>
          <div>
            <Eyebrow>Seu professor</Eyebrow>
            <h2 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">Aprenda com quem aplica inteligência artificial na advocacia.</h2>
            <p className="mt-8 text-3xl font-black">MATHEUS RAVELLY</p>
            <p className="mt-1 font-bold text-neon">Advogado e criador do Método PODER.</p>
            <div className="mt-6 space-y-4 leading-7 text-offwhite/70">
              <p>Aprovado na OAB em 2021, Matheus Ravelly iniciou sua atuação na advocacia em 2022.</p>
              <p>Ao enfrentar os desafios da rotina jurídica, percebeu que grande parte do seu tempo era consumida por tarefas operacionais, pesquisas, análises de processos e elaboração de documentos.</p>
              <p>A partir de estudo, testes e aplicações práticas da inteligência artificial, desenvolveu uma metodologia própria para organizar a utilização dessas ferramentas no contexto jurídico. Assim nasceu o Método PODER.</p>
              <p>Hoje, compartilha essa metodologia com profissionais do Direito que desejam utilizar a inteligência artificial de forma mais estruturada, produtiva e responsável.</p>
            </div>
          </div>
        </Wrap>
      </section>


      {/* Depoimentos */}
      <section id="depoimentos" className="border-b border-offwhite/15 py-16 md:py-24">
        <div className="mx-auto max-w-[1100px] px-5 md:px-8">
          <div className="max-w-3xl">
            <Eyebrow>Depoimentos</Eyebrow>
            <h2 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">Quem já aplica a <span className="text-neon">inteligência artificial na advocacia</span> tem muito a dizer.</h2>
            <p className="mt-6 text-lg leading-8 text-offwhite/70">Conheça a experiência de profissionais do Direito que aprenderam a utilizar a inteligência artificial com método e passaram a incorporá-la à sua rotina jurídica.</p>
          </div>
          <div className="mt-14 grid gap-14 md:gap-20">
            {TESTIMONIALS.map((t) => (
              <figure key={t.id} className="border border-offwhite/15">
                <img src={t.img} alt={`${t.name}: “${t.quote}”`} width={t.w} height={t.h} loading="lazy" decoding="async" className="block h-auto w-full" style={{ aspectRatio: `${t.w} / ${t.h}` }} />
                <div className="border-t border-offwhite/15 p-6 md:p-10">
                  <span className="block text-6xl font-black leading-none text-neon" aria-hidden="true">“</span>
                  <blockquote className="mt-2 space-y-4 text-base leading-[1.75] text-offwhite/80 md:text-lg">
                    {t.paras.map((p, i) => (
                      <p key={i}>{p.map((part, j) => typeof part === "string" ? part : <strong key={j} className="font-bold text-neon">{part[0]}</strong>)}</p>
                    ))}
                  </blockquote>
                  <figcaption className="mt-8 border-t border-offwhite/15 pt-5"><p className="text-xl font-black">{t.name}</p><p className="text-sm font-bold uppercase tracking-[0.2em] text-offwhite/55">{t.role}</p></figcaption>
                </div>
              </figure>
            ))}
          </div>
          <div className="mt-16 flex flex-col items-start justify-between gap-8 border-t border-offwhite/20 pt-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h3 className="text-3xl font-extrabold leading-tight md:text-4xl">Dê o próximo passo na sua advocacia.</h3>
              <p className="mt-4 text-lg leading-8 text-offwhite/70">Aprenda a utilizar a inteligência artificial com método, estratégia e responsabilidade na sua rotina profissional.</p>
            </div>
            <BuyButton place="testimonials" className="w-full sm:w-auto">Quero participar da imersão</BuyButton>
          </div>
        </div>
      </section>

      {/* Tempo */}
      <section className="border-b border-offwhite/15 py-20 md:py-32">
        <Wrap>
          <h2 className="max-w-5xl text-5xl font-black leading-[1.02] md:text-7xl">Quanto vale uma hora do <span className="text-neon">seu trabalho?</span></h2>
          <div className="mt-10 grid gap-6 text-lg leading-8 text-offwhite/70 lg:grid-cols-2 lg:gap-16">
            <p>Quanto tempo da sua rotina é dedicado a tarefas repetitivas, pesquisas, organização de informações e elaboração de documentos?</p>
            <p>Aprender a utilizar inteligência artificial com método pode ajudar a reduzir parte desse esforço e permitir que você concentre sua atenção em atividades que exigem conhecimento, análise e estratégia jurídica.</p>
          </div>
          <p className="mt-12 border-t border-offwhite/20 pt-8 text-2xl font-extrabold md:text-4xl">Seu tempo também faz parte do valor da sua advocacia.</p>
        </Wrap>
      </section>

      {/* Oferta */}
      <section id="oferta" className="relative overflow-hidden border-b border-offwhite/15 py-16 md:py-24">
        <img src="/assets/simbolo-persona.png" alt="" aria-hidden="true" className="pointer-events-none absolute -bottom-16 -left-16 w-72 opacity-[0.07]" />
        <Wrap className="relative">
          <h2 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-5xl">Transforme a maneira como você utiliza inteligência artificial no Direito.</h2>
          <div className="mt-12 grid border border-neon lg:grid-cols-[1.1fr_.9fr]">
            <div className="border-b border-neon p-6 md:p-10 lg:border-b-0 lg:border-r">
              <p className="text-2xl font-black md:text-3xl">IA PARA PROFISSIONAIS DO DIREITO</p>
              <p className="mt-1 font-bold tracking-[0.2em] text-neon">MÉTODO PODER</p>
              <ul className="mt-8 grid gap-3">
                {["Mapa de ferramentas de IA.", "Fundamentos da inteligência artificial.", "Aplicação prática em um caso real.", "Criação de Skills.", "Método PODER completo.", "Acesso vitalício, conforme condições confirmadas."].map((t) => (
                  <li key={t} className="flex gap-3 border-b border-offwhite/10 pb-3"><span className="mt-2 size-2.5 shrink-0 bg-neon" aria-hidden="true" />{t}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-center p-6 md:p-10">
              <Price />
              <BuyButton place="offer" className="mt-8 w-full" />
              <p className="mt-4 text-sm text-offwhite/60">Você será direcionado à página de pagamento da Hotmart para concluir sua compra.</p>
            </div>
          </div>
        </Wrap>
      </section>

      {/* Garantia */}
      <section className="border-b border-offwhite/15 bg-neon py-16 text-ink md:py-24">
        <Wrap className="grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-16">
          <p className="text-[9rem] font-black leading-[0.8] md:text-[13rem]" aria-hidden="true">7</p>
          <div>
            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">Você tem 7 dias para conhecer o curso.</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8">Caso o conteúdo não corresponda às suas expectativas, você poderá solicitar o reembolso integral do investimento dentro do prazo de garantia de sete dias, conforme as condições da oferta.</p>
          </div>
        </Wrap>
      </section>

      {/* FAQ */}
      <section className="border-b border-offwhite/15 py-16 md:py-24">
        <Wrap className="grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-24">
          <div><Eyebrow>Perguntas frequentes</Eyebrow><h2 className="mt-4 text-4xl font-extrabold md:text-5xl">Antes de comprar.</h2></div>
          <div className="border-t border-offwhite/20">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group border-b border-offwhite/20 py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold focus-visible:outline-2 focus-visible:outline-neon">{q}<ChevronDown className="shrink-0 text-neon transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
                <p className="max-w-2xl pt-4 leading-7 text-offwhite/65">{a}</p>
              </details>
            ))}
          </div>
        </Wrap>
      </section>

      {/* Encerramento */}
      <section className="py-16 md:py-24">
        <Wrap className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
          <div>
            <h2 className="text-4xl font-black leading-tight md:text-6xl">Uma nova maneira de trabalhar começa <span className="text-neon">com método.</span></h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-offwhite/70">Aprenda a aplicar inteligência artificial à rotina jurídica e desenvolva uma forma mais organizada, estratégica e produtiva de trabalhar.</p>
          </div>
          <div>
            <Price label="IA para Profissionais do Direito" />
            <BuyButton place="closing" className="mt-6 w-full" />
            <Conditions />
          </div>
        </Wrap>
      </section>

      <footer className="border-t border-offwhite/15 py-10">
        <Wrap className="flex flex-col gap-6 text-sm text-offwhite/65 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <img src={logo} alt="PODER" width={918} height={178} loading="lazy" className="h-auto w-28" />
            <p>PODER — Mentorias e Treinamentos · <a href="mailto:contato@podermentoriasetreinamentos.com" className="underline">contato@podermentoriasetreinamentos.com</a></p>
            <p>Garantia de 7 dias e reembolso conforme as condições da oferta na Hotmart.</p>
          </div>
          <div className="flex flex-wrap gap-5">
            <Link to="/privacidade" className="font-bold text-offwhite underline">Política de Privacidade</Link>
            <button type="button" className="font-bold text-offwhite underline" onClick={() => window.dispatchEvent(new Event("poder:cookie-settings"))}>Preferências de cookies</button>
          </div>
        </Wrap>
      </footer>

      <div aria-hidden={!showBar} className={`fixed inset-x-0 bottom-0 z-40 border-t border-offwhite/20 bg-ink px-4 pt-3 transition-transform md:hidden ${showBar ? "translate-y-0" : "pointer-events-none translate-y-full"}`} style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
        <div className="flex items-center justify-between gap-3">
          <p className="text-xl font-black text-neon">R$ 97,00</p>
          <BuyButton place="sticky_mobile" className="min-h-12 flex-1 px-4 text-sm">Quero meu acesso</BuyButton>
        </div>
      </div>
    </main>
  );
}
