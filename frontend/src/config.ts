import DocumentIcon from "./components/icon/DocumentIcon";
import LinkIcon from "./components/icon/LinkIcon";
import TwitterIcon from "./components/icon/TwitterIcon";
import VideoIcon from "./components/icon/VideoIcon";

const BACKEND_URL = "http://127.0.0.1:3000"
export const v1API_URL = `${BACKEND_URL}/api/v1`

export type ContentTypes = "Tweet" | "Youtube" | "Text" | "Link";
export const ContentTypes: ContentTypes[] = ["Tweet", "Youtube", "Text", "Link"];

export const contentIcons = {
    "Text" : DocumentIcon,
    "Tweet" : TwitterIcon,
    "Youtube": VideoIcon,
    "Link": LinkIcon
}