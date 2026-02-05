
import BlurText from "./ui/BlurText";
import LogoLoop from './ui/LogoLoop';
import { Axe,Bolt,Hammer,Paintbrush,PencilRuler,Pickaxe,Shovel } from "lucide-react";
const Home = () => {
    const icons = [
  { Icon: Axe, title: 'Axe' },
  { Icon: Bolt, title: 'Bolt' },
  { Icon: Hammer, title: 'Hammer' },
  { Icon: Paintbrush, title: 'Paintbrush' },
  { Icon: PencilRuler, title: 'PencilRuler' },
  { Icon: Pickaxe, title: 'Pickaxe' },
  { Icon: Shovel, title: 'Shovel' },
];
    const logos=icons.map(({ Icon, title }) => ({
        node: <Icon size={300} strokeWidth={0.5} className="text-amber-300 dark:text-amber-950"/>,
        alt: title
    }));
    
  return (
    <div className=" bg-amber-100 dark:bg-amber-900 w-full h-screen flex flex-col items-center justify-center overflow-scroll-hidden relative">
        <div className="absolute w-screen" >
      
      <LogoLoop
        logos={logos}
        speed={40}
        direction="left"
        logoHeight={60}
        gap={60}
        hoverSpeed={20}        
        ariaLabel="Technology partners"
        
      />
    </div >
        <BlurText
            text="WoodCraft.AI "
            delay={200}
            animateBy="letters"
            direction="top"
            className="text-9xl font-bold justify-center mb-4 font-mono"
        />
        <BlurText
            text="Unleash Your Creativity with AI-Powered Woodworking Designs"
            delay={200}
            animateBy="words"
            direction="top"
            className="text-4xl justify-center  font-mono"
        />
        
    </div>
  )
}

export default Home