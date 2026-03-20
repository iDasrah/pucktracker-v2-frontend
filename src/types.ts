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