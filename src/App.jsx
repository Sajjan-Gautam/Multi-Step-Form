import { use, useState } from "react";
import StepOne from "./components/StepOne";
import StepTwo from "./components/StepTwo";
import StepThree from "./components/StepThree";
import Done from "./components/Done";
import ProgressBar from "./components/ProgressBar";
function App()
{
  const [step,setStep]=useState(1);
  const [data,setData]=useState({
  name: "",
  email: "",
  dob: "",
  username: "",
  password: "",
  confirmPassword: ""
});
const [errors,setErrors]=useState({})
const [confirmed, setConfirmed] = useState(false);
const handleChange=(field,value)=>{
  setData(prev=>({...prev,[field]:value}))
}
const newError={
}
const handleSubmit = () => {
  setStep(prev => prev + 1);
};
const validateStepOne=()=>{
  const newError={}
  if(data.name==="")
  {
    newError.name="Name required"
  }
  if(!data.email.includes("@"))
  {
    newError.email="Email invalid";
  }
  if(data.dob==="")
  {
    newError.dob="Date Of Birth required";
  }
 setErrors(newError);
  if(Object.keys(newError).length===0)
  {
    return true;
  }
  else {
    return false;
  }
}
const validateStepTwo=()=>{
  const newError={};
  if(data.username==="")
  {
    newError.username="username is  required"
  }
  else if(data.username.length<4)
  {
    newError.username="Username must be at least 4 characters"
  }
  if(data.password==="")
  {
    newError.password="Password is required"
  }
  else if(data.password.length<6)
  {
    newError.password="Password must be at least 6 characters"
  }
  if(data.confirmPassword==="")
  {
    newError.confirmPassword="Confirm Your Password"
  }
  else if(data.password!==data.confirmPassword)
  {
    newError.confirmPassword="Passwords do not match"
  }
  setErrors(newError);
  if(Object.keys(newError).length===0)
  {
    return true;
  }
  else {
    return false;
  }

}
const handleBack=()=>{
  setErrors({});
  setStep(prev=>prev-1)
}
const handleNext=()=>{
  if(step===1)
  {
   const  valid=validateStepOne();
    if(valid)
    {
      setStep(prev=>prev+1);
    }
  }
  if(step===2)
  {
    const valid =validateStepTwo();
    if(valid)
    {
      setStep(prev=>prev+1);
    }
  }
}
  return(
    <div className="min-h-screen w-full bg-slate-50 flex flex-col items-center justify-center">
      {step <= 3 && <ProgressBar step={step} />}
      {step === 1 && <StepOne formData={data} handleChange={handleChange} errors={errors} handleNext={handleNext}/>}
    {step === 2 && <StepTwo formData={data} handleChange={handleChange} errors={errors} handleNext={handleNext} handleBack={handleBack}/>}
    {step === 3 && <StepThree formData={data} handleBack={handleBack} confirmed={confirmed}
    setConfirmed={setConfirmed} handleSubmit={handleSubmit}/>}
    {step==4 && <Done/>}
    </div>
  )
}
export default App;