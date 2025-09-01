import { useEffect } from "react"
export default function Ex1() {
   useEffect(() => {
    console.log('Mounted');
  },[])
  return (
    <div>
      Hello Operator
    </div>
  )
}
