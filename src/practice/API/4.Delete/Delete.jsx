import { useState } from "react";

function Delete(){
    
    const [students, setStudents] = useState([
        { id: 1, name: "Amit" },
        { id: 2, name: "Priya" },
        { id: 3, name: "Rahul" }
    ])

    function handleDelete(id){
        fetch( `https://jsonplaceholder.typicode.com/users/${id}`,{
            method :"DELETE"
        })
        .then(res =>{
            if(res.ok){
                setStudents(students.filter(s => s.id !== id))
            }
        })
        .catch(error => console.log(error))
    
    }
    return(
        <>
            <h3>Delete Method</h3>

            {
                students.map(s=>(
                    <div key={s.id}>
                        {s.name}
                        <button onClick={()=> handleDelete(s.id)}>Delete</button>
                    </div>
                ))
            }
        </>
    )
}
export default Delete;
