import { createBrowserRouter } from "react-router";
import Root from "../Loyout/Root";
import Home from "../Pages/Home";
import Allcourse from "../Pages/Allcourse";
import SingleCourse from "../Pages/SingleCourse";
import AuthLayout from "../Loyout/AuthLayout";
import Loging from "../Pages/Loging";
import Registration from "../Pages/Registration";
import PrivetRouter from "./PrivetRouter";
// import Loader from "../Components/Loader";
import ForgotPassword from "../Pages/ForgotPassword";
import MyProfile from "../Pages/MyProfile";
import ErrorPage from "../Pages/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: "/course_details", element: <Allcourse /> },

      // protected route
      {
        path: "/single_details/:id",
        element: (
          <PrivetRouter>
            <SingleCourse />
          </PrivetRouter>
        ),
      },

      {
        path: "/my_profile",
        element: (
          <PrivetRouter>
            <MyProfile />
          </PrivetRouter>
        ),
      },
      {
        path: "/auth/forgot-password",
        element: <ForgotPassword></ForgotPassword>,
      },
      // Auth layout
      {
        path: "/auth",
        element: <AuthLayout />,
        children: [
          { path: "login", element: <Loging /> },
          { path: "registration", element: <Registration /> },
        ],
      },
    ],
  },
]);
