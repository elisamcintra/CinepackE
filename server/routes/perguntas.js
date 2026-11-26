// Perguntas rápidas (só toques): ver perguntasService.js.
import { Router } from 'express';
import { requireAuth } from '../lib/auth.js';
import { POR_RODADA, proximasPerguntas, responder, resumoPerguntas } from '../services/perguntasService.js';
import { talvezAtualizarPerfil } from './userTitles.js';

const router = Router();
router.use(requireAuth);

// GET /api/perguntas  -> a próxima rodada (10 perguntas), quantas faltam e a taxa de aprovação
router.get('/', async (req, res) => {
  const quantidade = Math.min(Math.max(Number(req.query.quantidade) || POR_RODADA, 1), 20);
  res.json(await proximasPerguntas(req.db, req.user.id, quantidade));
});

// GET /api/perguntas/resumo  -> rápido (sem calcular a influência): para o aviso em "Para você" e "Meu gosto"
router.get('/resumo', async (req, res) => {
  res.json(await resumoPerguntas(req.db));
});

// POST /api/perguntas/resposta  { tipo, tmdb_id, pergunta: 'gostou'|'parou', resposta: uma das opções fixas }
router.post('/resposta', async (req, res) => {
  const r = await responder(req.db, req.user.id, req.body);
  const perfilAtualizando = await talvezAtualizarPerfil(req).catch(() => false);
  res.json({ ...r, perfil_atualizando: perfilAtualizando });
});

export default router;
