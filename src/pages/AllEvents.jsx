import {useState} from "react"
import {Link} from "react-router-dom"
import {useApp} from "../store/AppStore.jsx"
import EventCard from "../components/EventCard.jsx"
import {motion} from "framer-motion"

export default function AllEvents(){
  const {state}=useApp()
  // q is for search query
  const [q,setQ]=useState("")
  
  // filter + sort events by title and date
  const rows=state.events
    .filter(e=>e.title.toLowerCase().includes(q.toLowerCase()))
    .sort((a,b)=>a.date.localeCompare(b.date))

  return (
    // small fade animation on load
    <motion.section
      className="page-section"
      initial={{opacity:0, y:15}}
      animate={{opacity:1, y:0}}
      exit={{opacity:0, y:-15}}
      transition={{duration:0.3, ease:"easeOut"}}
    >
      {/* top bar with search + create btn */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
        <input
          className="input-field"
          placeholder="Search events..."
          value={q}
          onChange={e=>setQ(e.target.value)}
        />
        <Link to="/events/new" className="btn-outline text-center">+ Create Event</Link>
      </div>

      {/* list of event cards or msg if empty */}
      {rows.length>0 ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map(ev=>(
            <EventCard key={ev.id} event={ev}/>
          ))}
        </ul>
      ) : (
        <p className="opacity-70 text-center">No events found.</p>
      )}
    </motion.section>
  )
}
