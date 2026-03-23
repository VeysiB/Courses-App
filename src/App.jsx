import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses, {
  courseDeleteAction,
  coursesLoader,
} from "./pages/course/Courses";
import MainLayout from "./layouts/MainLayout";
import Contact from "./pages/help/Contact";
import Faq from "./pages/help/Faq";
import HelpLayout from "./layouts/HelpLayout";
import CourseDetailsPage, {
  courseDetailsLoader,
} from "./pages/course/CourseDetails";
import CourseLayout from "./layouts/CourseLayout";
import CourseEdit from "./pages/course/CourseEdit";
import CourseCreate from "./pages/course/CourseCreate";
import { courseAction } from "./pages/course/CourseForm";
import NotFoundPage from "./pages/error/NotFoundPage";
import ErrorPage from "./pages/error/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "home", element: <Home /> },
      { path: "about", element: <About /> },
      {
        path: "courses",
        element: <CourseLayout />,
         errorElement:<ErrorPage/>,
        children: [
          { index: true, element: <Courses />, loader: coursesLoader },
          {
            id: "course-details",
            path: ":courseid",           
            loader: courseDetailsLoader,
            children: [
              {
                index: true,
                element: <CourseDetailsPage />,
              },
              { path: "edit", element: <CourseEdit />, action: courseAction },
              {
                path: "delete",
                action: courseDeleteAction,
              },
            ],
          },

          { path: "create", element: <CourseCreate />, action: courseAction },
        ],
      },
      // { path: "courses", element: <Courses />, loader: coursesLoader },
      // { path: "courses/:courseid", element: <CourseDetailsPage /> ,loader:courseDetailsLoader},
      {
        path: "help",
        element: <HelpLayout />,
        children: [
          { path: "contact", element: <Contact /> },
          { path: "faq", element: <Faq /> },
        ],
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
