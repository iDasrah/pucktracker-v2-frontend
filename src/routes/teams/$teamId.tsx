import { createFileRoute } from '@tanstack/react-router'
import {getTeam} from "#/api.ts";

export const Route = createFileRoute('/teams/$teamId')({
  component: RouteComponent,
  loader: async ({params}) => await getTeam(params.teamId)
})

function RouteComponent() {
  const team = Route.useLoaderData();

  return <div className="flex items-center">
    <img className="size-72" src={team.logo} alt={team.fullName} />
    <h3 className="text-3xl">{team.fullName}</h3>
  </div>
}
