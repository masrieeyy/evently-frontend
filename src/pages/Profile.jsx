import {useState} from "react"
import {useApp} from "../store/AppStore.jsx"
import ThemeToggle from "../components/ThemeToggle.jsx"
import {Eye, EyeOff} from "lucide-react"

export default function Profile(){
  const {state}=useApp()
  const me=state.users.find(u=>u.id===state.session.userId)
  const [edit,setEdit]=useState(false)
  const [showPass,setShowPass]=useState(false)
  const [form,setForm]=useState({...me,password:me?.password||""})

  if(!me)return <p className="opacity-70">You are not logged in.</p>

  function handleChange(e){setForm({...form,[e.target.name]:e.target.value})}

  //save updated user info to localStorage
  function handleSave(){
    const updated=state.users.map(u=>u.id===me.id?{...u,...form}:u)
    localStorage.setItem("evently-store",JSON.stringify({...state,users:updated}))
    setEdit(false)
    window.location.reload()
  }

  return (
    <section className="page-section max-w-2xl mx-auto space-y-6">
      {/* header with title and theme toggle */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">My Profile</h1>
        <ThemeToggle/>
      </div>

      {/* show profile info if not editing */}
      {!edit ? (
        <div className="space-y-3 p-6 rounded-2xl border bg-white/80 dark:bg-neutral-900/70 shadow-md">
          <p><span className="font-semibold">Name:</span> {me.name}</p>
          <p><span className="font-semibold">Email:</span> {me.email}</p>
          <p><span className="font-semibold">Password:</span> {"•".repeat(form.password.length||8)}</p>
          <button onClick={()=>setEdit(true)} className="btn-outline mt-4">Edit Profile</button>
        </div>
      ) : (
        <>
          {/* editable form */}
          <div className="space-y-3 p-6 rounded-2xl border bg-white/80 dark:bg-neutral-900/70 shadow-md">
            <label className="block">
              <span className="block text-sm mb-1">Name</span>
              <input name="name" value={form.name} onChange={handleChange} className="input-field"/>
            </label>

            <label className="block">
              <span className="block text-sm mb-1">Email</span>
              <input name="email" value={form.email} onChange={handleChange} className="input-field"/>
            </label>

            {/* password input with toggle eye */}
            <label className="block relative">
              <span className="block text-sm mb-1">Password</span>
              <input 
                type={showPass?"text":"password"} 
                name="password" 
                value={form.password} 
                onChange={handleChange} 
                className="input-field pr-10"
              />
              <button 
                type="button"
                onClick={()=>setShowPass(!showPass)}
                className="absolute right-3 top-[35px] text-neutral-600 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200 transition"
              >
                {showPass ? <EyeOff size={18}/> : <Eye size={18}/>}
              </button>
            </label>

            {/* action buttons */}
            <div className="flex gap-2 pt-3">
              <button onClick={handleSave} className="btn-primary">Save</button>
              <button onClick={()=>setEdit(false)} className="btn-outline">Cancel</button>
            </div>
          </div>
        </>
      )}
    </section>
  )
}
