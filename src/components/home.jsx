import { Menu, SunMoon } from "lucide-react" ;
import Thierry from '../assets/Thierry.jpg'

export const Home = () => {
    return(
        <section id="home" className="flex flex-col md:flex-row items-center gap-8 px-8 py-12">
            <div className="flex flex-col items-start gap-4 justify-center md:w-1/2">
                <h1 className="text-3xl text-blue-800 font-semibold font-sans mb-4">Available For Opportunities</h1>
                <div>
                    <h2 className="text-5xl font-bold font-sans bg-linear-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Thierry <br />Abanenatwe</h2>
                </div>
                <div>
                    <p className="text-gray-600 text-lg mt-4 font-sans">
                        <span className="font-semibold">Software Engineer</span> studying at AUCA, Rwanda.<br/>
                        I love solving complex problems with code <br /> and building web applications that make a real difference.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 mt-4">
                    <a href="#projects" className="bg-linear-to-r from-blue-500 to-purple-500 text-white py-2 px-4 rounded-md hover:text-gray-800">View My Work</a>
                    <p className="text-blue-800 text-lg font-sans font-extrabold">SCROLL DOWN</p>
                </div>
            </div>
            <div className="flex-1 flex justify-center items-center">
                <div className="rounded-4xl bg-white/95 p-5 shadow-2xl shadow-blue-200/40 ring-1 ring-blue-100">
                    <img src={Thierry} alt="Thierry Abanenatwe" className="h-80 w-80 rounded-full object-cover " />
                </div>
            </div>
        </section>
    )
}