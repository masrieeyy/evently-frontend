import {useState} from "react"
import {useNavigate} from "react-router-dom"
import {useApp} from "../store/AppStore.jsx"

export default function Login(){
  const {actions}=useApp()
  const [form,setForm]=useState({email:"",password:""})
  const [error,setError]=useState("")
  const nav=useNavigate()

  //handle login form submit
  async function onSubmit(e){
    e.preventDefault()
    const ok=await actions.login(form.email,form.password)
    if(!ok)return setError("Invalid email or password.")
    nav("/")
  }
    {/*simple login form ui*/}

  return (
    <form onSubmit={onSubmit} className="max-w-md mx-auto mt-10 space-y-5 p-8 border rounded-2xl shadow-md bg-white dark:bg-neutral-900">
      <h1 className="text-3xl font-semibold text-center">Welcome back</h1>
      {error && <p className="text-red-600 text-sm text-center">{error}</p>}

      {/*email input*/}
      <label className="block">
        <span className="block text-sm font-medium mb-1">Email</span>
        <input type="email" className="input-field"
          value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/>
      </label>

      <label className="block">
        <span className="block text-sm font-medium mb-1">Password</span>
        <input type="password" className="input-field"
          value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required/>
      </label>
      <button type="submit" className="btn-primary w-full">Sign In</button>
    </form>
  )
}
