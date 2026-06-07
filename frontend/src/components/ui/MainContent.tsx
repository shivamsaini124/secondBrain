import { useGlobalStore } from "../../store/global"
import PlusIcon from "../icon/PlusIcon"
import ShareIcon from "../icon/ShareIcon"
import { Button } from "./Button"
import { ContentCard } from "./Card"

export const MainContent = () => {
  const openShareModal = useGlobalStore((state) => state.openShareModal);
  const openCreateModal = useGlobalStore((state) => state.openCreateModal);

  const content = useGlobalStore((state) => state.content);
  return (
    <div className='w-full bg-gray-300 p-6'>
      <div className="flex justify-between items-center mb-8">
            <p className="text-3xl font-bold">All Notes</p>
            <div className="flex gap-3">
                <Button StartIcon={ShareIcon} text="Share Brain" variant="primary" size="md" onClick={() => {openShareModal()}}/>
                <Button StartIcon={PlusIcon} text="Add Content" variant="secondary" size="md" onClick={() => openCreateModal()}/>
            </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {content.map((cObj, i) => <ContentCard key={i} cardType={cObj.type} cardName={cObj.title} tags={cObj.tags} addedOn={cObj.createdAt} linkOrText={cObj.link} contentId={cObj._id} isShared={false}></ContentCard>)}
      </div>
    </div>
  )
}