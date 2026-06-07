import { useEffect, useState } from "react";
import { ContentCard } from "../components/ui/Card";
import { getSharedBrain } from "../logic/getSharedBrain";
import { useGlobalStore } from "../store/global";
import { useParams } from "react-router-dom";
import { Logo } from "../components/ui/Logo";

const SharedBrain = () => {
    const params = useParams();
    if (!params.hash) {
        return <BrainNotFound />
    }

    const hash = params.hash;

    const [loading, setLoading] = useState<boolean>(false);


    useEffect(() => {
        async function fetchSharedBrain() {
            setLoading(true);
            await getSharedBrain(hash);
            setLoading(false);
        }

        fetchSharedBrain();

    }, [])

    const content = useGlobalStore((state) => state.brain?.content);
    const username = useGlobalStore((state) => state.brain?.user.username);

    if (loading) return <LoadingScreen />
    else if (!content) {
        return <BrainNotFound />
    }

    return (
        <div className="min-h-screen">
            <div className='bg-white w-full border-b-2 border-b-gray-400 p-7 flex justify-between items-center'>
                  <Logo variant="full" divStyle=""/>
                  <p className="font-semibold text-xl">{`Shared By ${username}`}</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 m-4">
                {content.map((cObj, i) => <ContentCard key={i} cardType={cObj.type} cardName={cObj.title} tags={cObj.tags} addedOn={cObj.createdAt} linkOrText={cObj.link} contentId={cObj._id} isShared={true}></ContentCard>)}
            </div>
        </div>
    )
}

const BrainNotFound = () => {
    return (
        <div className="flex h-screen items-center content-center justify-center bg-gray-300">
            <div className="w-md h-100 rounded-3xl border-2 border-gray-200 p-8 text-2xl font-semibold">
                Shared Brain not found
            </div>
        </div>
    )
}

const LoadingScreen = () => {
    return (
        <div className="fixed h-screen w-screen bg-slate-300/40 flex content-center justify-center items-center">
            Loading ...
        </div>
    )
}

export default SharedBrain;