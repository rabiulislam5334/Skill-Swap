import { createBrowserRouter } from "react-router";
import Root from "../Loyout/Root";
import Home from "../Pages/Home";
import Allcourse from "../Pages/Allcourse";
import SingleCourse from "../Pages/SingleCourse";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, element: <Home></Home> },
      { path: "/course_details", element: <Allcourse></Allcourse> },
      { path: "/single_details/:id", element: <SingleCourse></SingleCourse> },
    ],
  },
]);
