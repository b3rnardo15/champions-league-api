import express from 'express';
import cors from 'cors';
import championsRoutes from './routes/championsRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas
app.use('/api', championsRoutes);

// Rota raiz
app.get('/', (req, res) => {
  res.json({
    message: "Bem-vindo à API da Champions League!",
    endpoints: {
      teams: "/api/teams",
      players: "/api/players",
      matches: "/api/matches"
    }
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
