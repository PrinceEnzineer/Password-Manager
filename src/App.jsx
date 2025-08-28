import './App.css'
import { Navbar } from './compontent/Navbar'
import { Manager } from './compontent/Manager'
import { Footer } from './compontent/Footer'
import { ToastContainer } from 'react-toastify'

function App() {

  return (
    <>
    <Navbar/>
    <ToastContainer/>
    <div className="bg-purple-100 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
        <Manager />
      </div>
    <Footer/>
    </>
  )
}

export default App
