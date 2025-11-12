import {useState} from "react"
import {useNavigate,useParams} from "react-router-dom"
import {useApp} from "../store/AppStore.jsx"

export default function EventForm(){
  const {id}=useParams()
  const editing=Boolean(id)
  const {state,actions}=useApp()
  const nav=useNavigate()

  // load event if editing, else start empty
  const current=editing
    ? state.events.find(e=>String(e.id)===String(id))
    : {title:"",venueId:"",date:"",description:"",image:""}

  const [form,setForm]=useState(current)
  const [msg,setMsg]=useState("")
  const [addingVenue,setAddingVenue]=useState(false)
  const [newVenue,setNewVenue]=useState({name:"",address:""})

  // update form fields or preview img
  function handleChange(e){
    const {name,value,files}=e.target
    if(name==="image" && files?.[0]){
      const reader=new FileReader()
      reader.onload=()=>setForm({...form,image:reader.result})
      reader.readAsDataURL(files[0])
    }else setForm({...form,[name]:value})
  }

  // add or edit event
  async function handleSubmit(e){
    e.preventDefault()
    if(editing){
      await actions.updateEvent({...form,id,venueId:form.venueId})
      setMsg("Event updated!")
    }else{
      await actions.addEvent({...form,venueId:form.venueId})
      setMsg("Event created!")
    }
    setTimeout(()=>nav("/events"),1000)
  }

  //small helper to create new venue on the fly
  async function handleAddVenue(){
    if(!newVenue.name.trim()||!newVenue.address.trim())return
    const res=await fetch("http://localhost:3001/venues",{
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify(newVenue)
    })
    const data=await res.json()
    state.venues.push(data)
    setForm({...form,venueId:data.id})
    setNewVenue({name:"",address:""})
    setAddingVenue(false)
  }

  return (
    //main form container
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-5 p-6 bg-white dark:bg-neutral-900 rounded-2xl shadow-md">
      <h1 className="text-3xl font-bold">{editing?"Edit Event":"Create Event"}</h1>
      {msg && <p className="text-green-600 text-sm">{msg}</p>}

      {/*title field */}
      <label className="block">
        <span className="block text-sm mb-1">Title</span>
        <input name="title" value={form.title} onChange={handleChange} required className="input-field" placeholder="Event name"/>
      </label>

      {/*venue dropdown or add new */}
      <label className="block">
        <span className="block text-sm mb-1">Venue</span>
        <select name="venueId" value={form.venueId} onChange={e=>{
          if(e.target.value==="new")setAddingVenue(true)
          else handleChange(e)
        }} required className="input-field">
          <option value="">Select venue</option>
          {state.venues.map(v=>(<option key={v.id} value={v.id}>{v.name}</option>))}
          <option value="new">+ Add new venue</option>
        </select>
      </label>

      {addingVenue && (
        <div className="border p-4 rounded-md bg-neutral-50 dark:bg-neutral-900 space-y-3">
          <h2 className="font-semibold text-lg">Add a new venue</h2>
          <input placeholder="Venue name" value={newVenue.name} onChange={e=>setNewVenue({...newVenue,name:e.target.value})} className="input-field"/>
          <input placeholder="Address" value={newVenue.address} onChange={e=>setNewVenue({...newVenue,address:e.target.value})} className="input-field"/>
          <div className="flex gap-2">
            <button type="button" onClick={handleAddVenue} className="btn-primary">Save Venue</button>
            <button type="button" onClick={()=>setAddingVenue(false)} className="btn-outline">Cancel</button>
          </div>
        </div>
      )}

      {/*date and description */}
      <label className="block">
        <span className="block text-sm mb-1">Date & Time</span>
        <input type="datetime-local" name="date" value={form.date} onChange={handleChange} required className="input-field"/>
      </label>

      <label className="block">
        <span className="block text-sm mb-1">Description</span>
        <textarea name="description" value={form.description} onChange={handleChange} rows="4" className="input-field resize-none" placeholder="Describe the event..."/>
      </label>

      {/* image upload preview */}
      <label className="block">
        <span className="block text-sm mb-1">Event Image</span>
        <input type="file" accept="image/*" name="image" onChange={handleChange} className="block w-full text-sm"/>
        {form.image && (
          <img src={form.image} alt="Event preview" className="mt-3 w-full max-h-64 object-cover rounded-md border"/>
        )}
      </label>

      {/* action btns */}
      <div className="flex gap-2 pt-2">
        <button type="submit" className="btn-primary">{editing?"Save Changes":"Create Event"}</button>
        <button type="button" onClick={()=>nav("/events")} className="btn-outline">Cancel</button>
      </div>
    </form>
  )
}
