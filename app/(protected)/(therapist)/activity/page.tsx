import { Button } from "@base-ui/react";
import { fetchActivities } from "../actions"
import { PlusIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

export default async function Page() {
    const activities = await fetchActivities();
    return (
        <main className="flex flex-col gap-3">
            <div className="flex items-center justify-between w-full">
                <h1 className="text-merino-500 text-4xl font-medium">Social Stories</h1>
                <Link href={"/activity/create"} className="w-fit">
                    <Button className="button-primary flex items-center gap-1">
                        <PlusIcon />
                        Create Social Story
                    </Button>
                </Link>
            </div>

            {activities && activities.map((activity) => (
                <div key={activity.id}>
                    {activity.name}
                </div>
            ))}
        </main>
    )
}

