import {createFileRoute} from '@tanstack/react-router'
import {getTodayGames} from "#/api.ts";
import {GameItem} from "#/components/GameItem.tsx";

export const Route = createFileRoute('/today-games')({
    component: RouteComponent,
    loader: getTodayGames
})

function RouteComponent() {
    const games = Route.useLoaderData();

    return <main className="p-4">
        <h2 className="text-4xl font-bold mb-4">Today Games</h2>
        <div className="flex flex-wrap justify-between">
            {
                games.map(game => <GameItem game={game} key={game.id} />)
            }
        </div>
    </main>
}
