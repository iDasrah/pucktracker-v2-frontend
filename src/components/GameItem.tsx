import type {Game} from "#/types.ts";
import {Link} from "@tanstack/react-router";
import {format} from "date-fns";

export type GameItemProps = {
    game: Game
}

export const GameItem = ({ game }: GameItemProps) => {
    return (
        <Link to='/games/$gameId' params={{gameId: game.id.toString()}}>
            <div className="card bg-base-100 rounded-box p-2 hover:bg-base-200 card-border">
                <h3 className="card-title">
                    <img className="w-32" src={game.homeTeam.logo}  alt={game.homeTeam.fullName}/>
                    <img className="w-32" src={game.awayTeam.logo}  alt={game.awayTeam.fullName}/>
                </h3>
                <div className="card-body items-center">
                    <p className="text-xl">{game.homeTeam.fullName}</p>
                    <p className="text-2xl">VS</p>
                    <p className="text-xl">{game.awayTeam.fullName}</p>
                    <p>Début : {format(game.startTimeUTC, "HH:mm")}</p>
                </div>
            </div>
        </Link>

    )
}
