import {useApp} from "../store/AppStore.jsx"
import {Link} from "react-router-dom"

export default function MyAttending(){
  const {state}=useApp()
  const me=state.session.userId
  const mine=state.events.filter(e=>e.attendees.includes(me))
{/* shows list of events the user RSVP’d for */}
  return (
    
    <section className="page-section">
      <h1 className="text-2xl font-bold">My Attending</h1>
      <ul className="grid gap-3 sm:grid-cols-2">
        {mine.map(e=>(
          <li
              key={e.id}
              className="p-4 border rounded-lg bg-white/80 dark:bg-neutral-900/70 
                        transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_20px_-4px_rgba(99,102,241,0.25)]
                        hover:border-indigo-400/70 dark:hover:border-indigo-500/50 hover:bg-white/95 dark:hover:bg-neutral-900/90"
            >
              <Link to={`/events/${e.id}`} className="font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                {e.title}
              </Link>
              <p className="text-sm opacity-70">{new Date(e.date).toLocaleString()}</p>
            </li>
            
        ))}
        {mine.length===0&&<p className="opacity-70">No RSVPs yet.</p>}
      </ul>
    </section>
  )
}
