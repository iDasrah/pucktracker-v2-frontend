export type Game = {
    id: number;
    startTimeUTC: Date;
    awayTeam: GameTeam;
    homeTeam: GameTeam;
}

export type GameTeam = {
    teamCode: string;
    fullName: string;
    logo: string;
}

export type Player = {
    id: number;
    fullName: string;
    photo: string;
    teamCode: string;
    position: 'FORWARD' | 'DEFENSEMAN' | 'GOALIE';
}

export type PlayerStats = {
    id: number;
    last5GamesPoints: number;
    last5GamesAssists: number;
    last5GamesGoals: number;
    seasonPoints: number;
    seasonAssists: number;
    seasonGoals: number;
    careerPoints: number;
    careerAssists: number;
    careerGoals: number;
    playerId: number;
}