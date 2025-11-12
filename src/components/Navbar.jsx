// src/components/Navbar.jsx
import {NavLink, Link} from "react-router-dom"
import {useApp} from "../store/AppStore.jsx"

//helper func for active/inactive link styles
function linkClasses(isActive){
  return `
    group relative px-3 py-2 pb-3 text-sm font-medium rounded-md transition
    ${isActive
      ? "text-neutral-900 dark:text-white bg-neutral-200/70 dark:bg-neutral-800/70 after:scale-x-100 after:opacity-100"
      : "text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100/70 dark:hover:bg-neutral-800/40 after:opacity-0"}
    after:content-[''] after:absolute after:left-3 after:right-3 after:bottom-0 after:h-[2px]
    after:bg-neutral-900 dark:after:bg-neutral-100 after:rounded-full after:transition after:duration-300 after:scale-x-0
    group-hover:after:scale-x-100
  `
}

export default function Navbar(){
  const {state,actions}=useApp()
  const me=state.session.userId
  const user=state.users.find(u=>u.id===me)

  // basic navbar with logo + links + login/logout
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/70 bg-white/70 dark:bg-black/50 backdrop-blur-md">
      <nav className="mx-auto max-w-6xl px-4 h-14 grid grid-cols-3 items-center">
        <Link to="/" className="justify-self-start text-lg font-semibold tracking-tight text-neutral-900 dark:text-white hover:opacity-80 transition">
          Evently
        </Link>

        {/* center section, only shows extra links if logged in */}
        <div className="justify-self-center hidden sm:flex items-center gap-1 whitespace-nowrap">
          <NavLink to="/events" end className={({isActive})=>linkClasses(isActive)}>Events</NavLink>
          {user && (
            <>
              <NavLink to="/contact" className={({isActive})=>linkClasses(isActive)}>Contact</NavLink>

              <NavLink to="/me/attending" className={({isActive})=>linkClasses(isActive)}>My Attending</NavLink>
              <NavLink to="/me" end className={({isActive})=>linkClasses(isActive)}>Profile</NavLink>
            </>
          )}
        </div>

        {/* right section for auth actions */}
        <div className="justify-self-end flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden sm:inline text-sm text-neutral-600 dark:text-neutral-300">
                Hi, {user.name.split(" ")[0]}
              </span>
              {/* logout btn */}
              <button
                onClick={actions.logout}
                className="border border-neutral-300 dark:border-neutral-700 rounded-md px-3 py-1.5 text-sm hover:bg-neutral-100 dark:hover:bg-neutral-900 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({isActive})=>linkClasses(isActive)}>Login</NavLink>
              <NavLink to="/register" className={({isActive})=>linkClasses(isActive)}>Register</NavLink>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
