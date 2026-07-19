function ProgressBar({ step }) {
  const progress = (step / 3) * 100;

  return (
    <div className="w-full max-w-md mb-6">
      <p className="text-sm font-medium text-slate-600 mb-2">
        Step {step} of 3
      </p>

      <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-600 transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}

export default ProgressBar;