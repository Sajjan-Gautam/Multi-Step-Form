
function StepOne({formData,handleChange,errors,handleNext})
{
    return(
        <div className="w-full max-w-md border border-slate-200 bg-white p-8 rounded-2xl shadow-sm space-y-6">
           <div>
             <div className="space-y-5">
                    <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-sm font-semibold text-slate-700">
                   Name
                </label>
                <input 
                    type="text" 
                    id="name" 
                    placeholder="Enter Your Name" 
                    value={formData.name}
                    required
                    className={`w-full px-3.5 py-2 border rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-all `}
                    onChange={(event)=>handleChange("name",event.target.value)}
                />
                {errors.name&& (<p className="text-red-500 text-sm">{errors.name}</p>)}
            </div>
            <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-sm font-semibold text-slate-700">
                    Email
                </label>
                <input 
                    type="email" 
                    id="email" 
                    placeholder="Enter Your Email" 
                    value={formData.email}
                    required
                    className={`w-full px-3.5 py-2 border rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-all `}
                    onChange={(event)=>handleChange("email",event.target.value)}
                />
                {errors.email && (<p className="text-red-500 text-sm">{errors.email}</p>)}
            </div>
            
            <div className="flex flex-col gap-1.5">
                <label htmlFor="dob" className="text-sm font-semibold text-slate-700">
                    Date Of Birth
                </label>
                <input 
                    type="date" 
                    id="dob" 
                    placeholder="Enter date of birth"  
                    value={formData.dob}
                    required
                    className={`w-full px-3.5 py-2 border rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-all `}
                    onChange={(event)=>handleChange("dob",event.target.value)}
                />
                {errors.dob && (<p className="text-red-500 text-sm">{errors.dob}</p>)}
            </div>
        </div>
           </div>
           <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2.5 px-4 cursor-pointer rounded-lg transition-colors duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
           onClick={()=>handleNext()}
           >Next</button>
        </div>
    )
}
export default StepOne;