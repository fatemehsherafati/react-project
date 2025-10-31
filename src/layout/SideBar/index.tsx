import { useState, type FC } from "react";
import { NavLink, useLocation } from "react-router";
import MenuItem from "../../components/MenuItem";
import Icon from "../../components/Icon";
import Avatar from "../../components/Avatar";

type PropType = { onLogOut: () => void; isLoggedIn: boolean };

const SideBarMenu: FC<PropType> = (props) => {
  const { onLogOut, isLoggedIn } = props;
  const [show, setShow] = useState(false);
  const toggelMenu = () => {
    setShow(!show);
  };
  console.log(onLogOut);
  console.log(isLoggedIn);
  const location = useLocation();
  const urlPathName = location.pathname;
  const pathName = decodeURIComponent(urlPathName);
  return (
    <div
      className={`flex flex-col h-screen transition-[width] duration-300 overflow-hidden justify-between border-l border-[#E8E8E8] ${
        show ? "w-[255px]" : "w-14"
      }`}
    >
      <aside
        className={`bg-white h-screen flex flex-col gap-1 transition-[width] duration-300 overflow-hidden ${
          show ? "w-[254px]" : "w-14"
        }`}
      >
        <div className={`flex h-20 ${show ? "w-full" : "w-12"}`}>
          <button
            className="flex items-center justify-center cursor-pointer p-1 border-b border-[#E8E8E8] min-w-14 h-[79px] bg-white "
            onClick={toggelMenu}
          >
            {/* <Icon icon={show ? "x" : "menu"} /> */}
            <Icon
              icon={
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 13H21C21.552 13 22 12.552 22 12C22 11.448 21.552 11 21 11H3C2.448 11 2 11.448 2 12C2 12.552 2.448 13 3 13ZM3 7H21C21.552 7 22 6.552 22 6C22 5.448 21.552 5 21 5H3C2.448 5 2 5.448 2 6C2 6.552 2.448 7 3 7ZM3 19H21C21.552 19 22 18.552 22 18C22 17.448 21.552 17 21 17H3C2.448 17 2 17.448 2 18C2 18.552 2.448 19 3 19Z"
                    fill="black"
                  />
                </svg>
              }
            />
          </button>
          <div
            className={`flex flex-col h-[79px] w-full justify-center gap-1 border-b border-[#E8E8E8] transition-[visibility,opacity] duration-300 ${
              show ? "visible opacity-100" : "invisible opacity-0"
            }`}
          >
            <p className="text-nowrap h-5 w-21 text-lg font-black leading-5">
              بوتکمپ فرانت
            </p>
            <p className="text-nowrap w-6.5 h-5 text-sm leading-5">2025</p>
          </div>
        </div>
        <nav
          className={`flex flex-col gap-2 mt-14 transition-[visibility,opacity] duration-300 `}
          // ${
          //   show ? "opacity-100 visible" : "opacity-0 invisible"
          // }
        >
          <NavLink to={"/"} className="flex w-full flex-nowrap ">
            <MenuItem
              active={pathName == "/"}
              show={show}
              icon={
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 2C2.448 2 2 2.448 2 3V10C2 10.552 2.448 11 3 11H10C10.552 11 11 10.552 11 10V3C11 2.448 10.552 2 10 2H3ZM4 4H9V9H4V4ZM14 2C13.448 2 13 2.448 13 3V10C13 10.552 13.448 11 14 11H21C21.552 11 22 10.552 22 10V3C22 2.448 21.552 2 21 2H14ZM15 4H20V9H15V4ZM14 13C13.448 13 13 13.448 13 14V21C13 21.552 13.448 22 14 22H21C21.552 22 22 21.552 22 21V14C22 13.448 21.552 13 21 13H14ZM15 15H20V20H15V15ZM3 13C2.448 13 2 13.448 2 14V21C2 21.552 2.448 22 3 22H10C10.552 22 11 21.552 11 21V14C11 13.448 10.552 13 10 13H3ZM4 15H9V20H4V15Z"
                    fill="currentColor"
                  />
                </svg>
              }
            >
              داشبورد
            </MenuItem>
          </NavLink>

          <NavLink to={"/users"}>
            <MenuItem
              active={pathName === "/users"}
              show={show}
              icon={
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18 21V19C18 17.62 17.439 16.368 16.536 15.464C15.633 14.56 14.38 14 13 14H5C3.62 14 2.368 14.561 1.464 15.464C0.56 16.367 0 17.62 0 19V21C0 21.552 0.448 22 1 22C1.552 22 2 21.552 2 21V19C2 18.171 2.335 17.423 2.879 16.879C3.423 16.335 4.171 16 5 16H13C13.829 16 14.577 16.335 15.121 16.879C15.665 17.423 16 18.171 16 19V21C16 21.552 16.448 22 17 22C17.552 22 18 21.552 18 21ZM14 7C14 5.62 13.439 4.368 12.536 3.464C11.633 2.56 10.38 2 9 2C7.62 2 6.368 2.561 5.464 3.464C4.56 4.367 4 5.62 4 7C4 8.38 4.561 9.632 5.464 10.536C6.367 11.44 7.62 12 9 12C10.38 12 11.632 11.439 12.536 10.536C13.44 9.633 14 8.38 14 7ZM12 7C12 7.829 11.665 8.577 11.121 9.121C10.577 9.665 9.829 10 9 10C8.171 10 7.423 9.665 6.879 9.121C6.335 8.577 6 7.829 6 7C6 6.171 6.335 5.423 6.879 4.879C7.423 4.335 8.171 4 9 4C9.829 4 10.577 4.335 11.121 4.879C11.665 5.423 12 6.171 12 7ZM24 21V19C23.999 17.755 23.543 16.615 22.785 15.739C22.133 14.986 21.257 14.428 20.256 14.163C19.722 14.022 19.175 14.34 19.034 14.874C18.893 15.408 19.211 15.955 19.745 16.096C20.352 16.257 20.881 16.594 21.273 17.048C21.727 17.574 21.999 18.254 22 19V21C22 21.552 22.448 22 23 22C23.552 22 24 21.552 24 21ZM15.752 4.099C16.555 4.305 17.197 4.814 17.589 5.476C17.981 6.138 18.12 6.946 17.914 7.749C17.738 8.437 17.339 9.005 16.809 9.401C16.495 9.636 16.134 9.81 15.746 9.912C15.212 10.052 14.892 10.599 15.033 11.133C15.174 11.667 15.72 11.987 16.254 11.846C16.891 11.679 17.486 11.391 18.006 11.002C18.89 10.342 19.558 9.389 19.851 8.244C20.193 6.907 19.961 5.555 19.309 4.456C18.657 3.357 17.584 2.503 16.247 2.16C15.712 2.023 15.167 2.346 15.03 2.881C14.893 3.416 15.216 3.961 15.751 4.098L15.752 4.099Z"
                    fill="currentColor"
                  />
                </svg>
              }
            >
              کاربران
            </MenuItem>
          </NavLink>
          {!isLoggedIn ? (
            <NavLink
              to={"/login"}
              // className={`${!isLoggedIn ? "" : "opacity-0 cursor-none"}`}
            >
              <MenuItem
                active={pathName === "/login"}
                show={show}
                icon={
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 12H19C19.276 12 19.525 12.111 19.707 12.293C19.889 12.475 20 12.724 20 13V20C20 20.276 19.889 20.525 19.707 20.707C19.525 20.889 19.276 21 19 21H5C4.724 21 4.475 20.889 4.293 20.707C4.111 20.525 4 20.276 4 20V13C4 12.724 4.111 12.475 4.293 12.293C4.475 12.111 4.724 12 5 12ZM18 10V7C18 5.343 17.327 3.842 16.243 2.757C15.159 1.672 13.657 1 12 1C10.343 1 8.842 1.673 7.757 2.757C6.672 3.841 6 5.343 6 7V10H5C4.172 10 3.42 10.337 2.879 10.879C2.338 11.421 2 12.172 2 13V20C2 20.828 2.337 21.58 2.879 22.121C3.421 22.662 4.172 23 5 23H19C19.828 23 20.58 22.663 21.121 22.121C21.662 21.579 22 20.828 22 20V13C22 12.172 21.663 11.42 21.121 10.879C20.579 10.338 19.828 10 19 10H18ZM8 10V7C8 5.895 8.447 4.897 9.172 4.172C9.897 3.447 10.895 3 12 3C13.105 3 14.103 3.447 14.828 4.172C15.553 4.897 16 5.895 16 7V10H8Z"
                      fill="currentColor"
                    />
                  </svg>
                }
              >
                ورود
              </MenuItem>
            </NavLink>
          ) : null}
        </nav>
      </aside>
      {isLoggedIn ? (
        <div
          className={`flex h-19 justify-center items-center overflow-hidden bg-[#333333] border-t border-[#FFFFFF33] !border-opacity-20 transition-[width] duration-300 ${
            show ? "w-[254px]" : "w-14"
          }`}
        >
          <div className="flex px-2 py-3">
            <Avatar src="../src/assets/myAvatar.png" />
          </div>
          <div className="flex w-34 h-10 flex-col justify-between whitespace-nowrap overflow-hidden">
            <p className="flex w-fit h-5 font-medium text-white text-sm">
              فاطمه شرافتی
            </p>
            <p className="flex h-4 w-fit text-xs text-[#D0D0D0]">
              توسعه دهنده فرانت
            </p>
          </div>

          <button
            type="button"
            className="flex h-10 w-9 items-center justify-end whitespace-nowrap overflow-hidden cursor-pointer hover:opacity-60"
            onClick={onLogOut}
          >
            <Icon
              icon={
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M11.0755 4.25738C10.2851 4.89874 9.79303 5.9363 9.64767 7.62434C9.61213 8.03702 9.24878 8.34276 8.83609 8.30722C8.4234 8.27169 8.11766 7.90833 8.1532 7.49564C8.31784 5.58368 8.90578 4.08624 10.1304 3.0926C11.3343 2.11574 13.0168 1.73999 15.1104 1.73999H15.2404C17.5496 1.73999 19.3614 2.19778 20.577 3.41341C21.7926 4.62904 22.2504 6.44081 22.2504 8.74999V15.27C22.2504 17.5792 21.7926 19.3909 20.577 20.6066C19.3614 21.8222 17.5496 22.28 15.2404 22.28H15.1104C13.032 22.28 11.3596 21.9093 10.1582 20.9481C8.93506 19.9697 8.33934 18.4941 8.16367 16.6096C8.12523 16.1972 8.4284 15.8317 8.84082 15.7932C9.25325 15.7548 9.61875 16.058 9.6572 16.4704C9.81153 18.1259 10.3058 19.1453 11.0952 19.7768C11.9063 20.4257 13.1689 20.78 15.1104 20.78H15.2404C17.4013 20.78 18.7195 20.3428 19.5164 19.5459C20.3132 18.749 20.7504 17.4308 20.7504 15.27V8.74999C20.7504 6.58917 20.3132 5.27094 19.5164 4.47407C18.7195 3.6772 17.4013 3.23999 15.2404 3.23999H15.1104C13.1541 3.23999 11.8866 3.59924 11.0755 4.25738Z"
                    fill="white"
                  />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M2.87 12C2.87 11.5858 3.20578 11.25 3.62 11.25H15C15.4142 11.25 15.75 11.5858 15.75 12C15.75 12.4142 15.4142 12.75 15 12.75H3.62C3.20578 12.75 2.87 12.4142 2.87 12Z"
                    fill="white"
                  />
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M6.38033 8.11969C6.67322 8.41259 6.67322 8.88746 6.38033 9.18035L3.56066 12L6.38033 14.8197C6.67322 15.1126 6.67322 15.5875 6.38033 15.8804C6.08744 16.1732 5.61256 16.1732 5.31967 15.8804L1.96967 12.5304C1.67678 12.2375 1.67678 11.7626 1.96967 11.4697L5.31967 8.11969C5.61256 7.8268 6.08744 7.8268 6.38033 8.11969Z"
                    fill="white"
                  />
                </svg>
              }
            />
          </button>
        </div>
      ) : null}
    </div>
  );
};
export default SideBarMenu;
