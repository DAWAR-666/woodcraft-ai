import BlurText from "./ui/BlurText";
import LogoLoop from './ui/LogoLoop';
import Header from "./Header";
import Info from "./Info";
import { Axe, Bolt, Hammer, Paintbrush, PencilRuler, Pickaxe, Shovel } from "lucide-react";
import Footer from "./footer";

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

  const logos = icons.map(({ Icon, title }) => ({
    node: <Icon size={300} strokeWidth={0.5} className="text-amber-200 dark:text-amber-950/50" />,
    alt: title
  }));

  return (
    <div className="bg-amber-100 dark:bg-amber-900 w-full ">
      
      <Header/>
      <div className="flex flex-col items-center justify-center min-h-screen ">
        <div className="absolute w-full">
        <LogoLoop
          logos={logos}
          speed={40}
          direction="left"
          logoHeight={300}
          gap={100}
          hoverSpeed={20}
          ariaLabel="Technology partners"
        />
      </div>
        <BlurText
          text="WoodCraft.AI"
          delay={200}
          animateBy="letters"
          direction="top"
          className="text-4xl sm:text-6xl md:text-9xl font-bold justify-center mb-4 font-mono text-amber-950 dark:text-amber-50"
        />
        <BlurText
          text="Unleash Your Creativity with AI-Powered Woodworking Designs"
          delay={200}
          animateBy="words"
          direction="top"
          className="text-lg sm:text-2xl md:text-4xl justify-center  font-mono text-amber-800 dark:text-amber-200"
        />
        </div>
        <div className=" w-8/10 mx-auto"><Info/></div>
        <div className="w-full mt-20 h-[20vh]"><Footer/> </div>
    </div>
  );
};

export default Home;