import express from 'express';
import { championsController } from '../controllers/championsController.js';

const router = express.Router();

// Rotas de Equipes
router.get('/teams', championsController.getAllTeams);
router.get('/teams/:id', championsController.getTeamById);
router.post('/teams', championsController.createTeam);

// Rotas de Jogadores
router.get('/players', championsController.getAllPlayers);
router.get('/players/:id', championsController.getPlayerById);
router.post('/players', championsController.createPlayer);

// Rotas de Partidas
router.get('/matches', championsController.getAllMatches);
router.get('/matches/:id', championsController.getMatchById);
router.post('/matches', championsController.createMatch);

export default router;
