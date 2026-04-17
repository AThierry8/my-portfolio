export const Projects = () => { 
    const gradientStyles = "bg-linear-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent";

    return( 
        <section id="projects" className="flex flex-col min-h-fit justify-center  gap-5 px-5">
            {/* this is the projects section 1 */}
            <div> 
                <h1 className={`${gradientStyles} text-6xl font-bold`}>PROJECTS</h1>
                    <p className={`text-blue-800 text-4xl font-bold mt-7`}>WHAT I'VE BUILT</p>
            </div>
                {/* this is the projects section 2 */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-2">
                {/* this is the first project card */}
                <div className="bg-gray-200 p-4 rounded-lg shadow-md flex flex-col items-center justify-center">
                    <h2 className={`${gradientStyles} text-3xl font-bold p-5`}>Todo List App</h2>
                    <h3 className="text-2xl font-bold text-gray-500 mb-3">A simple task management app</h3>
                    <p class="text-gray-500 text-lg mt-4 font-sans font-medium" >
                        A task management web application that allows users to add, complete, and delete daily tasks.
                        Built to practice DOM manipulation, event handling, and local state management in JavaScript.
                   </p>
                    <div className="">
                        <a href="https://github.com/ThierryAbanenatwe" target="_blank" className="text-blue-500 hover:text-blue-700">→ GitHub</a>
                        <span className="text-gray-700 font-semibold ml-2">Live demo soon</span>
                 </div>
                </div>
                {/* this is the second project card */}
                <div className="bg-gray-200 p-4 rounded-lg shadow-md flex flex-col items-center justify-center">
                    <h2 className={`${gradientStyles} text-3xl font-bold p-5`}>Coming Soon.....</h2>
                    <p class="text-gray-500 text-lg mt-4 font-sans font-medium">
                    Next project in progress. Currently learning React and backend development to build something more powerful.
                    Check back soon or follow on GitHub for updates.
                    </p>
                      <div class="flex flex-row gap-2 mt-4">
                        <span className="font-semibold">React</span>
                        <span className="font-semibold">Node.js</span>
                        <span className="font-semibold">MYSQL Database</span>
                        </div>
                        <div class="">
                        <a href="https://github.com/ThierryAbanenatwe" target="_blank" className="text-blue-500 hover:text-blue-700">→ Follow on GitHub</a>
                      </div>
                </div>

            </div>

        </section>


    )

}
