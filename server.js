const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Log simple de chaque requête
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// "Base de données" en mémoire
let taches = [
  { id: 1, titre: 'Apprendre Express', faite: false },
  { id: 2, titre: 'Créer une API', faite: false },
];
let prochainId = 3;

// Routes API
app.get('/api/taches', (req, res) => {
  res.json(taches);
});

app.get('/api/taches/:id', (req, res) => {
  const tache = taches.find((t) => t.id === Number(req.params.id));
  if (!tache) return res.status(404).json({ erreur: 'Tâche introuvable' });
  res.json(tache);
});

app.post('/api/taches', (req, res) => {
  const { titre } = req.body;
  if (!titre || typeof titre !== 'string') {
    return res.status(400).json({ erreur: 'Le champ "titre" est requis' });
  }
  const tache = { id: prochainId++, titre, faite: false };
  taches.push(tache);
  res.status(201).json(tache);
});

app.patch('/api/taches/:id', (req, res) => {
  const tache = taches.find((t) => t.id === Number(req.params.id));
  if (!tache) return res.status(404).json({ erreur: 'Tâche introuvable' });
  if (typeof req.body.faite === 'boolean') tache.faite = req.body.faite;
  if (typeof req.body.titre === 'string') tache.titre = req.body.titre;
  res.json(tache);
});

app.delete('/api/taches/:id', (req, res) => {
  const avant = taches.length;
  taches = taches.filter((t) => t.id !== Number(req.params.id));
  if (taches.length === avant) {
    return res.status(404).json({ erreur: 'Tâche introuvable' });
  }
  res.status(204).end();
});

// Route 404
app.use((req, res) => {
  res.status(404).json({ erreur: 'Route introuvable' });
});

// Gestion d'erreurs globale
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ erreur: 'Erreur interne du serveur' });
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
