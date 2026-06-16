import { createBrowserRouter, RouterProvider, Outlet, useLocation } from "react-router-dom";
import {useEffect} from "react";
import { Analytics } from "@vercel/analytics/react"

/*UTILS*/
import FadeInSection from "./utils/FadeInSection.jsx"
import {createStars, createShootingStar} from "./utils/StarGenerator.js"
/*UTILS*/

/* COMPONENTS  */
import Name from "./components/Name/Name.jsx"
import Socials from "./components/Socials/Socials.jsx"
import NavBar from "./components/NavBar/NavBar.jsx"
import Footer from "./components/Footer/Footer.jsx"
/* COMPONENTS */

/*PAGES*/
import ProjectsPage from "./pages/ProjectsPage/ProjectsPage.jsx";
import HomePage from "./pages/HomePage/HomePage.jsx";
/*PAGES*/


function RootLayout() {
  const location = useLocation();
  
  useEffect(() => {
    createStars(200);
    createShootingStar();
    createShootingStar();
  },[location]);
  
  return (
    <>
      <div className = "page">
        <Analytics/>
        <div className="main">
          <Socials/>
          <Name/>
          <NavBar/>
          <Outlet />
        </div>
        <Footer/>
      </div>
    </>
  );
}


function App(){
  
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout/>,
      children: [
        /* ADDED: index route now renders the new HomePage */
        {index: true, element: <HomePage/>},
        /* ADDED: projects route is now active */
        {path: "projects", element: <ProjectsPage/>},
        /* ADDED: project detail route with dynamic id */
        {path: "projects/:projectId", element: <ProjectsPage/>},
      ]
    }
  ])
  
  return (
    <div>
      <RouterProvider router={router} />
    </div>
    );
}

export default App;
