import { Cpu, FileDown, Hammer, Pencil } from "lucide-react";

const Info = () => {
  return (
    <div>
      <h1 className="text-2xl md:text-4xl font-bold font-mono mb-4 text-center">
        Your favourite decor idea is 2 clicks away
      </h1>
      <p className=" text-xl md:text-2xl mb-4  text-center font-bold">
        How it Works?
      </p>
      <div>
        <div className="bg-gray-700 rounded-t-md flex justify-center">
          <div className="bg-gray-600 m-1 md:m-2 text-center w-1/2 md:rounded-md rounded-xs  text-gray-500 text-xs">
            woodcraft-ai.vercel.app
          </div>
        </div>
        <video
          src="/prjWood.mp4"
          autoPlay
          loop
          playsInline
          className="border-5 border-t-0 border-gray-700 rounded-b-md "
        ></video>
      </div>
      <h1 className="w-full text-2xl md:text-4xl font-bold font-mono my-20 mt-30 text-center">
          Your 4-Step Path to Better Woodworking
      </h1>
      <div className="flex flex-col md:flex-row  md:space-x-2 space-y-2">
        <section className="relative md:w-1/4 p-6 overflow-hidden rounded-xl bg-stone-900/10 dark:bg-amber-200/10 border border-orange-500/20">
          <div className="absolute -bottom-4 -right-4 text-orange-500/10 pointer-events-none">
            <Pencil size={120} strokeWidth={1} />
          </div>
          <div className="relative z-10">
            <h1 className="text-xl font-bold text-center mb-4 text-orange-400">
              Describe or Drop
            </h1>
            <ul className="list-disc  space-y-3 text-sm text-amber-700 dark:text-stone-200">
              <li>
                <span className="font-semibold text-amber-950 dark:text-orange-200">
                  The Prompt:
                </span>{" "}
                Simply type your project idea—like a "basic chair"—into the
                intuitive search bar.
              </li>
              <li>
                <span className="font-semibold text-amber-950 dark:text-orange-200">
                  The Upload:
                </span>{" "}
                If you have a visual reference, drag and drop an existing
                blueprint or inspiration image.
              </li>
              <li>
                <span className="font-semibold text-amber-950 dark:text-orange-200">
                  The Goal:
                </span>{" "}
                We take your raw concepts and prepare them for a professional
                technical breakdown.
              </li>
            </ul>
          </div>
        </section>

        <section className="relative md:w-1/4 p-6 overflow-hidden rounded-xl bg-stone-900/10 dark:bg-amber-200/10 border border-orange-500/20">
          <div className="absolute -bottom-4 -right-4 text-orange-500/10 pointer-events-none">
          <Cpu size={120} strokeWidth={1} />
          </div>

          <div className="relative z-10">
            <h1 className="text-xl font-bold text-center mb-4 text-orange-400">
              AI-Driven Calculations
            </h1>
            <ul className="list-disc  space-y-3 text-sm text-amber-700 dark:text-stone-200">
              <li>
                <span className="font-semibold text-amber-950 dark:text-orange-200">
                  The Analysis:
                </span>{" "}
                Our engine instantly calculates every specific material needed
                for your unique build.
              </li>
              <li>
                <span className="font-semibold text-amber-950 dark:text-orange-200">
                  Precision Data:
                </span>{" "}
                Receive a detailed Lumber List with exact dimensions ensuring
                you buy only what you need.
              </li>
              <li>
                <span className="font-semibold text-amber-950 dark:text-orange-200">
                  The Essentials:
                </span>{" "}
                The system identifies required Hardware and the specific Tools
                needed for the job.
              </li>
            </ul>
          </div>
        </section>

       <section className="relative md:w-1/4 p-6 overflow-hidden rounded-xl bg-stone-900/10 dark:bg-amber-200/10 border border-orange-500/20">
          <div className="absolute -bottom-4 -right-4 text-orange-500/10 pointer-events-none">
            <Hammer size={120} strokeWidth={1} />
          </div>

          <div className="relative z-10">
            <h1 className="text-xl font-bold text-center mb-4 text-orange-400">
              Built-In Expertise
            </h1>
            <ul className="list-disc  space-y-3 text-sm text-amber-700 dark:text-stone-200">
              <li>
                <span className="font-semibold text-amber-950 dark:text-orange-200">
                  The Blueprint:
                </span>{" "}
                View a project summary including a Difficulty Rating and an
                Estimated Time to completion.
              </li>
              <li>
                <span className="font-semibold text-amber-950 dark:text-orange-200">
                  Guided Assembly:
                </span>{" "}
                Follow a comprehensive list of Assembly Steps that walk you
                through every phase.
              </li>
              <li>
                <span className="font-semibold text-amber-950 dark:text-orange-200">
                  Skill Guidance:
                </span>{" "}
                Each instruction is tailored to help you maintain accuracy and
                safety throughout the process.
              </li>
            </ul>
          </div>
        </section>
        <section className="relative md:w-1/4 p-6 overflow-hidden rounded-xl bg-stone-900/10 dark:bg-amber-200/10 border border-orange-500/20">
          <div className="absolute -bottom-4 -right-4 text-orange-500/10 pointer-events-none">
            <FileDown size={120} strokeWidth={1} />
          </div>

          <div className="relative z-10">
            <h1 className="text-xl font-bold text-center mb-4 text-orange-400">
              Download and Build
            </h1>
            <ul className="list-disc  space-y-3 text-sm text-amber-700 dark:text-stone-200">
              <li>
                <span className="font-semibold text-amber-950 dark:text-orange-200">
                  Instant Export:
                </span>{" "}
                Generate a professional PDF document of your entire project with
                a single click.
              </li>
              <li>
                <span className="font-semibold text-amber-950 dark:text-orange-200">
                  Offline Access:
                </span>{" "}
                Save plans locally to your device to access measurements in the
                workshop without internet.
              </li>
              <li>
                <span className="font-semibold text-amber-950 dark:text-orange-200">
                  Official Blueprint:
                </span>{" "}
                Your file serves as a complete, portable WoodCraft AI Official
                Blueprint.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Info;
