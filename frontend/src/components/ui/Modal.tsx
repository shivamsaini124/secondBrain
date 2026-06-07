import { useRef, useState } from "react";
import { ContentTypes } from "../../config";
import { useGlobalStore } from "../../store/global";
import CloseIcon from "../icon/CloseIcon";
import CreateContentIcon from "../icon/CreateContentIcon";
import ShareBrainIcon from "../icon/ShareBrainIcon";
import { Button } from "./Button";
import Dropdown from "./dropdown";
import Input from "./Input";
import { createContent } from "../../logic/createContent";
import { sharebrain } from "../../logic/shareBrain";

export const ShareContentModal = () => {
    const isModalOpen = useGlobalStore((state) => state.isShareModalOpen);
    const closeModal = useGlobalStore((state) => state.closeShareModal);
    const contentCount = useGlobalStore((state) => state.contentCount);

    async function handleShare() {
        await sharebrain();
    }

    return (
        isModalOpen &&
        <div className="w-screen h-screen fixed top-0 bottom-0 bg-slate-500/70 flex justify-center items-center">
            <div className="w-xl bg-white rounded-xl p-8 flex flex-col gap-6 items-center">
                <div className="flex justify-between items-center w-full">
                    <p className="font-semibold text-3xl">Share Your Second Brain</p>
                    <span onClick={() => closeModal()} className="rounded-lg hover:bg-gray-400 p-1 cursor-pointer">
                        <CloseIcon size="lg" />
                    </span>
                </div>
                <p className="text-gray-600 text-lg">
                    Share your entire collection of notes, documents, tweets, and videos with others. They'll be able to import your content into their own Second Brain.
                </p>
                <Button variant="secondary" size="lg" text="Share Brain" StartIcon={ShareBrainIcon} onClick={handleShare}/>
                <p>
                    {contentCount} itmes will be shared
                </p>
            </div>
        </div>
    )
}

export const CreateContentModal = () => {
    const isModalOpen = useGlobalStore((state) => state.isCreateModalOpen);
    const closeModal = useGlobalStore((state) => state.closeCreateModal);
    const [type, setType] = useState<string>(ContentTypes[0]);
    const titleRef = useRef<HTMLInputElement>(null);
    const linkRef = useRef<HTMLInputElement>(null);
    
    const addContent = async () => {
        const title = titleRef.current?.value;
        const linkOrText = linkRef.current?.value;

        console.log(type);
        console.log(title);
        console.log(linkOrText);

        if(!type || !title  || !linkOrText){
            alert("Fill all the feilds to create Content");
            return;
        }

        
        const response = await createContent(title, linkOrText, type, []);

        if(response) closeModal();
    }

    return (
        isModalOpen &&
        <div className="w-screen h-screen fixed top-0 bottom-0 bg-slate-500/70 flex justify-center items-center">
            <div className="w-xl bg-white rounded-xl p-8 flex flex-col gap-6 items-center">
                <div className="flex justify-between items-center w-full">
                    <p className="font-semibold text-3xl">Add Content</p>
                    <span onClick={() => closeModal()} className="rounded-lg hover:bg-gray-400 p-1 cursor-pointer">
                        <CloseIcon size="lg" />
                    </span>
                </div>
                <Input ref={titleRef} placeholder="Title" divStyle="w-full bg-gray-100 p-3 rounded-lg" />
                <Input ref={linkRef} placeholder={type === "Text" ? "Text" : "Link"} divStyle="w-full bg-gray-100 p-3 rounded-lg" />
                <Dropdown setOption={setType} divStyle="w-full bg-gray-100 p-3 rounded-lg" options={ContentTypes}/>

                <Button variant="secondary" size="lg" text="Create Content" StartIcon={CreateContentIcon} onClick={addContent}/>
            </div>
        </div>
    )
}

