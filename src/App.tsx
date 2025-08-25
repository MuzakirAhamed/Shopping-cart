import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import CartPage from "./pages/CartPage"

const router = createBrowserRouter([
  {
    element: <Navbar />,
    children: [{
      path: "/", element: <Home />
    }, {
      path: "/cart", element: <CartPage />
    }]
  }
])
function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App
