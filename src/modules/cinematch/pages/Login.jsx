import { useState } from 'react';
import { Navigate, useLocation } from 'react-router';
import { jaEntrouNesteAparelho, traduzirErroAuth, useAuth } from '../../../shared/auth/AuthProvider.jsx';
import { supabase } from '../../../shared/lib/supabase.js';
import CampoSenha from '../../../shared/ui/CampoSenha.jsx';
import BaldeMatch from '../components/bomboniere/BaldeMatch.jsx';
import { IconeCadeado, IconeSeta } from '../components/bomboniere/Icones.jsx';
import SenhaExemplo from '../components/bomboniere/SenhaExemplo.jsx';

// Quase todo mundo chega por convite: quem nunca entrou neste aparelho vê "Criar conta" primeiro.
const MODOS = [
  { id: 'criar', texto: 'Criar conta' },
  { id: 'entrar', texto: 'Entrar' },
];

const BOTAO = {
  criar: { texto: 'Criar minha conta', ocupado: 'Criando conta…' },
  entrar: { texto: 'Entrar', ocupado: 'Entrando…' },
  recuperar: { texto: 'Enviar link', ocupado: 'Enviando…' },
};

const ESTILO_MENSAGEM = {
  erro: 'border-2 border-bm-vinho/30 bg-bm-rosa-claro text-bm-vinho',
  ok: 'bg-bm-menta-claro text-bm-menta',
  info: 'bg-bm-palha text-bm-chocolate',
};

const CARDAPIO = [
  'Só títulos verificados na Netflix Brasil',
  'Um perfil de gosto que entende nuances',
  'O motivo de cada recomendação, e o que o público achou',
];

