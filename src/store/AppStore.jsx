import {createContext,useContext,useEffect,useReducer,useMemo} from "react"
import localData from "../../db.json";

// smart API base
const API =
  window.location.hostname === "localhost"
    ? "http://localhost:3001"
    : "/api";

const initialState={
  events:[],
  venues:[],
  users:[],
  session:{userId:1},
  loading:true
}

// main reducer for all actions
function reducer(state,action){
  switch(action.type){
    case "LOAD_DATA":
      return {...state,...action.payload,loading:false}
    case "ADD_EVENT":
      return {...state,events:[...state.events,action.payload]}
    case "UPDATE_EVENT":
      return {...state,events:state.events.map(e=>String(e.id)===String(action.payload.id)?action.payload:e)}
    case "DELETE_EVENT":
      return {...state,events:state.events.filter(e=>String(e.id)!==String(action.id))}
    case "RSVP_TOGGLE":{
      const {eventId,userId}=action
      return {
        ...state,
        events:state.events.map(e=>{
          if(String(e.id)!==String(eventId))return e
          const has=e.attendees.includes(userId)
          return {...e,attendees:has?e.attendees.filter(i=>i!==userId):[...e.attendees,userId]}
        })
      }
    }
    case "LOGIN":
      return {...state,session:{userId:action.userId}}
    case "LOGOUT":
      return {...state,session:{userId:null}}
    case "REGISTER":
      return {...state,users:[...state.users,action.payload],session:{userId:action.payload.id}}
    default:
      return state
  }
}

const C=createContext(null)

export function AppStoreProvider({children}){
  const [state,dispatch]=useReducer(reducer,initialState)

  useEffect(()=>{
    async function loadAll(){
      try{
        // try fetching from API
        const [events,venues,users]=await Promise.all([
          fetch(`${API}/events`).then(r=>r.json()),
          fetch(`${API}/venues`).then(r=>r.json()),
          fetch(`${API}/users`).then(r=>r.json())
        ])
        dispatch({type:"LOAD_DATA",payload:{events,venues,users}})
      }catch(err){
        console.warn("API failed, using local db.json data instead.")
        // fallback to local JSON file if API not reachable
        const {events,venues,users}=localData
        dispatch({type:"LOAD_DATA",payload:{events,venues,users}})
      }
    }
    loadAll()
  },[])

  const actions=useMemo(()=>({

    addEvent:async(ev)=>{
      try{
        const res=await fetch(`${API}/events`,{
          method:"POST",
          headers:{"Content-Type":"application/json"},
          body:JSON.stringify({...ev,attendees:[]})
        })
        const data=await res.json()
        dispatch({type:"ADD_EVENT",payload:data})
      }catch{
        const temp={id:Date.now().toString(),...ev,attendees:[]}
        dispatch({type:"ADD_EVENT",payload:temp})
      }
    },

    updateEvent:async(ev)=>{
      try{
        const res=await fetch(`${API}/events/${ev.id}`,{
          method:"PUT",
          headers:{"Content-Type":"application/json"},
          body:JSON.stringify(ev)
        })
        const data=await res.json()
        dispatch({type:"UPDATE_EVENT",payload:data})
      }catch{
        dispatch({type:"UPDATE_EVENT",payload:ev})
      }
    },

    deleteEvent:async(id)=>{
      try{
        await fetch(`${API}/events/${id}`,{method:"DELETE"})
      }catch{}
      dispatch({type:"DELETE_EVENT",id})
    },

    rsvpToggle:async(eventId,userId)=>{
      const ev=state.events.find(e=>String(e.id)===String(eventId))
      if(!ev)return
      const attendees=ev.attendees.includes(userId)
        ? ev.attendees.filter(i=>i!==userId)
        : [...ev.attendees,userId]
      const updated={...ev,attendees}
      try{
        await fetch(`${API}/events/${eventId}`,{
          method:"PATCH",
          headers:{"Content-Type":"application/json"},
          body:JSON.stringify({attendees})
        })
      }catch{}
      dispatch({type:"UPDATE_EVENT",payload:updated})
    },

    login:async(email,password)=>{
      try{
        const res=await fetch(`${API}/users?email=${email}`)
        const data=await res.json()
        const user=data[0]
        if(user && user.password===password){
          dispatch({type:"LOGIN",userId:user.id})
          return true
        }
      }catch{
        const user=localData.users.find(u=>u.email===email && u.password===password)
        if(user){dispatch({type:"LOGIN",userId:user.id});return true}
      }
      return false
    },

    logout:()=>dispatch({type:"LOGOUT"}),

    register:async(u)=>{
      try{
        const res=await fetch(`${API}/users`,{
          method:"POST",
          headers:{"Content-Type":"application/json"},
          body:JSON.stringify(u)
        })
        const data=await res.json()
        dispatch({type:"REGISTER",payload:data})
      }catch{
        const temp={id:Date.now().toString(),...u}
        dispatch({type:"REGISTER",payload:temp})
      }
    }

  }),[state.events,state.users])

  if(state.loading)
    return <p className="text-center mt-10 opacity-70">Loading data...</p>

  return <C.Provider value={{state,actions}}>{children}</C.Provider>
}

export const useApp=()=>useContext(C)
