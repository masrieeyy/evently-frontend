import {Link} from "react-router-dom"

export default function EventCard({event}){
  // small card showing event img/title/date+desc
  return (
    <li className="group relative border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden bg-white/70 dark:bg-neutral-900/70 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
      {/* only render img if it exists */}
      {event.image && (
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-44 object-cover rounded-t-xl group-hover:brightness-95 transition"
        />
      )}
      <div className="p-4 space-y-2">
        {/*link to single event details page */}
        <Link 
          to={`/events/${event.id}`} 
          className="block text-lg font-semibold tracking-tight text-neutral-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition"
        >
          {event.title}
        </Link>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          {new Date(event.date).toLocaleString()}
        </p>
        <p className="text-sm text-neutral-700/90 dark:text-neutral-300/90 line-clamp-2">
          {event.description}
        </p>
      </div>
      {/* lil gradient bar at bottom, just for style*/}
      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-indigo-400 via-sky-400 to-pink-400 opacity-0 group-hover:opacity-100 transition"></div>
    </li>
  )
}
