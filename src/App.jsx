import {Routes, Route} from 'react-router-dom'
import Home from './Pages/Home'
import Signup from './Pages/Signup'
import Login from './Pages/Login'
import ProtectedRoute from './Pages/ProtectedRoute'
import NotFound from './Pages/NotFound'



const App = () => {

  return (
    <div>

      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/Login" element={<Login />} />
        <Route path="*" element={<NotFound />} />

        <Route path="/Home" element={
          <ProtectedRoute> <Home /> </ProtectedRoute>
          } />

      </Routes>

    </div>
  )
}

export default App
