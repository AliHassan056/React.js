import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { store } from "./redux/store.js";
import { Provider } from "react-redux";
import { createBrowserRouter } from "react-router";
import ProductGrid from "./Components/ProductGrid.jsx";
import Cart from "./Components/Cart.jsx";
import { RouterProvider } from "react-router";
const router = createBrowserRouter([
  {path:'/',element : <App></App>, children : [
    {path:'/' , element : <ProductGrid></ProductGrid>},
    {path:'/cart',element:<Cart></Cart>}
  ]}
])
createRoot(document.getElementById("root")).render(
  <StrictMode>
    
      <Provider store={store}>
      <RouterProvider router={router}></RouterProvider>
    </Provider>
    
  </StrictMode>,
);
