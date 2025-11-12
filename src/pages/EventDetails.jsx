import {useParams,Link,useNavigate} from "react-router-dom"
import {useApp} from "../store/AppStore.jsx"
import {motion} from "framer-motion"

export default function EventDetails(){
  const {id}=useParams()
  const {state,actions}=useApp()
  const nav=useNavigate()

  // get event by id from params
  const ev=state.events.find(e=>String(e.id)===id)
  if(!ev)return <p className="opacity-70">Event not found.</p>

  const venue=state.venues.find(v=>v.id===ev.venueId)
  const me=state.session.userId
  const attending=ev.attendees.includes(me)

  // toggle rsvp join/leave
  function handleRSVP(){actions.rsvpToggle(ev.id,me)}

  return (
    // motion fade anim for details page
    <motion.section
      className="page-section max-w-3xl mx-auto"
      initial={{opacity:0, y:15}}
      animate={{opacity:1, y:0}}
      exit={{opacity:0, y:-15}}
      transition={{duration:0.3, ease:"easeOut"}}
    >
      {/* cover image if available */}
      {ev.image && (
        <img src={ev.image} alt={ev.title} className="w-full h-80 object-cover rounded-xl border"/>
      )}

      {/* header with title and edit/delete */}
      <div className="flex items-start justify-between gap-2">
        <h1 className="text-3xl font-bold">{ev.title}</h1>
        <div className="flex gap-2">
          <Link to={`/events/${ev.id}/edit`} className="btn-outline">Edit</Link>
          <button onClick={()=>{actions.deleteEvent(ev.id);nav("/events")}} className="btn-outline">Delete</button>
        </div>
      </div>

      <p className="opacity-80">{new Date(ev.date).toLocaleString()}</p>
      <p>{ev.description}</p>

      {/* venue info box */}
      {venue && (
        <div className="p-3 rounded-md bg-neutral-50 dark:bg-neutral-900 border">
          <h2 className="font-semibold">Venue</h2>
          <p>{venue.name}</p>
          <p className="opacity-80 text-sm">{venue.address}</p>
        </div>
      )}

      {/* rsvp btn */}
      <div className="pt-3">
        <button
          onClick={handleRSVP}
          className={`btn-outline ${attending?"!bg-green-600 text-white hover:bg-green-700":""}`}
        >
          {attending ? "✓ Reserved (Attending)" : "Reserve Spot"}
        </button>
      </div>

      <p className="text-sm opacity-70">Total Attendees: {ev.attendees.length}</p>
    </motion.section>
  )
}
