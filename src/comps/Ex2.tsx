import { useEffect, useState } from "react";

export default function Ex2() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Counter:", count);
  }, [count]);

  return (
    <div>
      <p>Counter: {count}</p>
      <button onClick={() => setCount(count + 1)}>Click my</button>
    </div>
  );
}
