import { useState } from "react";

function Feedback(){
    const [name , setName] = useState("")
    const [email, setEmail] = useState("")
    const [msg , setMsg] = useState("")


    function handleForm(e){
        e.preventDefault();

    }
    return(
        <>
            <div className="feedback">
                <h3>Feedback Page !</h3>
            <form onSubmit={handleForm}>
                <label>Name </label> <br />
                <input type="text" value={name} onChange={(e)=> setName(e.target.value)} placeholder="Full Name..."/> <br /> <br />

                <label>Email </label> <br />
                <input type="email" value={email} onChange={(e)=> setEmail(e.target.value)} placeholder="abc@gmail.com" /> <br /> <br />

                <label>Message </label> <br />
                <textarea value={msg} onChange={(e)=> setMsg(e.target.value)} placeholder="Enter your feedback here....."></textarea> <br /> <br />

                <button type="submit">Submit</button>


            </form>

            </div>
        </>
    )
}
export default Feedback;
