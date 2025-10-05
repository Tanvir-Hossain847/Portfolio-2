import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import App from './App';
import Logo from './pages/logo';
import LogoCom from './component/logo/LogoCom';
import AllProjects from './pages/AllProjects';


const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
  {
    path: '/logo/:id',
    Component: Logo,
  },
  {
    path: '/projects',
    Component: AllProjects
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />,
  </StrictMode>,
)
