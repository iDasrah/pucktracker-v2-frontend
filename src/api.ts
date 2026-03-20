import type {Game} from "#/types.ts";

export const getTodayGames = async () => {
    const url = `${import.meta.env.VITE_API_URL}/today`;
    const res = await fetch(url);
    return (await res.json()) as Game[];
}