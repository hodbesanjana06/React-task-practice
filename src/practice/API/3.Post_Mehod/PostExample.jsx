import { useState } from "react";

function PostExample(){
    const [name , setName] = useState("")
    const [email , setEmail] = useState("")
    const [course , setCourse] = useState("")

    function handleSubmit(e){
        e.preventDefault();

        const newStudent = {
            title : name,
            body : email , 
            course : course,
            userId : 1
        }

        fetch("https://jsonplaceholder.typicode.com/posts" , {
            method : "POST" , 
            headers : {
                "content-Type" : "application/json"
            },
            body : JSON.stringify(newStudent)
        })
        .then(
            res => {
                if(!res.ok){
                    throw new Error("Failed to store data")
                }
                return res.json();
            })
        .then(data =>{
            console.log("Student add : ", data);
            alert("STudent Add sucessfully....")

            setName("")
            setEmail("")
            setCourse("")
        })
        .catch(error => {
            console.log(error);
            alert("Something is wrong")
        })

    }
    return(
        <>
            <h3>POST METHOD</h3>
            <h4>Student registration</h4>
            <hr />

            <form onSubmit={handleSubmit}>
                <label><h4>Student Name</h4></label> 
                <input type="text" value={name} onChange={(e)=> setName(e.target.value)} placeholder="Enter student name"/> <br />

                <label><h4>Email</h4></label> 
                <input type="email" value={email} onChange={(e)=> setEmail(e.target.value)} placeholder="Enter email"/> <br />

                <label><h4>Course</h4></label> 
                <select value={course} onChange={(e)=> setCourse(e.target.value)}>
                    <option value="">Select course</option>
                    <option value="Frontend development">Frontend development</option>
                    <option value="backend development">backend development</option>
                    <option value="fullstack development">fullstack development</option>
                </select> <br /> <br />

                <button type="submit">Register Student</button>


            </form>
        </>
    )
}
export default PostExample;
