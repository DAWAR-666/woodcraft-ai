
import { AnimatedThemeToggleButton } from "@/components/ui/animated-theme-toggle-button"
import { HoverBorderGradient } from "./ui/hover-border-gradient";
import CircularText from './ui/CircularText';
const Header = () => {
  return (
    <div className="fixed  z-50 w-full flex justify-between p-4 backdrop-blur-md bg-[#e1ad6e]/30 dark:bg-[#3f2804]/70 ">
        <div >
            <CircularText
                text="WOODCRAFT.AI."
                onHover="slowDown"
                spinDuration={20}
                className="custom-class "
            />      
        </div>
        <div className="flex items-center">
            <HoverBorderGradient
                containerClassName="rounded-full"
                as="button"
                className="dark:bg-[#3f2804] bg-[#e1ad6e] cursor-pointer text-black dark:text-white flex items-center space-x-2 "
                
            >
        
                <span>Create Now</span>
            </HoverBorderGradient>
            <AnimatedThemeToggleButton type="horizontal" />
        </div>
        
    </div>
  )
}

export default Header


