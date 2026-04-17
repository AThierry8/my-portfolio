



import { useState } from 'react'
import { Home} from './components/home'
import { About } from './components/about'
import { Skills } from './components/skills'
import { Projects } from './components/projects'
import { Education } from './components/education'
import { Contact } from './components/contact'
import { Navigation } from './components/navigation'
import { SunMoon, Menu } from "lucide-react" ;

function App() {
  const [isNavOpen, setIsNavOpen] = useState(false)

  return (
    <div className="bg-gray-100 overflow-x-hidden">
      <header className="fixed inset-x-0 top-0 z-30 bg-gray-200 shadow-sm">
        <div className="flex flex-row justify-between items-center h-16 px-8">
          <a href="#contact" className="bg-linear-to-r from-blue-500 to-purple-500  text-white  rounded-md mr-4 px-1 py-1 md:py-2 md:px-2 lg:py-2 lg:px-4 hover:text-gray-800 font-sans">Get In Touch</a>
          <h1 className="text-transparent bg-clip-text bg-linear-to-r from-blue-500 to-purple-500 text-3xl font-bold font-sans">My Portfolio</h1>
          <div className="flex flex-row items-center gap-4">
            <button><SunMoon size={24}/></button>
            <button onClick={() => setIsNavOpen(true)} className="hover:bg-gray-300 rounded-md p-2 active:bg-gray-400">
              <Menu size={24}/>
            </button>
          </div>
        </div>
      </header>
      <main className="pt-16">
        <Navigation isOpen={isNavOpen} onClose={() => setIsNavOpen(false)} />
        <Home/>
        <About/>
        <Skills/>
        <Projects/>
        <Education/>
        <Contact/>
      </main>
    </div>
  )
}

export default App
