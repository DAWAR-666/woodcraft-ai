
import { AnimatedThemeToggleButton } from "@/components/ui/animated-theme-toggle-button"
import { HoverBorderGradient } from "./ui/hover-border-gradient";
import CircularText from './ui/CircularText';
import { useLocation, useNavigate } from "react-router-dom";
const Header = () => {
    const navigate = useNavigate();
    const location=useLocation();
    const isHomePage = location.pathname === '/';
  return (
    <div className="fixed  z-50 w-full flex justify-between p-4 backdrop-blur-md bg-linear-to-b from-[#e1ad6e]/80  dark:from-[#3f2804]/80 dark:via-[#3f2804]/50">
        <button onClick={()=> navigate('/')} disabled={isHomePage} className="cursor-pointer">
            <CircularText
                
                text="WOODCRAFT.AI."
                onHover="slowDown"
                spinDuration={20}
                className="custom-class text-xs"
            />      
        </button>
        <div className="flex items-center">
            <HoverBorderGradient
                containerClassName="rounded-full"
                as="button"
                className="dark:bg-[#3f2804] font-bold  bg-[#e1ad6e] cursor-pointer text-amber-950 dark:text-amber-200 flex items-center space-x-2 "
                onClick={()=> navigate('/create')}
            >
        
                <span>Create Now</span>
            </HoverBorderGradient>
            <AnimatedThemeToggleButton type="horizontal" />
        </div>
        
    </div>
  )
}

export default Header


