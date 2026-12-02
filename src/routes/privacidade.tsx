import { createFileRoute, Link } from "@tanstack/react-router";

const logo = "/assets/poder-logo.png";

export const Route = createFileRoute("/privacidade")({
  head: () => ({ meta: [
    { title: "Política de Privacidade | PODER" },
    { name: "description", content: "Informações sobre o uso de dados na inscrição para as imersões gratuitas da PODER." },
    { property: "og:title", content: "Política de Privacidade | PODER" },
    { property: "og:description", content: "Como os dados de inscrição nas imersões gratuitas da PODER são utilizados." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ]}), component: Privacy,
});

function Privacy() {
  return <main className="min-h-screen bg-background text-foreground"><header className="border-b-2 border-foreground"><div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4"><Link to="/" className="logo-frame"><img src={logo} alt="PODER" className="h-8 w-auto" /></Link><Link to="/" className="font-bold underline">Voltar à página do curso</Link></div></header><article className="mx-auto max-w-4xl px-5 py-12 md:py-20"><p className="text-xs font-black uppercase">Privacidade</p><h1 className="mt-4 text-4xl font-black md:text-6xl">Como usamos seus dados.</h1><div className="prose-poder mt-12"><section><h2>Dados coletados</h2><p>Esta página não possui formulário. A compra é feita diretamente na Hotmart, que trata os dados de pagamento conforme a própria política. Dados de cadastros feitos anteriormente em campanhas da PODER (nome, telefone, cidade, e-mail, consentimento, data e origem) continuam armazenados em ambiente privado.</p></section><section><h2>Finalidade</h2><p>Os dados de cadastros anteriores são utilizados apenas para as finalidades informadas no momento do consentimento.</p></section><section><h2>Encaminhamento administrativo</h2><p>Os dados do cadastro são armazenados em ambiente privado e encaminhados aos responsáveis pela campanha por e-mail e WhatsApp Business. As integrações só serão ativadas após a validação dos remetentes, permissões e fornecedores.</p></section><section><h2>Pixel da Meta</h2><p>Usamos o Pixel da Meta (Facebook/Instagram) para medir visitas a esta página, reproduções do vídeo e cliques nos botões de compra, e para melhorar nossos anúncios. São enviados à Meta dados técnicos do navegador e os eventos de navegação, sem dados pessoais digitados por você. Em regiões que exigem consentimento, o Pixel só é ativado após você aceitar. Você pode mudar sua escolha a qualquer momento em <button type="button" className="font-bold underline" onClick={() => window.dispatchEvent(new Event("poder:cookie-settings"))}>Preferências de cookies</button>; o sinal Global Privacy Control do navegador também é respeitado.</p></section><section className="border-2 border-foreground bg-neon p-6"><h2>Informações pendentes de aprovação</h2><p>A identificação completa do controlador, o canal oficial para solicitações, o prazo de retenção e a base legal definitiva ainda precisam ser informados e aprovados pelo responsável antes da publicação desta página.</p></section><section><h2>Seus direitos</h2><p>Você poderá solicitar informações, correção ou eliminação de dados pelo canal oficial que será indicado pelo controlador antes da publicação.</p></section></div></article></main>;
}
