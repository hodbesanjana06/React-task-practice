import { useState } from "react";

function Home(){
    const [count ,setCount] = useState(0)

    return(
        <>
            <div className="home">
                <h2>Home Page !</h2>

            <h3>Counter</h3>
            
            <h4>{count}</h4>

            <button onClick={()=> setCount(count + 1)}>Increase</button>
            <button onClick={()=> setCount(count - 1)}>Decrease</button>
            <button onClick={()=> setCount(0)}>Reset</button>

            </div>
        </>
    )
}
export default Home;
