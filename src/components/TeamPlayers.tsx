import {useQuery} from "@tanstack/react-query";
import {getTeamPlayers} from "#/api.ts";
import type {GameTeam} from "#/types.ts";
import {PlayerItem} from "#/components/PlayerItem.tsx";

type TeamPlayersProps = {
    team: GameTeam
}

export const TeamPlayers = ({ team }: TeamPlayersProps) => {
    const { data, isLoading, error } = useQuery({
        queryKey: ['players', team.teamCode],
        queryFn: async () => await getTeamPlayers(team.teamCode)
    });

    if (isLoading) return <div>Loading...</div>

    return (
        <div className="flex flex-col items-center">
            <img className="w-64" src={team.logo} alt={team.fullName} />
            <h4 className="text-xl font-bold">{team.fullName}</h4>

            <p>Player stats (5 last games)</p>

            <ul className="list">
                {data?.map(player => <PlayerItem player={player} key={player.id} />)}
            </ul>
        </div>
    )
}
