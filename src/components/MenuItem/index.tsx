import { type FC, type ReactNode } from "react";

type PropType = {
  children: ReactNode;
  active?: boolean;
  show: boolean;
  icon?: ReactNode;
};

const MenuItem: FC<PropType> = (props) => {
  const { children, active, show, icon } = props;
  return (
    <div
      className={`flex  items-center flex-nowrap h-12 px-2 w-full rounded cursor-pointer hover:bg-[#3333331A]  relative overflow-hidden text-nowrap ${
        active ? "text-[#00A3FF] bg-[#3333331A] " : ""
      } ${show ? "w-full" : "w-12"}`}
    >
      {active ? (
        <span className="absolute right-0 bottom-3 top-3 w-1 h-6 bg-[#00A3FF] rounded-lg"></span>
      ) : null}
      <div className="flex items-center justify-center pr-2 pl-4 h-12 ml-1">
        {icon}
      </div>
      <div
        className={`flex grow max-w-full ${show ? "visible " : "invisible"}`}
      >
        {children}
      </div>
    </div>
  );
};
export default MenuItem;
