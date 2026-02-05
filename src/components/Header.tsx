import { AnimatedThemeToggleButton } from "@/components/ui/animated-theme-toggle-button"
const Header = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 w-full flex justify-between p-4 backdrop-blur-md bg-[#e1ad6e]/30 dark:bg-[#3f2804]/50 ">
        <div>
            <AnimatedThemeToggleButton type="horizontal" />
        </div>
        
    </div>
  )
}

export default Header


