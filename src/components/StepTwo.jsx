
function StepTwo({formData,handleChange,errors,handleNext,handleBack})
{
    return(
         <div className="w-full max-w-md border border-slate-200 bg-white p-8 rounded-2xl shadow-sm space-y-6">
           <div>
             <div className="space-y-5">
                    <div className="flex flex-col gap-1.5">
                <label htmlFor="username" className="text-sm font-semibold text-slate-700">
                   UserName
                </label>
                <input 
                    type="text" 
                    id="username" 
                    placeholder="Enter Your UserName" 
                    value={formData.username}
                    required
                    className={`w-full px-3.5 py-2 border rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-all `}
                    onChange={(event)=>handleChange("username",event.target.value)}
                />
                {errors.username&& (<p className="text-red-500 text-sm">{errors.username}</p>)}
            </div>
            <div className="flex flex-col gap-1.5">
                <label htmlFor="password" className="text-sm font-semibold text-slate-700">
                    Password
                </label>
                <input 
                    type="password" 
                    id="password" 
                    placeholder="Enter Your password" 
                    value={formData.password}
                    required
                    className={`w-full px-3.5 py-2 border rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-all `}
                    onChange={(event)=>handleChange("password",event.target.value)}
                />
                {errors.password&& (<p className="text-red-500 text-sm">{errors.password}</p>)}
            </div>
            
            <div className="flex flex-col gap-1.5">
                <label htmlFor="conpass" className="text-sm font-semibold text-slate-700">
                    Confirm Password
                </label>
                <input 
                    type="password" 
                    id="conpass" 
                    placeholder="confirm your password"  
                    value={formData.confirmPassword}
                    required
                    className={`w-full px-3.5 py-2 border rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-all `}
                    onChange={(event)=>handleChange("confirmPassword",event.target.value)}
                />
                {errors.confirmPassword&& (<p className="text-red-500 text-sm">{errors.confirmPassword}</p>)}
            </div>
        </div>
           </div>
           <div className="flex gap-4">
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2.5 px-4 cursor-pointer rounded-lg transition-colors duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
           onClick={()=>handleBack()}
           >Back</button>
           <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2.5 px-4 cursor-pointer rounded-lg transition-colors duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
           onClick={()=>handleNext()}
           >Next</button>
           </div>
        </div>
    )
}
export default StepTwo;