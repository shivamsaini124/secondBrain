import { useEffect } from "react"
import DocumentIcon from "../components/icon/DocumentIcon"
import LinkIcon from "../components/icon/LinkIcon"
import TagIcon from "../components/icon/TagIcon"
import TwitterIcon from "../components/icon/TwitterIcon"
import VideoIcon from "../components/icon/VideoIcon"
import { MainContent } from "../components/ui/MainContent"
import { CreateContentModal, ShareContentModal } from "../components/ui/Modal"
import { Sidebar } from "../components/ui/Sidebar"
import requestTags from "../logic/tag"
import { useGlobalStore } from "../store/global"
import { getContents } from "../logic/getContent"


function Dashboard() {
  const setTags = useGlobalStore((state) => state.setTags);

  useEffect(() => {
    const refresh = async () => {
      await getContents();
      const reqOutput = await requestTags();
      if(!reqOutput.tags) return;
      setTags(reqOutput.tags);
    }

    
    refresh();
    const id = setInterval(refresh, 3000);

    return () => {
        clearInterval(id);
      }
  }, []);

  return (
    <div className='flex min-h-screen '>
      <ShareContentModal />
      <CreateContentModal/>
      <Sidebar buttons={[
        {
          Icon: TwitterIcon,
          text: "Tweets",
        },
        {
          Icon: VideoIcon,
          text: "Videos"
        },
        {
          Icon: DocumentIcon,
          text: "Documents"
        },
        {
          Icon: LinkIcon,
          text: "Links"
        },
        {
          Icon: TagIcon,
          text: "Tags"
        },
      ]} />
      <MainContent />
    </div>
    // <ContentCard cardName="First Card" RightIcon={ShareIcon} tags={["productivity", "ideas"]} addedOn="27/08/2024"><h1>Content of this card</h1></ContentCard>
  )
}

export default Dashboard;