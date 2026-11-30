import { useNavigate } from "react-router-dom";
import students from "./studentsData";

function StudentList(){
    const navigate = useNavigate();

    return(
        <>
        <center><h3>All Students</h3></center>
        {
            students.map((s)=>(
                <div key={s.id}>
                    <h3>Name : {s.name}</h3>
                    <button onClick={()=> navigate(`/students/${s.id}`)}>View Detail</button>
                </div>
            ))
        }
        </>
    )
}
export default StudentList;
