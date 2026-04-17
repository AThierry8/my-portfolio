export const Skills = () => {
     const gradientStyles = "bg-linear-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent";
     const cardStyles = "bg-gray-300 text-blue-800  shadow-md rounded-m p-2 font-mono font-semibold";

    return(
        <section id="skills" className="flex flex-col justify-center  gap-5 px-5">
            {/* This is the upper part in the skills section */}
            <div>
                <h1 className={`${gradientStyles} text-4xl font-bold`}>Skills</h1>
                <p className="text-gray-800 text-lg mt-4 font-sans  font-semibold">What I work with</p>
            </div>
            {/* this is the lower part in the skills section */}
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:grid-cols-3">
                {/* first card */}
                <div className="bg-gray-200 p-4 rounded-lg shadow-md">
                    <h2 className={`${gradientStyles} text-2xl font-bold p-5`}>Frontend Development</h2>
                    <p className="text-gray-500 text-lg mt-4 font-sans font-medium"><span className={cardStyles} >HTML</span> <span className={cardStyles} >CSS</span> <span className={cardStyles} >JavaScript</span> <span className={cardStyles} >React</span></p>
                </div>
                {/* second card */}
                <div className="bg-gray-200 p-4 rounded-lg shadow-md">
                    <h2 className={`${gradientStyles} text-2xl font-bold p-5`}>Languages</h2>
                    <p className="text-gray-500 text-lg mt-4 font-sans font-medium"><span className={cardStyles} >Python</span> <span className={cardStyles} >JavaScript</span> <span className={cardStyles} >Java</span></p>

                </div>
                {/* third card */}
                <div className="bg-gray-200 p-4 rounded-lg shadow-md">
                    <h2 className={`${gradientStyles} text-2xl font-bold p-5`}>Interests</h2>
                    <p className="text-gray-500 text-lg mt-4 font-sans font-medium"><span className={cardStyles} >Web /App Dev</span> <span className={cardStyles} >Databases</span> <span className={cardStyles} >AI</span> </p>
                    <p className="mt-4"> <span className={`${cardStyles} p-2`}>System Design</span></p>
                </div>
                {/* fourth card */} 
                <div className="bg-gray-200 p-4 rounded-lg shadow-md">
                    <h2 className={`${gradientStyles} text-2xl font-bold p-5`}>Tools</h2>
                    <p className="text-gray-500 text-lg mt-4 font-sans font-medium"><span className={cardStyles} >Git</span> <span className={cardStyles} >GitHub</span> <span className={cardStyles} >Vscode</span></p>
                </div>
                

            </div>
            </section>

    );
}