export default function Login() {
  const { configurado, user } = useAuth();
  const location = useLocation();
  // 'criar' | 'entrar' | 'recuperar' (o link "Pedir um novo link" da tela de nova senha abre direto em 'recuperar')
  const [modo, setModo] = useState(() => location.state?.modo || (jaEntrouNesteAparelho() ? 'entrar' : 'criar'));
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [nome, setNome] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [abrindoGoogle, setAbrindoGoogle] = useState(false);
  const [mensagem, setMensagem] = useState(null); // { tipo: 'erro' | 'ok' | 'info', texto }

  if (!configurado) return <Navigate to="/cinematch/configuracao" replace />;
  if (user) return <Navigate to={location.state?.de || '/cinematch'} replace />;

  const trocarModo = (novo) => {
    setModo(novo);
    setMensagem(null);
  };

  const enviar = async (e) => {
    e.preventDefault();
    setMensagem(null);
    setEnviando(true);
    try {
      if (modo === 'entrar') {
        const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
        if (error) throw error;
      } else if (modo === 'recuperar') {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/cinematch/nova-senha`,
        });
        if (error) throw error;
        // A resposta é a mesma exista a conta ou não (o Supabase não revela quem tem conta)
        setMensagem({
          tipo: 'ok',
          texto: `Pronto! Se existir uma conta com ${email}, o link chega em alguns minutos. Confira também a caixa de spam.`,
        });
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password: senha,
          options: { data: { full_name: nome.trim() || undefined }, emailRedirectTo: `${window.location.origin}/cinematch` },
        });
        // Email já cadastrado: com a confirmação de email ligada, o Supabase devolve sucesso sem "identities"
        const jaTemConta = /already registered/i.test(error?.message || '') || (data?.user && data.user.identities?.length === 0);
        if (jaTemConta) {
          setModo('entrar');
          setMensagem({ tipo: 'info', texto: 'Este email já tem conta. Digite sua senha para entrar.' });
          return;
        }
        if (error) throw error;
        if (!data.session) {
          setModo('entrar');
          setMensagem({
            tipo: 'ok',
            texto: `Conta criada! Enviamos um link de confirmação para ${email}. Abra o email, clique no link e depois entre aqui.`,
          });
        }
      }
    } catch (e) {
      setMensagem({ tipo: 'erro', texto: traduzirErroAuth(e.message) });
    } finally {
      setEnviando(false);
    }
  };

  const google = async () => {
    setMensagem(null);
    setAbrindoGoogle(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/cinematch` },
    });
    // Se deu certo, o navegador já está indo para o Google; só volta aqui em caso de erro
    if (error) {
      setAbrindoGoogle(false);
      setMensagem({ tipo: 'erro', texto: traduzirErroAuth(error.message) });
    }
  };

  const recuperando = modo === 'recuperar';

  return (
    // Celular e tablet: quadro → vitrine (exemplo) → pedido (cadastro) → cardápio, numa coluna estreita como app.
    // Computador (lg): quadro em largura total; embaixo, o balcão com o pedido à esquerda e a vitrine à direita.
    <div className="mx-auto max-w-xl space-y-6 lg:max-w-none lg:space-y-9">
      {/* Quadro de cardápio com a promessa */}
      <section className="bm-quadro px-5 py-6 sm:px-8 sm:py-7 lg:flex lg:items-end lg:justify-between lg:gap-12 lg:px-11 lg:py-10">
        <h1 className="text-balance font-letreiro text-[2.25rem] leading-[1.02] sm:text-5xl lg:text-[3.25rem] lg:leading-[1] xl:text-[4.25rem] xl:leading-[0.98]">
          O que assistir hoje, de verdade.
        </h1>
        <p className="mt-3 text-bm-creme sm:text-lg lg:mt-0 lg:max-w-[21rem] lg:pb-2 lg:text-xl">
          Filmes e séries que estão <strong className="text-bm-manteiga">na sua Netflix</strong>, escolhidos pelo seu gosto real.
        </p>
      </section>

      {/* Balcão: vitrine com o exemplo e o pedido */}
      <div className="grid gap-6 lg:grid-cols-2 lg:items-start lg:gap-14 xl:grid-cols-[520px_1fr]">
        {/* Vitrine. Celular: balde e senha lado a lado. Computador: senha no alto à direita, balde embaixo à esquerda. */}
        <figure
          aria-label="Exemplo de recomendação"
          className="relative flex items-end gap-3 px-1 sm:gap-5 lg:order-2 lg:block lg:min-h-[500px] lg:px-0 xl:min-h-[440px]"
        >
          <BaldeMatch
            valor={92}
            decorativo
            className="w-[40%] shrink-0 sm:w-[38%] lg:absolute lg:bottom-0 lg:left-0 lg:w-[min(280px,52%)]"
          />
          <SenhaExemplo className="min-w-0 flex-1 self-start lg:absolute lg:right-2 lg:top-3 lg:w-[min(340px,62%)]" />
        </figure>

        <section className="bm-papel p-5 sm:p-7 lg:order-1" aria-labelledby="pedido-titulo">
          <h2 id="pedido-titulo" className="font-letreiro text-2xl text-bm-cereja-escuro sm:text-[1.75rem]">
            {recuperando ? 'Criar uma senha nova' : 'Faça seu pedido'}
          </h2>

          {recuperando ? (
            <p className="mt-2 text-bm-caramelo">Digite o email da sua conta. Enviamos um link para você escolher uma senha nova.</p>
          ) : (
            <>
              <div role="group" aria-label="Escolha como continuar" className="mt-4 grid grid-cols-2 gap-1 rounded-full bg-bm-palha p-1">
                {MODOS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={modo === m.id}
                    onClick={() => trocarModo(m.id)}
                    className={`h-11 rounded-full px-3 font-extrabold transition ${
                      modo === m.id ? 'bg-bm-cereja text-bm-balde' : 'text-bm-chocolate hover:bg-bm-balde/70'
                    }`}
                  >
                    {m.texto}
                  </button>
                ))}
              </div>

              <button onClick={google} disabled={abrindoGoogle} className="bm-botao-secundario mt-5 w-full">
                <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
                  <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
                  <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
                  <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
                  <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 38.2 44 33 44 24c0-1.3-.1-2.4-.4-3.5z" />
                </svg>
                {abrindoGoogle ? 'Abrindo o Google…' : modo === 'criar' ? 'Criar conta com Google' : 'Entrar com Google'}
              </button>

              <div className="my-5 flex items-center gap-3 text-sm font-semibold text-bm-caramelo">
                <span aria-hidden="true" className="h-0.5 flex-1 bg-bm-chocolate/15" /> ou com email{' '}
                <span aria-hidden="true" className="h-0.5 flex-1 bg-bm-chocolate/15" />
              </div>
            </>
          )}

          <form onSubmit={enviar} className={`space-y-4 ${recuperando ? 'mt-5' : ''}`}>
            {modo === 'criar' && (
              <div>
                <label htmlFor="login-nome" className="bm-rotulo">
                  Como podemos te chamar? <span className="font-semibold text-bm-caramelo">(opcional)</span>
                </label>
                <input id="login-nome" className="bm-campo" value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="given-name" />
              </div>
            )}
            <div>
              <label htmlFor="login-email" className="bm-rotulo">
                Email
              </label>
              <input
                id="login-email"
                className="bm-campo"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
            {!recuperando && (
              <div>
                <div className="mb-1.5 flex items-baseline justify-between gap-3">
                  <label htmlFor="login-senha" className="bm-rotulo mb-0">
                    Senha
                  </label>
                  {modo === 'entrar' && (
                    <button type="button" onClick={() => trocarModo('recuperar')} className="bm-link -my-3 py-3 text-sm">
                      Esqueci minha senha
                    </button>
                  )}
                </div>
                <CampoSenha
                  id="login-senha"
                  variante="bomboniere"
                  required
                  minLength={6}
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  autoComplete={modo === 'entrar' ? 'current-password' : 'new-password'}
                  aria-describedby={modo === 'criar' ? 'login-senha-dica' : undefined}
                />
                {modo === 'criar' && (
                  <p id="login-senha-dica" className="bm-dica mt-1.5">
                    Pelo menos 6 caracteres. É uma senha só do CineMatch.
                  </p>
                )}
              </div>
            )}

            {mensagem && (
              <p
                role={mensagem.tipo === 'erro' ? 'alert' : 'status'}
                className={`rounded-xl px-4 py-3 text-sm font-semibold ${ESTILO_MENSAGEM[mensagem.tipo]}`}
              >
                {mensagem.texto}
              </p>
            )}

            <button type="submit" className="bm-botao w-full" disabled={enviando}>
              {enviando ? BOTAO[modo].ocupado : BOTAO[modo].texto}
            </button>
          </form>

          {recuperando ? (
            <p className="mt-5 text-center">
              <button type="button" onClick={() => trocarModo('entrar')} className="bm-link -my-3 inline-flex items-center gap-1.5 py-3">
                <IconeSeta voltar tamanho={16} /> Voltar para entrar
              </button>
            </p>
          ) : (
            <p className="mt-4 flex items-center justify-center gap-2 text-center text-sm font-semibold text-bm-caramelo">
              <IconeCadeado tamanho={16} />
              Nunca pedimos sua senha da Netflix.
            </p>
          )}
        </section>
      </div>

      {/* Cardápio: o que vem incluso */}
      <section aria-labelledby="cardapio-titulo" className="bm-papel px-5 py-6 sm:px-8 lg:grid lg:grid-cols-[16rem_1fr] lg:items-center lg:gap-10 lg:px-11 lg:py-8">
        <h2 id="cardapio-titulo" className="font-letreiro text-2xl sm:text-3xl">
          No cardápio
        </h2>
        <ul className="mt-4 space-y-3 lg:mt-0">
          {CARDAPIO.map((item) => (
            <li key={item} className="flex items-baseline gap-2 sm:text-lg">
              <span>{item}</span>
              <span aria-hidden="true" className="hidden min-w-6 flex-1 translate-y-[-0.3em] border-b-[3px] border-dotted border-bm-chocolate/35 sm:block" />
              <span className="shrink-0 font-letreiro text-sm text-bm-cereja-escuro sm:text-base">incluso</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
