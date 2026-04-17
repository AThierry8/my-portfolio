export const Education = () => {
    const gradientStyles = "bg-linear-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent";

    return(
       <section id="education" className="flex flex-col min-h-fit justify-center  gap-5 ml-5 mr-5">
            {/* this is the education section 1 */}
            <div> 
                <h1 className={`${gradientStyles} text-6xl font-bold font-sans`}>EDUCATION</h1>
                    <p className={`${gradientStyles} text-3xl font-semibold`}>Academic Background</p>
            </div>
                {/* this is the education section 2 */} 
            <div className="bg-gray-200 p-4 rounded-lg shadow-md flex flex-col items-center justify-center gap-2">
                <p className="text-2xl font-semibold text-gray-600" >2024 — 2028</p>
                 <p className="text-2xl font-semibold text-gray-600" >BSc. Software Engineering</p>
                 <p className="text-lg text-gray-600" >Adventist University of Central Africa (AUCA) — Kigali, Rwanda</p>
                 <p className="text-md text-gray-500" ><span >Currently in Year 2 · Expected Graduation 2028</span></p>

            </div>
            
                


       </section>
    );
}    