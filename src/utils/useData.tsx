import {create} from "zustand";
export const useData = create((set) => ({
    projectData: null,
    setProjectData: (data: any) => set({projectData: data}),
    removeData: () => set({projectData: null})
}));