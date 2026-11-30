import { useNavigate, useParams } from "react-router-dom";
import students from "./studentsData";

function StudentDetails(){
    const {id} = useParams();
    const student = students.find((s)=> s.id === Number(id))
    const navigate = useNavigate()

    return(
        <>
            <div className="studentsCard">
                <h1>Name : {student.name}</h1>
                <h3>
                    ID : {student.id} <br />
                    Department : {student.dept}

                </h3>
                <button onClick={()=> navigate(-1)}>back</button>
            </div>
        </>
    )
}
export default StudentDetails;
