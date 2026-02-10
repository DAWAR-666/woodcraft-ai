"use client";
import { MultiStepLoader as Loader } from "./ui/multi-step-loader";
import { useNavigate } from "react-router-dom";
const loadingStates = [
  {
    text: "Crafting your woodworking plan",
  },
  {
    text: "Finding the best materials for your project",
  },
  {
    text: "Calculating dimensions and measurements",
  },
  {
    text: "Generating step-by-step instructions",
  },
  {
    text: "Optimizing for efficiency and sustainability",
  },
  {
    text: "Finalizing your custom woodworking plan",
  },
  {
    text: "Almost there, putting the finishing touches",
  },
  {
    text: "Your woodworking plan is ready!",
  },
  {
    text:"Remember, safety first! Always wear protective gear.",
  }
];

export const MultiStepLoaderDemo = ({loading, onChange}:{loading:boolean, onChange:()=>void}) => {
  const navigate = useNavigate();  
  if(loading){
        setTimeout(() => {
            onChange();
            navigate("/plan");
        }, 19000);
  }
  return (
    <div >
      <Loader loadingStates={loadingStates} loading={loading} duration={2000} loop={false}  />
    </div>
  );
}
