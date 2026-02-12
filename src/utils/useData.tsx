import {create} from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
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
export const useData = create<DataState>()(
  //persist ,middleware hai jo zustand store ko localStorage me save kr deta hai taki data page refresh hone par bhi rahe, 
  // createJSONStorage ka use karke hum specify kr rhe hai ki hume localStorage use krna hai
  persist(
    (set) => ({
      projectData: null,
      setProjectData: (data: prjType) => set({ projectData: data }),
      removeData: () => set({ projectData: null }),
    }),
    {
      name: "woodworking-project-storage", 
      storage: createJSONStorage(() => sessionStorage), 
    }
  )
);