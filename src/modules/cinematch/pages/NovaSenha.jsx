import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { traduzirErroAuth, useAuth } from '../../../shared/auth/AuthProvider.jsx';
import { supabase } from '../../../shared/lib/supabase.js';
import CampoSenha from '../../../shared/ui/CampoSenha.jsx';
import { useToast } from '../../../shared/ui/Toast.jsx';
import Estourando from '../components/bomboniere/Estourando.jsx';

// Destino do link "Esqueci minha senha". O Supabase lê o link e já deixa a pessoa logada
// numa sessão de recuperação; aqui ela só escolhe a senha nova.
export default function NovaSenha() {
  const { carregando, user } = useAuth();
  const navigate = useNavigate();
  const mostrarAviso = useToast();
  const [senha, setSenha] = useState('');
  const [confirmacao, setConfirmacao] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState(null);

  if (carregando) {
    return (
      <div className="grid min-h-[50vh] place-items-center">
        <Estourando texto="Conferindo o link…" />
      </div>
    );
  }

  if (!user) {
    return (
      <section className="bm-papel mx-auto mt-4 w-full max-w-md p-6 text-center sm:mt-8 sm:p-8">
        <h1 className="text-balance font-letreiro text-3xl leading-tight sm:text-4xl">Este link não vale mais</h1>
        <p className="mt-3 text-bm-caramelo">
          Os links para criar uma senha nova valem por pouco tempo e só funcionam uma vez. Peça outro e use o mais recente.
        </p>
        <Link to="/cinematch/login" state={{ modo: 'recuperar' }} className="bm-botao mt-6 w-full sm:w-auto">
          Pedir um novo link
        </Link>
      </section>
    );
  }

  const salvar = async (e) => {
    e.preventDefault();
    setErro(null);
    if (senha !== confirmacao) {
      setErro('As duas senhas não são iguais. Digite a mesma senha nos dois campos.');
      return;
    }
    setEnviando(true);
    const { error } = await supabase.auth.updateUser({ password: senha });
    setEnviando(false);
    if (error) {
      setErro(traduzirErroAuth(error.message));
      return;
    }
    mostrarAviso('Senha nova salva. Use ela da próxima vez que entrar.');
    navigate('/cinematch', { replace: true });
  };

  return (
    <section className="bm-papel mx-auto mt-4 w-full max-w-md p-6 sm:mt-8 sm:p-8">
      <h1 className="font-letreiro text-4xl text-bm-cereja-escuro">Nova senha</h1>
      <p className="mt-2 text-bm-caramelo">
        Escolha a senha que você vai usar para entrar no CineMatch com <strong className="text-bm-chocolate">{user.email}</strong>.
      </p>

      <form onSubmit={salvar} className="mt-6 space-y-4">
        <div>
          <label htmlFor="nova-senha" className="bm-rotulo">
            Senha nova
          </label>
          <CampoSenha
            id="nova-senha"
            variante="bomboniere"
            required
            minLength={6}
            autoFocus
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            autoComplete="new-password"
            aria-describedby="nova-senha-dica"
          />
          <p id="nova-senha-dica" className="bm-dica mt-1.5">
            Pelo menos 6 caracteres.
          </p>
        </div>
        <div>
          <label htmlFor="nova-senha-confirmacao" className="bm-rotulo">
            Repita a senha nova
          </label>
          <CampoSenha
            id="nova-senha-confirmacao"
            variante="bomboniere"
            required
            minLength={6}
            value={confirmacao}
            onChange={(e) => setConfirmacao(e.target.value)}
            autoComplete="new-password"
          />
        </div>

        {erro && (
          <p role="alert" className="rounded-xl border-2 border-bm-vinho/30 bg-bm-rosa-claro px-4 py-3 text-sm font-semibold text-bm-vinho">
            {erro}
          </p>
        )}

        <button type="submit" className="bm-botao w-full" disabled={enviando}>
          {enviando ? 'Salvando…' : 'Salvar senha nova'}
        </button>
      </form>
    </section>
  );
}
