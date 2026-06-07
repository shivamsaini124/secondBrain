import { create} from "zustand";
import type { ContentTypes } from "../config";

interface Content{
    userId:string,
    title: string,
    link: string,
    type: ContentTypes,
    tags: string[],
    createdAt: string,
    _id:string
}

interface Brain {
    content: Content[],
    user: {
        username: string,
        _id: string
    }
}

interface globalStore{
    isShareModalOpen: boolean;
    openShareModal: () => void;
    closeShareModal: () => void;
    isCreateModalOpen: boolean;
    openCreateModal: () => void;
    closeCreateModal: () => void;
    tags: string[];
    setTags: (updatedTags: string[]) => void;
    content: Content[],
    setContent: (contentArr: Content[]) => void;
    contentCount: number;
    brain: Brain | null;
    setBrain: (brain: Brain) => void;
}

export const useGlobalStore = create<globalStore>((set, get, api) => ({
    isShareModalOpen: false,
    openShareModal : () => set({isShareModalOpen: true}),
    closeShareModal : () => set({isShareModalOpen: false}),
    isCreateModalOpen: false,
    openCreateModal : () => set({isCreateModalOpen: true}),
    closeCreateModal : () => set({isCreateModalOpen: false}),
    tags: [],
    setTags: (updatedTags: string[]) => set({tags: updatedTags}),
    content: [],
    setContent: (contentArr: Content[]) => set({content: contentArr, contentCount: contentArr.length}),
    contentCount: 0,
    brain: null,
    setBrain: (brain: Brain) => set({brain: brain})
}))
