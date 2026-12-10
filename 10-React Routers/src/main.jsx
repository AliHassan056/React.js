import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import SecondPage from './Components/SecondPage.jsx'
import FirstPage from './Components/FirstPage.jsx'

const router = createBrowserRouter([
  {
    path: '/', element: <App></App>, children: [
     {path:'/' , element:<FirstPage></FirstPage>},
     {path:'/about' , element:<SecondPage></SecondPage>}
  ] },

])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
