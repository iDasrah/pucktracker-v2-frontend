import type {Player} from "#/types.ts";
import {useQuery} from "@tanstack/react-query";
import {getPlayerStats} from "#/api.ts";

type PlayerItemProps = {
    player: Player;
}

export const PlayerItem = ({ player }: PlayerItemProps) => {
    const { data: stats, isLoading } = useQuery({
        queryKey: ['playerStats', player.id],
        queryFn: async () => getPlayerStats(player.id)
    });

    if (isLoading) return <div>Loading...</div>

    return (
        <li className="list-row items-center">
            <div>
                <img className="size-10" src={player.photo} alt={player.fullName} />
            </div>
            <p>{player.fullName}</p>
            <p>{stats?.last5GamesGoals} G</p>
            <p>{stats?.last5GamesAssists} A</p>
            <p>{stats?.last5GamesPoints} P</p>
            <p>{player.position.toLowerCase()}</p>
        </li>
    )
}
