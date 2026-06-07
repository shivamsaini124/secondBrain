import type { ReactNode } from "react"
import ShareIcon from "../icon/ShareIcon";
import TrashIcon from "../icon/TrashIcon";
import { contentIcons, type ContentTypes } from "../../config";
import { deleteContents } from "../../logic/deleteContent";
import { getContents } from "../../logic/getContent";

interface TagProps {
    tagName: string;
    tagStyle?: string;
    key: number;
}

interface CardProps {
    children: ReactNode;
    cardStyle?: string;
}

interface ContentCardProps {
    cardType: ContentTypes
    cardName: string;
    tags: string[];
    addedOn: string;
    cardStyle?: string;
    linkOrText: string;
    contentId: string;
    isShared: boolean;
}


const Tag = ({ tagName, tagStyle }: TagProps) => {
    return (
        <span className={`${tagStyle} bg-purple-100 text-purple-400 text-sm px-2 py-1 mr-3 rounded-2xl`}>
            {`#${tagName}`}
        </span>
    )
}


export const Card = ({ children, cardStyle }: CardProps) => {
    return (
        <span className={`${cardStyle} rounded-3xl bg-white border-2 border-gray-200 p-4`}>
            {children}
        </span>
    )
}



export const ContentCard = ({ cardStyle, cardName, cardType, tags, addedOn, linkOrText, contentId, isShared}: ContentCardProps) => {
    const RightIcon = contentIcons[cardType];
    console.log(addedOn);

    async function handleShare(){
        navigator.clipboard.writeText(linkOrText);
        alert("Copies to Clipboard");
    }

    async function handleDelete(){
        await deleteContents(contentId);
        await getContents();
    }

    return (
        <Card cardStyle={`${cardStyle} flex flex-col min-w-xs max-w-md min-h-100 gap-4 max-h-200 overflow-auto`}>
            <div className="flex justify-between">
                <div className="flex items-center gap-4">
                    {RightIcon && <RightIcon size="md" iconStyle={"text-gray-500"} />}
                    <p className="text-xl font-normal">{cardName}</p>
                </div>
                <div className="flex items-center text-gray-500 gap-4">
                    {cardType != "Text"
                        ? <span className="rounded-xl p-1 hover:bg-gray-400" onClick={handleShare}>
                            <ShareIcon size="md" />
                        </span>
                        : null
                    }
                    {!isShared
                        ?<span className="rounded-xl p-1 hover:bg-gray-400" onClick={handleDelete}>
                            <TrashIcon size="md" />
                        </span>
                        :null
                    }
                    
                </div>
            </div>
            {cardType == "Tweet" && <blockquote className="twitter-tweet"><a href={linkOrText}></a></blockquote>}
            {cardType == "Text" && <p>{linkOrText}</p>}
            {cardType == "Link" && <a href={linkOrText} target="_blank" className="text-blue-500 underline decoration-transparent decoration-1 hover:decoration-blue-500 transition-all duration-300">{linkOrText}</a>}
            {cardType == "Youtube" && <iframe src={linkOrText.replace("youtu.be/", "youtube.com/watch?v=").replace("watch?v=", "embed/")} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>}
            <div>
                {tags.length > 0 && tags.map((e, i) => <Tag tagName={e} key={i} />)}
            </div>
            {addedOn && <p className="text-gray-500 text-sm">{`Added on ${new Date(addedOn).toLocaleDateString("en-GB")}`}</p>}
        </Card>
    )
}

