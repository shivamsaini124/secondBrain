import Dashboard from "./pages/Dashboard"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Signup from "./pages/Signup"
import SignIn from "./pages/Signin"
import ProtectedRoute from "./components/protectedRoute"
import SharedBrain from "./pages/SharedBrain"

function App() {
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/signin" element={<SignIn/>}/>
        <Route path="/share/:hash" element={<SharedBrain/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
