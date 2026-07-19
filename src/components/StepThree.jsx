function StepThree({handleBack,formData,confirmed,setConfirmed,handleSubmit}) {
    return (
        <div className="w-full max-w-md border border-slate-200 bg-white p-8 rounded-2xl shadow-sm space-y-6">
            <h2 className="text-xl font-bold text-slate-800 text-center tracking-tight">
                Review Your Details
            </h2>

            <div className="bg-slate-50 border border-slate-100 p-5 rounded-xl space-y-3.5">
                <p className="flex justify-between text-sm text-slate-600 border-b border-slate-200/60 pb-2">
                    <strong className="font-semibold text-slate-700">Name:</strong> 
                    <span className="text-slate-900 font-medium">{formData.name}</span>
                </p>

                <p className="flex justify-between text-sm text-slate-600 border-b border-slate-200/60 pb-2">
                    <strong className="font-semibold text-slate-700">Email:</strong> 
                    <span className="text-slate-900 font-medium break-all">{formData.email}</span>
                </p>

                <p className="flex justify-between text-sm text-slate-600 border-b border-slate-200/60 pb-2">
                    <strong className="font-semibold text-slate-700">Date of Birth:</strong> 
                    <span className="text-slate-900 font-medium">{formData.dob}</span>
                </p>

                <p className="flex justify-between text-sm text-slate-600">
                    <strong className="font-semibold text-slate-700">Username:</strong> 
                    <span className="text-slate-900 font-medium">{formData.username}</span>
                </p>
            </div>
            <div className="flex items-start gap-3 px-1">
                <input 
                    type="checkbox" 
                    id="confirm" 
                    className="h-4 w-4 mt-0.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 accent-indigo-600 cursor-pointer"
                     checked={confirmed}
    onChange={(e) => setConfirmed(e.target.checked)}
                />
                <label htmlFor="confirm" className="text-sm font-medium text-slate-600 cursor-pointer select-none">
                    I confirm all details are correct.
                </label>
            </div>
            <div className="flex gap-4 pt-2">
                <button 
                    className="w-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-sm font-semibold py-2.5 px-4 cursor-pointer rounded-lg transition-colors duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
                    onClick={() => handleBack()}
                >
                    Back
                </button>
                <button 
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2.5 px-4 cursor-pointer rounded-lg transition-colors duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
                    disabled={!confirmed}
    onClick={handleSubmit}
                >
                    Submit
                </button>
            </div>
        </div>
    );
}

export default StepThree;