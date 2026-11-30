import { useState } from "react";
import { useNavigate } from "react-router-dom";

function About_Addmission(){
    function handleForm(e){
        e.preventDefault();

        alert("DONE ! ")
        console.log(name , email , course);
        
    }

    const [name , setName] = useState("");
    const [email , setEmail] = useState("")
    const [course, setCourse] = useState("")

    const navigate = useNavigate();


    return(
        <>
            <h3> About Page !</h3>
            <h4>Addmission Process Start from now !</h4>

            <form onSubmit={handleForm}>
                <label>Name : </label> <br />
                <input type="text" value={name} onChange={(e)=> setName(e.target.value)} placeholder="Enter your name..."/> <br /><br />

                <label>Email : </label> <br />
                <input type="email" value={email} onChange={(e)=> setEmail(e.target.value)} placeholder="abc@gmail.com"/> <br /><br />

                <label>Course: </label> <br />
                <select value={course} onChange={(e)=> setCourse(e.target.value)}>
                    <option value="Select Course">Select Course</option>
                    <option value="Frontend Development">Frontend Development</option>
                    <option value="Backend Development">Backend Development</option>
                    <option value="FullStack Development">FullStack Development</option>
                </select> <br /> <br />

                <button type="submit" onClick={()=> navigate('/contact')}>Submit</button>

            </form>
        </>
    )
}
export default About_Addmission;
