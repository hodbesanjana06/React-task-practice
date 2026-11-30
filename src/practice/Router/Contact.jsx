import { useNavigate } from "react-router-dom";

function Contact(){
    const navigate = useNavigate();

    return(
        <>
            <h3>Contact page !</h3>
            <h4>Successfully complete the admission form !</h4>

            <button onClick={()=> navigate(-1) }>Back</button>
        </>
    )
}
export default Contact;
