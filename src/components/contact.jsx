import linkedIn from '../assets/linked in.jpeg'
import github from '../assets/github.jpeg'
import gmail from '../assets/gmail.jpeg'


export const  Contact = () => {
    const gradientStyles = "bg-linear-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent";

    return(
        <section id="contact" className="flex flex-col  py-10  gap-10 ">
            <div className="flex  flex-col gap-4 md:flex-row  justify-center items-center px-5">
            {/* this is the first part of the contact section */}
            <div className="flex-1">
                <h1 className={`${gradientStyles} text-5xl font-bold font-sans`}>CONTACT</h1>
                <p className={`${gradientStyles} text-4xl font-semibold`}>Let's <br /> connect!</p>
                <div>
                    <p className="text-gray-700 font-mono mt-4"> 
                        I'm always open to connecting with developers, mentors, and anyone building interesting things.
                        Whether it's collaboration, opportunities, or just a conversation about tech — reach out.
                    </p>
                </div>
                <div className="bg-gray-300 rounded-md shadow-md mt-4 p-5">
                    <p  className="text-gray-800 font-medium ">
                    My goal is to <span>build a tech startup</span> that solves real problems for people in Africa and beyond.
                    If you share that vision or want to be part of that journey, I'd love to hear from you.
                    </p>
                </div>
            </div>
            {/* this is the second part of the contact section */}
            <div className="flex-1 rounded-md shadow-md px-6 py-5 bg-gray-200 flex flex-col gap-6 ">
                <div>
                    <a href="mailto:ab004thierry@gmail.com" class="contact-link">
                       <div className='flex flex-row'>
                    <img className='w-8 h-8 rounded-md' src={gmail} alt="Gmail" />
                        <p className="text-gray-800 font-medium ml-2">ab004thierry@gmail.com</p>
                        </div>
                    </a>
                </div>
                
                <div>
                    <a href="https://github.com/AThierry8" target="_blank" className="contact-link">
                        <div className='flex flex-row'>
                    <img className='w-8 h-8 rounded-md' src={github} alt="GitHub" />
                        <p className="text-gray-800 font-medium ml-2">AThierry8</p>
                        </div>
                    </a>
                </div>

                <div>
                    <a href="https://www.linkedin.com/in/thierry-abanenatwe-53636731b/" target="_blank" class="contact-link">
                    <div className='flex flex-row'>
                    <img className='w-8 h-8 rounded-md' src={linkedIn} alt="LinkedIn" />
                        <p className="text-gray-800 font-medium ml-2">Thierry Abanenatwe</p>
                        </div>
                    </a>
                </div>
            </div>
            </div>
             <footer className="flex flex-row justify-between gap-5  bg-gray-200  h-auto py-4 items-center px-5">
                <p>© 2025 <span>Thierry Abanenatwe</span>. Built with purpose.</p>
                <p>Kigali, <span>Rwanda</span> 🇷🇼</p>

             </footer>
        </section>
    );
}