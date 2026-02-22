import { z } from 'zod';
import { teams, players, matches } from '../data/champions.js';

// Esquemas de Validação
const teamSchema = z.object({
  name: z.string(),
  country: z.string().optional().default('0'),
  stadium: z.string().optional().default('0')
});

const playerSchema = z.object({
  name: z.string(),
  teamId: z.number(),
  position: z.string().optional().default('0'),
  nationality: z.string().optional().default('0')
});

const matchSchema = z.object({
  homeTeamId: z.number(),
  awayTeamId: z.number(),
  score: z.string().optional().default('0-0'),
  date: z.string().optional().default('0'),
  stage: z.string().optional().default('0')
});

export const championsController = {
  // Equipes
  getAllTeams: (req, res) => res.json(teams),
  
  getTeamById: (req, res) => {
    const team = teams.find(t => t.id === Number(req.params.id));
    if (!team) return res.status(404).json({ message: "Equipe não encontrada" });
    res.json(team);
  },

  createTeam: (req, res) => {
    try {
      const data = teamSchema.parse(req.body);
      const newTeam = { id: teams.length + 1, ...data };
      teams.push(newTeam);
      res.status(201).json(newTeam);
    } catch (error) {
      res.status(400).json({ error: error.errors });
    }
  },

  // Jogadores
  getAllPlayers: (req, res) => res.json(players),
  
  getPlayerById: (req, res) => {
    const player = players.find(p => p.id === Number(req.params.id));
    if (!player) return res.status(404).json({ message: "Jogador não encontrado" });
    res.json(player);
  },

  createPlayer: (req, res) => {
    try {
      const data = playerSchema.parse(req.body);
      const newPlayer = { id: players.length + 1, ...data };
      players.push(newPlayer);
      res.status(201).json(newPlayer);
    } catch (error) {
      res.status(400).json({ error: error.errors });
    }
  },

  // Partidas
  getAllMatches: (req, res) => res.json(matches),
  
  getMatchById: (req, res) => {
    const match = matches.find(m => m.id === Number(req.params.id));
    if (!match) return res.status(404).json({ message: "Partida não encontrada" });
    res.json(match);
  },

  createMatch: (req, res) => {
    try {
      const data = matchSchema.parse(req.body);
      const newMatch = { id: matches.length + 1, ...data };
      matches.push(newMatch);
      res.status(201).json(newMatch);
    } catch (error) {
      res.status(400).json({ error: error.errors });
    }
  }
};
