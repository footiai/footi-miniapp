export interface Bet {
  id: number;
  matchDate: string;
  countryName: string;
  leagueName: string;
  homeName: string;
  awayName: string;
  oddMarket: string;
  oddBet: string;
  oddLine: string;
  oddValue: string;
  probabilityGreen: string;
  result: 'Green' | 'Red' | 'Orange' | 'Black';
  statsScore: string;
  statsTotalGoals: number;
  bookmakerLink: string;
  justification?: string;
  homeTeamLogo?: string;
  awayTeamLogo?: string;
  confidence?: number;
  expectedValue?: number;
  leagueQuality?: 'A' | 'B' | 'C';
}

export interface SavedBet {
  id: number;
  label: string;
  oddValue: string;
  probabilityGreen: string;
  justification?: string;
  matchInfo: string;
  timestamp: number;
}

export const mockBets: Bet[] = [
  // GREEN BETS - Apostas vencedoras
  {
    id: 58163,
    matchDate: "2025-08-16T13:00:00.000Z",
    countryName: "Lithuania",
    leagueName: "Lithuania II Lyga",
    homeName: "FK Dainava Alytus II",
    awayName: "FKS Ukmerge",
    oddMarket: "Gols o/u",
    oddBet: "Over",
    oddLine: "3.000",
    oddValue: "1.925",
    probabilityGreen: "57.00000",
    result: "Green",
    statsScore: "1 - 3",
    statsTotalGoals: 4,
    bookmakerLink: "https://www.bet365.com/#/AC/B1/C1/D8/E179580348/F3/"
  },
  {
    id: 54015,
    matchDate: "2025-02-04T22:45:00.000Z",
    countryName: "Great Britain",
    leagueName: "England National League North",
    homeName: "Peterborough Sports",
    awayName: "Farsley Celtic",
    oddMarket: "Gols o/u",
    oddBet: "Under",
    oddLine: "3.000",
    oddValue: "1.800",
    probabilityGreen: "53.60000",
    result: "Green",
    statsScore: "2 - 0",
    statsTotalGoals: 2,
    bookmakerLink: "https://www.bet365.com/#/AC/B1/C1/D8/E168570023/F3/"
  },
  {
    id: 50424,
    matchDate: "2025-01-11T21:30:00.000Z",
    countryName: "Brazil",
    leagueName: "Brazil Campeonato Sergipano",
    homeName: "Dorense",
    awayName: "Falcon",
    oddMarket: "Gols o/u",
    oddBet: "Under",
    oddLine: "2.500",
    oddValue: "1.850",
    probabilityGreen: "83.10000",
    result: "Green",
    statsScore: "0 - 2",
    statsTotalGoals: 2,
    bookmakerLink: "https://www.bet365.com/#/AC/B1/C1/D8/E167876875/F3/"
  },
  {
    id: 47767,
    matchDate: "2024-07-27T18:30:00.000Z",
    countryName: "Sweden",
    leagueName: "Sweden Allsvenskan",
    homeName: "Malmo FF",
    awayName: "Sirius",
    oddMarket: "Gols o/u",
    oddBet: "Under",
    oddLine: "3.500",
    oddValue: "1.925",
    probabilityGreen: "65.80000",
    result: "Green",
    statsScore: "0 - 1",
    statsTotalGoals: 1,
    bookmakerLink: "https://www.bet365.com/#/AC/B1/C1/D8/E158796216/F3/"
  },

  // RED BETS - Apostas perdidas
  {
    id: 48031,
    matchDate: "2024-07-08T20:30:00.000Z",
    countryName: "Uruguay",
    leagueName: "Uruguay Reserve League",
    homeName: "Albion FC Reserves",
    awayName: "Deportivo Maldonado Reserves",
    oddMarket: "Gols o/u",
    oddBet: "Under",
    oddLine: "2.500",
    oddValue: "1.900",
    probabilityGreen: "65.80000",
    result: "Red",
    statsScore: "2 - 2",
    statsTotalGoals: 4,
    bookmakerLink: "https://www.bet365.com/#/AC/B1/C1/D8/E158366311/F3/"
  },
  {
    id: 56995,
    matchDate: "2022-08-21T22:00:00.000Z",
    countryName: "Chile",
    leagueName: "Chile Segunda",
    homeName: "General Velásquez",
    awayName: "Deportes Valdivia",
    oddMarket: "Gols o/u",
    oddBet: "Over",
    oddLine: "2.000",
    oddValue: "1.850",
    probabilityGreen: "49.20000",
    result: "Red",
    statsScore: "0 - 1",
    statsTotalGoals: 1,
    bookmakerLink: "https://www.bet365.com/#/AC/B1/C1/D8/E123952448/F3/"
  },
  {
    id: 46384,
    matchDate: "2023-06-01T12:30:00.000Z",
    countryName: "Myanmar (Burma)",
    leagueName: "Myanmar National League",
    homeName: "Sagaing United FC",
    awayName: "Hantharwady United",
    oddMarket: "Gols o/u",
    oddBet: "Under",
    oddLine: "3.000",
    oddValue: "1.825",
    probabilityGreen: "57.60000",
    result: "Red",
    statsScore: "3 - 2",
    statsTotalGoals: 5,
    bookmakerLink: "https://www.bet365.com/#/AC/B1/C1/D8/E138517308/F3/"
  },

  // ORANGE BETS - Push/Empate
  {
    id: 54206,
    matchDate: "2023-12-01T20:00:00.000Z",
    countryName: "Cyprus",
    leagueName: "Cyprus Division 1",
    homeName: "Othellos Athienou",
    awayName: "Omonia Nicosia",
    oddMarket: "Gols o/u",
    oddBet: "Under",
    oddLine: "3.000",
    oddValue: "1.775",
    probabilityGreen: "54.40000",
    result: "Orange",
    statsScore: "1 - 2",
    statsTotalGoals: 3,
    bookmakerLink: "https://www.bet365.com/#/AC/B1/C1/D8/E146651516/F3/"
  },
  {
    id: 49251,
    matchDate: "2025-04-13T23:35:00.000Z",
    countryName: "Argentina",
    leagueName: "Argentina Primera C Metropolitana",
    homeName: "CA Ituzaingo",
    awayName: "Central Cordoba de Rosario",
    oddMarket: "Gols o/u",
    oddBet: "Under",
    oddLine: "2.000",
    oddValue: "1.800",
    probabilityGreen: "47.70000",
    result: "Orange",
    statsScore: "0 - 2",
    statsTotalGoals: 2,
    bookmakerLink: "https://www.bet365.com/#/AC/B1/C1/D8/E172745472/F3/"
  },
  {
    id: 47719,
    matchDate: "2025-06-26T20:00:00.000Z",
    countryName: "Senegal",
    leagueName: "Senegal Premier League",
    homeName: "Teungueth FC",
    awayName: "US Ouakam",
    oddMarket: "Gols o/u",
    oddBet: "Under",
    oddLine: "2.000",
    oddValue: "1.900",
    probabilityGreen: "51.60000",
    result: "Orange",
    statsScore: "2 - 0",
    statsTotalGoals: 2,
    bookmakerLink: "https://www.bet365.com/#/AC/B1/C1/D8/E176852757/F3/"
  },

  // BLACK BETS - Aguardando resultado ou não aconteceu
  {
    id: 58490,
    matchDate: "2025-09-04T02:00:00.000Z",
    countryName: "USA",
    leagueName: "USA USL League One",
    homeName: "Westchester SC",
    awayName: "Richmond Kickers",
    oddMarket: "Gols o/u",
    oddBet: "Over",
    oddLine: "2.500",
    oddValue: "1.825",
    probabilityGreen: "68.00000",
    result: "Black",
    statsScore: "",
    statsTotalGoals: 0,
    bookmakerLink: "https://www.bet365.com/#/AC/B1/C1/D8/E179580348/F3/"
  },
  {
    id: 58487,
    matchDate: "2025-09-03T14:45:00.000Z",
    countryName: "Singapore",
    leagueName: "Singapore National Football League Div 1",
    homeName: "Project Vaults Oxley SC",
    awayName: "Singapore Cricket Club",
    oddMarket: "Gols o/u",
    oddBet: "Under",
    oddLine: "3.500",
    oddValue: "1.900",
    probabilityGreen: "77.80000",
    result: "Black",
    statsScore: "",
    statsTotalGoals: 0,
    bookmakerLink: "https://www.bet365.com/#/AC/B1/C1/D8/E179580348/F3/"
  },
  {
    id: 58486,
    matchDate: "2025-09-02T18:00:00.000Z",
    countryName: "Argentina",
    leagueName: "Argentina Reserve League",
    homeName: "Estrella del Sur Reserves",
    awayName: "General Lamadrid Reserves",
    oddMarket: "Gols o/u",
    oddBet: "Over",
    oddLine: "2.500",
    oddValue: "1.925",
    probabilityGreen: "71.00000",
    result: "Black",
    statsScore: "",
    statsTotalGoals: 0,
    bookmakerLink: "https://www.bet365.com/#/AC/B1/C1/D8/E179580348/F3/"
  }
];

export const getResultColor = (result: string): string => {
  switch (result) {
    case 'Green':
      return 'bg-green-500';
    case 'Red':
      return 'bg-red-500';
    case 'Orange':
      return 'bg-orange-500';
    case 'Black':
      return 'bg-gray-500';
    default:
      return 'bg-gray-300';
  }
};

export const getResultText = (result: string): string => {
  switch (result) {
    case 'Green':
      return 'Venceu';
    case 'Red':
      return 'Perdeu';
    case 'Orange':
      return 'Push';
    case 'Black':
      return 'Aguardando';
    default:
      return 'Desconhecido';
  }
};
