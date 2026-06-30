"use client";
import { useState } from "react";
import SocialStoryEvaluator from "./SocialStoryEvaluator";
import { SocialStorySchema } from "./SocialStoryGenerator";
import SocialStoryViewer from "./SocialStoryViewer";
import PageReadabilityEvaluator from "./PageReadabilityEvaluator";

export default function SocialStoryContainer({ story }: { story: SocialStorySchema }) {
    const [activePage, setActivePage] = useState(0);

    return (
        <>
            <SocialStoryViewer
                story={story}
                activePage={activePage}
                setActivePage={(page) => setActivePage(page)}
            />
            <PageReadabilityEvaluator page={story.pages[activePage]} />
        </>
    )
}

