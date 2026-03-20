import type {Game, GameTeam, Player, PlayerStats} from "#/types.ts";

export const getTodayGames = async () => {
    const url = `${import.meta.env.VITE_API_URL}/today`;
    const res = await fetch(url);
    return (await res.json()) as Game[];
}

export const getGame = async (gameId: number) => {
    const url = `${import.meta.env.VITE_API_URL}/games/${gameId}`;
    const res = await fetch(url);
    return (await res.json()) as Game;
}

export const getTeamPlayers = async (teamCode: string) => {
    const url = `${import.meta.env.VITE_API_URL}/teams/${teamCode}/players`;
    const res = await fetch(url);
    return (await res.json()) as Player[];
}

export const getPlayerStats = async (playerId: number) => {
    const url = `${import.meta.env.VITE_API_URL}/players/${playerId}/stats`;
    const res = await fetch(url);

    return (await res.json()) as PlayerStats;
}

export const getTeam = async (teamCode: string) => {
    const url = `${import.meta.env.VITE_API_URL}/teams/${teamCode}`;
    const res = await fetch(url);

    return (await res.json()) as GameTeam;
}