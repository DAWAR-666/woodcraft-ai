import CurvedLoop from "./ui/CurvedLoop";

const CurvedLoopTxt = () => {
  return (
    <div>
      <CurvedLoop marqueeText="Welcome to React Bits ✦" />
      <CurvedLoop
        marqueeText="woodcraft ✦ ai ✦ ✦ "
        speed={1.6}
        curveAmount={-400}
        direction="right"
        interactive={false}
        className="custom-text-style"
      />
      <CurvedLoop
        marqueeText="woodcraft ✦ ai ✦ ✦ "
        speed={1.6}
        curveAmount={-400}
        interactive={false}
      />
    </div>
  );
};

export default CurvedLoopTxt;
