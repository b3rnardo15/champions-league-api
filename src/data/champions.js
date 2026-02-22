export const teams = [
  { id: 1, name: "Real Madrid", country: "Spain", stadium: "Santiago Bernabéu" },
  { id: 2, name: "Manchester City", country: "England", stadium: "Etihad Stadium" },
  { id: 3, name: "Bayern Munich", country: "Germany", stadium: "Allianz Arena" },
  { id: 4, name: "Paris Saint-Germain", country: "France", stadium: "Parc des Princes" },
  { id: 5, name: "Liverpool", country: "England", stadium: "Anfield" },
  { id: 6, name: "Barcelona", country: "Spain", stadium: "Camp Nou" },
  { id: 7, name: "Inter Milan", country: "Italy", stadium: "San Siro" },
  { id: 8, name: "Bayer Leverkusen", country: "Germany", stadium: "BayArena" }
];

export const players = [
  { id: 1, name: "Vinícius Júnior", teamId: 1, position: "Forward", nationality: "Brazil" },
  { id: 2, name: "Erling Haaland", teamId: 2, position: "Forward", nationality: "Norway" },
  { id: 3, name: "Harry Kane", teamId: 3, position: "Forward", nationality: "England" },
  { id: 4, name: "Kylian Mbappé", teamId: 1, position: "Forward", nationality: "France" },
  { id: 5, name: "Kevin De Bruyne", teamId: 2, position: "Midfielder", nationality: "Belgium" },
  { id: 6, name: "Jude Bellingham", teamId: 1, position: "Midfielder", nationality: "England" }
];

export const matches = [
  { id: 1, homeTeamId: 1, awayTeamId: 2, score: "3-3", date: "2024-04-09", stage: "Quarter-finals" },
  { id: 2, homeTeamId: 3, awayTeamId: 4, score: "2-0", date: "2024-03-08", stage: "Round of 16" },
  { id: 3, homeTeamId: 5, awayTeamId: 6, score: "4-0", date: "2019-05-07", stage: "Semi-finals" }
];
