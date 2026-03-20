import { createFileRoute } from '@tanstack/react-router'
import {getGame} from "#/api.ts";
import {format} from "date-fns";
import {TeamPlayers} from "#/components/TeamPlayers.tsx";

export const Route = createFileRoute('/games/$gameId')({
    component: RouteComponent,
    loader: async ({ params }) => getGame(Number(params.gameId))
})

function RouteComponent() {
    const game = Route.useLoaderData();

    return <main className="px-4">
        <h1 className="text-3xl font-bold mb-6">{game.homeTeam.fullName} vs {game.awayTeam.fullName} (début à {format(game.startTimeUTC, "HH:mm")})</h1>
        <div className="flex justify-around">
            <TeamPlayers team={game.homeTeam} />
            <TeamPlayers team={game.awayTeam} />
        </div>
    </main>
}
