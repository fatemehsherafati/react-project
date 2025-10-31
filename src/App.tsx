import type { FC } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { useState, useEffect } from "react";
import Home from "./Pages/Home/index.tsx";
import MainLayout from "./layout/Main/index.tsx";
import Login from "./Pages/Login/index.tsx";
import UsersPage, { type User } from "./Pages/Users/index.tsx";

type PropType = {};

const App: FC<PropType> = (props) => {
  const {} = props;

  const users: User[] = [
    {
      id: 1,
      fullName: "دینا فرشادی",
      username: "d.farshadi",
      position: "توسعه دهنده فرانت",
      status: "فعال",
      createdAt: "1402/09/12",
      avatarUrl: "/src/assets/female.png",
    },
    {
      id: 2,
      fullName: "فاطمه شرافتی",
      username: "f.sherafati",
      position: "توسعه دهنده فرانت",
      status: "غیرفعال",
      createdAt: "1402/09/12",
      avatarUrl: "/src/assets/female.png",
    },
    {
      id: 3,
      fullName: "محمد نادرخانی",
      username: "m.naderkhani",
      position: "کارشناس نرم افزار",
      status: "فعال",
      createdAt: "1402/09/12",
      avatarUrl: "/src/assets/male.png",
    },
  ];

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(
    () => localStorage.getItem("logged_user") !== null
  );

  useEffect(() => {
    if (isLoggedIn) {
      localStorage.setItem("logged_user", "true");
    } else {
      localStorage.removeItem("logged_user");
    }
  }, [isLoggedIn]);

  const logIn = () => setIsLoggedIn(true);
  const logOut = () => setIsLoggedIn(false);

  return (
    <BrowserRouter>
      <Routes>
        {isLoggedIn ? (
          <Route
            path="/"
            element={<MainLayout onLogOut={logOut} isLoggedIn={isLoggedIn} />}
          >
            <Route index element={<Home />} />
            <Route path="/users" element={<UsersPage users={users} />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Route>
        ) : (
          <>
            <Route
              path="/login"
              element={
                <Login
                  onLogIn={logIn}
                  onLogOut={logOut}
                  isLoggedIn={isLoggedIn}
                />
              }
            />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        )}
      </Routes>
    </BrowserRouter>
  );
};

export default App;
