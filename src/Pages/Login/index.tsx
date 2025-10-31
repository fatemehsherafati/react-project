import React, { useState } from "react";
import type { FC } from "react";
import SideBarMenu from "../../layout/SideBar";
import { useLocation } from "react-router";

type PropType = {
  onLogIn: () => void;
  onLogOut: () => void;
  isLoggedIn: boolean;
};

const Login: FC<PropType> = (props) => {
  const { onLogIn, isLoggedIn, onLogOut } = props;
  const location = useLocation();
  const urlPathName = location.pathname;
  const pathName = decodeURIComponent(urlPathName);

  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [errors, setErrors] = useState<{
    username?: string;
    password?: string;
  }>({});
  const [generalError, setGeneralError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const validate = () => {
    const newErrors: { username?: string; password?: string } = {};

    if (!username.trim()) {
      newErrors.username = "نام کاربری الزامی است";
    } else if (username.trim().length < 3) {
      newErrors.username = "نام کاربری باید حداقل ۳ کاراکتر باشد";
    }

    if (!password.trim()) {
      newErrors.password = "رمز عبور الزامی است";
    } else if (password.trim().length < 4) {
      newErrors.password = "رمز عبور باید حداقل ۴ کاراکتر باشد";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    setGeneralError("");

    const timer = setTimeout(() => {
      setGeneralError("نام کاربری یا رمز عبور اشتباه است");
      setLoading(false);
    }, 1000);

    if (username === "f.sherafati" && password === "1234") {
      localStorage.setItem("logged_user", username);

      clearTimeout(timer);

      onLogIn();

      setLoading(false);

      return;
    }
  };
  return (
    <div className="flex h-screen w-screen">
      <SideBarMenu onLogOut={onLogOut} isLoggedIn={isLoggedIn} />
      <div className="flex flex-col max-w-full max-h-full grow ">
        <div className="flex w-full h-[79px] border-b border-[#E8E8E8] items-center p-3">
          {pathName == "/login" ? (
            <div className="flex w-30 h-10 items-center ">
              <span className="flex text-[#535353] w-11 h-5 text-sm ">
                داشبورد
              </span>
              <span className="flex text-[#A1A1A1] w-5 h-5 justify-center ">
                /
              </span>
              <span className="flex text-[#18181B] w-6.5 h-5 text-sm ">
                ورود
              </span>
            </div>
          ) : null}
        </div>
        <div className="flex grow max-h-full w-full bg-[#F3F3F3]">
          <div className="flex grow max-h-full justify-center items-center max-w-full bg-white m-4 border border-[#E8E8E8] rounded-2xl ">
            <div className="flex w-[378px] h-[292px] !shadow-[0_3px_6px_0_rgba(0,0,0,0.16)] rounded-2xl flex-col ">
              <form
                onSubmit={handleSubmit}
                className="flex flex-col max-h-full max-w-full grow justify-baseline  items-center"
                noValidate
              >
                <div className="flex w-6 h-6 pt-15 pb-6 ">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 12H19C19.276 12 19.525 12.111 19.707 12.293C19.889 12.475 20 12.724 20 13V20C20 20.276 19.889 20.525 19.707 20.707C19.525 20.889 19.276 21 19 21H5C4.724 21 4.475 20.889 4.293 20.707C4.111 20.525 4 20.276 4 20V13C4 12.724 4.111 12.475 4.293 12.293C4.475 12.111 4.724 12 5 12ZM18 10V7C18 5.343 17.327 3.842 16.243 2.757C15.159 1.672 13.657 1 12 1C10.343 1 8.842 1.673 7.757 2.757C6.672 3.841 6 5.343 6 7V10H5C4.172 10 3.42 10.337 2.879 10.879C2.338 11.421 2 12.172 2 13V20C2 20.828 2.337 21.58 2.879 22.121C3.421 22.662 4.172 23 5 23H19C19.828 23 20.58 22.663 21.121 22.121C21.662 21.579 22 20.828 22 20V13C22 12.172 21.663 11.42 21.121 10.879C20.579 10.338 19.828 10 19 10H18ZM8 10V7C8 5.895 8.447 4.897 9.172 4.172C9.897 3.447 10.895 3 12 3C13.105 3 14.103 3.447 14.828 4.172C15.553 4.897 16 5.895 16 7V10H8Z"
                      fill="black"
                    />
                  </svg>
                </div>

                <p className="flex w-[103px] h-6 font-medium leading-5 text-center py-4 ">
                  ورود به سیستم
                </p>

                {generalError && (
                  <div className="mb-4 text-sm text-center text-red-600 bg-red-50 px-3 py-2 rounded">
                    {generalError}
                  </div>
                )}
                <div className="flex w-full flex-col h-fit mt-2.5 items-center">
                  <div className="flex px-3 mt-2.5 ">
                    <input
                      type="text"
                      name="username"
                      id="username"
                      autoComplete="name"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className={`flex w-[346px] h-10 p-2 rounded-xl border border-[#E8E8E8] text-[#A1A1A1] leading-5 outline-[#A1A1A1] ${
                        errors.username
                          ? "border-red-300 focus:ring-red-200"
                          : "border-gray-300 focus:ring-indigo-200"
                      }`}
                      placeholder="نام‌کاربری..."
                    />
                    {errors.username && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.username}
                      </p>
                    )}
                  </div>

                  <div className="flex py-2.5 px-3">
                    <input
                      type="password"
                      name="password"
                      id="password"
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`flex  w-[346px] h-10 px-2 rounded-xl border border-[#E8E8E8] text-[#A1A1A1] leading-5 outline-[#A1A1A1] ${
                        errors.password
                          ? "border-red-300 focus:ring-red-200"
                          : "border-gray-300 focus:ring-indigo-200"
                      }`}
                      placeholder="رمز عبور..."
                    />
                    {errors.password && (
                      <p className=" text-xs text-red-600">{errors.password}</p>
                    )}
                  </div>

                  <div className="flex px-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className={`flex w-[346px] h-10 rounded-xl text-white justify-center items-center bg-[#0088FF] ${
                        loading
                          ? "bg-indigo-400 cursor-not-allowed"
                          : "bg-indigo-600 hover:bg-indigo-700"
                      }`}
                    >
                      ورود
                    </button>
                  </div>

                  <p className="text-xs text-gray-500 text-center m-0 p-0">
                    username:f.sherafati ,password:1234
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
