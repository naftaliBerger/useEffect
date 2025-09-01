import {useState,useEffect} from 'react'

export default function Ex3() {
    const [tada,setData] = useState([]);
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/todos/8')
        .then(res =>res.json())
        .then(json => setData([json]))
    },[])
  return (
    <div>
        {tada.map((item) =>(
            <div>{item.title}</div>
        ))}
    </div>
  )
}
