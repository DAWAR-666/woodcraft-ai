import { FloatingDock } from "@/components/ui/floating-dock";
import {
  IconBrandGithub,
  IconBrandLinkedin
} from "@tabler/icons-react";

const Footer=()=>{
  const links = [
    {
      title: "LinkedIn",
      icon: (
        <IconBrandLinkedin className="h-full w-full text-amber-500 dark:text-black" />
      ),
      href: "https://www.linkedin.com/in/prathamdawar666/",
    },
    {
      title: "GitHub",
      icon: (
        <IconBrandGithub className="h-full w-full text-amber-500 dark:text-black" />
      ),
      href: "https://github.com/DAWAR-666",
    },
  ];
  return (
    <div className="flex items-center justify-center h-full w-full bg-amber-200 dark:bg-amber-950 md:p-10 ">
      <FloatingDock
        items={links}
      />
    </div>
  );
}
export default Footer;

