import {create} from "zustand";
interface prjType  {
  title: string;
  difficulty: number;
  hardware: string[];
  lumber_list:{
    item: string;
    qty: number;
    actual_dim:string;
    }[];
  tools: string[];
  assembly_steps: string[];
  estimated_time: string;
  
}
interface DataState {
  projectData: prjType | null;
  setProjectData: (data: prjType) => void;
  removeData: () => void;
}
export const useData = create<DataState>((set) => ({
    projectData: null,
    setProjectData: (data: prjType) => set({projectData: data}),
    removeData: () => set({projectData: null})
}));