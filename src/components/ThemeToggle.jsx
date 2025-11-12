import {useEffect,useState} from "react"

export default function ThemeToggle(){
  // save theme state in localStorage so it keeps after refresh
  const [dark,setDark]=useState(()=>localStorage.getItem("theme")==="dark")

  useEffect(()=>{
    const root=document.documentElement
    // toggle the dark class on the html element
    if(dark){
      root.classList.add("dark")
      localStorage.setItem("theme","dark")
    }else{
      root.classList.remove("dark")
      localStorage.setItem("theme","light")
    }
  },[dark])

  // simple button to flip between dark/light
  return (
    <button
      onClick={()=>setDark(v=>!v)}
      className="px-3 py-2 rounded-md border border-neutral-300 dark:border-neutral-700"
      aria-label="Toggle theme"
      title={dark?"Switch to light mode":"Switch to dark mode"}
    >
      {dark?"Dark":"Light"}
    </button>
  )
}
