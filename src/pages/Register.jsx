import {useState} from "react"
import {useNavigate} from "react-router-dom"
import {useApp} from "../store/AppStore.jsx"

export default function Register(){
  const {actions}=useApp()
  const [form,setForm]=useState({name:"",email:"",password:""})
  const [error,setError]=useState("")
  const nav=useNavigate()

  //handle user register submit
  function onSubmit(e){
    e.preventDefault()
    if(!form.name||!form.email)return setError("Please fill all fields.")
    actions.register({name:form.name,email:form.email})
    nav("/")
  }

  return (
    <form onSubmit={onSubmit} className="max-w-md mx-auto mt-10 space-y-5 p-8 border rounded-2xl shadow-md bg-white dark:bg-neutral-900">
      <h1 className="text-3xl font-semibold text-center">Create Account</h1>
      {error && <p className="text-red-600 text-sm text-center">{error}</p>}

      {/* name field */}
      <label className="block">
        <span className="block text-sm mb-1">Name</span>
        <input className="input-field" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/>
      </label>

      {/* email field */}
      <label className="block">
        <span className="block text-sm mb-1">Email</span>
        <input type="email" className="input-field" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/>
      </label>

      {/* password field */}
      <label className="block">
        <span className="block text-sm mb-1">Password</span>
        <input type="password" className="input-field" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required minLength={6}/>
      </label>

      {/* submit btn */}
      <button className="btn-primary w-full">Register</button>
    </form>
  )
}
