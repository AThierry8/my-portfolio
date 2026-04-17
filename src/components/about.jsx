export const About = () => {
    const gradientStyles = "bg-linear-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent";
    
    return (
        <section id="about" className="
            flex flex-col          
            lg:flex-row            
             justify-center items-center 
            gap-8 
            px-6 py-12            
            md:px-12              
            lg:px-20">            

            {/* Left — Text */}
            <div className="flex-1">
                <h1 className={`${gradientStyles} font-bold
                    text-3xl        
                    md:text-4xl     
                    lg:text-5xl`}>  
                    About Me
                </h1>

                <p className="text-gray-500 mt-4 font-sans font-medium
                    text-base       
                    md:text-lg">    
                    I'm <span className="text-gray-700 font-semibold">Thierry Abanenatwe</span>, a Year 2 Software Engineering student at the{" "}
                    <span className="text-gray-700 font-semibold">Adventist University of Central Africa (AUCA)</span> in Kigali, Rwanda.
                </p>
                <p className="text-gray-500 mt-4 font-sans font-medium
                    text-base md:text-lg">
                    I'm passionate about <span className="text-gray-700 font-semibold">web development and databases</span> — the art of building systems that are both functional and powerful.
                    I thrive when faced with <span className="text-gray-700 font-semibold">complex technical challenges</span> that require creative thinking.
                </p>
                <p className="text-gray-500 mt-4 font-sans font-medium
                    text-base md:text-lg">
                    My long-term vision is to <span className="text-gray-700 font-semibold">build my own tech startup</span> that solves real problems for people in Africa and beyond.
                    I'm currently building my skills and portfolio one project at a time.
                </p>
            </div>

            {/* Right — Stats Grid */}
            <div className="flex-1 w-full">
                <div className="grid grid-cols-2 gap-4">

                    <div className="bg-gray-200 p-6 rounded-lg shadow-md flex flex-col items-center justify-center">
                        <span className={`${gradientStyles} font-bold text-5xl md:text-6xl`}>2</span>
                        <p className={`${gradientStyles} font-semibold text-base md:text-lg mt-2 text-center`}>Years of Experience</p>
                    </div>

                    <div className="bg-gray-200 p-6 rounded-lg shadow-md flex flex-col items-center justify-center">
                        <span className={`${gradientStyles} font-bold text-5xl md:text-6xl`}>4+</span>
                        <p className={`${gradientStyles} font-semibold text-base md:text-lg mt-2 text-center`}>Technologies</p>
                    </div>

                    <div className="bg-gray-200 p-6 rounded-lg shadow-md flex flex-col items-center justify-center">
                        <span className={`${gradientStyles} font-bold text-5xl md:text-6xl`}>1+</span>
                        <p className={`${gradientStyles} font-semibold text-base md:text-lg mt-2 text-center`}>Projects Built</p>
                    </div>

                    <div className="bg-gray-200 p-6 rounded-lg shadow-md flex flex-col items-center justify-center">
                        <span className={`${gradientStyles} font-bold text-5xl md:text-6xl`}>∞</span>
                        <p className={`${gradientStyles} font-semibold text-base md:text-lg mt-2 text-center`}>Problems to Solve</p>
                    </div>

                </div>
            </div>

        </section>
    );
};
    