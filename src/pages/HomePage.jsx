import {Link} from "react-router-dom"
import {useApp} from "../store/AppStore.jsx"
import EventCard from "../components/EventCard.jsx"
import {motion} from "framer-motion"

export default function HomePage(){
  const {state}=useApp()
  const upcoming=state.events.slice(0,3)

  return (
    //homepage with banner + few featured events
    <motion.section
      className="page-section"
      initial={{opacity:0, y:15}}
      animate={{opacity:1, y:0}}
      exit={{opacity:0, y:-15}}
      transition={{duration:0.3, ease:"easeOut"}}
    >
      {/* Banner Section */}
      <div className="relative overflow-hidden rounded-2xl shadow-md">
        <img
          src="/Design-a-Stage-1024x574.jpeg"
          alt="Events banner"
          className="w-full h-[400px] object-cover brightness-75"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4">
          <h1 className="text-4xl sm:text-5xl font-bold mb-2 drop-shadow-lg">Welcome to Evently</h1>
          <p className="max-w-xl text-neutral-200">
            Discover, create, and attend the best events happening around you.
          </p>
          <Link to="/events" className="mt-6 btn-primary">Browse Events</Link>
        </div>
      </div>

{/*featured list of events*/}
      <div>
        <h2 className="text-2xl font-bold mb-4">Featured Events</h2>
        {upcoming.length>0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {upcoming.map(ev=>(
              <EventCard key={ev.id} event={ev}/>
            ))}
          </ul>
        ) : (
          <p className="opacity-70">No events yet — create your first one!</p>
        )}
      </div>

      <div className="pt-2">
        <Link to="/events" className="btn-outline">View all events →</Link>
      </div>
    </motion.section>
  )
}
