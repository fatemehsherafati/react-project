import type { FC } from "react";
import { Outlet, useLocation } from "react-router";
import SideBarMenu from "../SideBar";

type PropType = { onLogOut: () => void; isLoggedIn: boolean };

const MainLayout: FC<PropType> = (props) => {
  const { onLogOut, isLoggedIn } = props;

  const location = useLocation();
  const urlPathName = location.pathname;
  const pathName = decodeURIComponent(urlPathName);

  return (
    <div className="flex h-screen">
      <SideBarMenu onLogOut={onLogOut} isLoggedIn={isLoggedIn} />
      <main className="flex flex-col max-w-full max-h-full grow">
        <div className="flex w-full h-[79px] border-b border-[#E8E8E8] items-center p-3">
          {pathName == "/" ? (
            <span className="flex w-11 h-5 text-sm text-[#535353]">
              داشبورد
            </span>
          ) : null}
          {pathName == "/users" ? (
            <div className="flex w-30 h-fit items-center ">
              <span className="flex text-[#535353] w-11 h-5 text-sm ">
                داشبورد
              </span>
              <span className="flex text-[#A1A1A1] w-5 h-5 justify-center ">
                /
              </span>
              <span className="flex text-[#18181B] w-6.5 h-5 text-sm ">
                کاربران
              </span>
            </div>
          ) : null}
        </div>
        <Outlet />
      </main>
    </div>
  );
};
export default MainLayout;
