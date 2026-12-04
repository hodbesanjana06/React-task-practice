import { useEffect, useState } from "react";
        
function Post(){
    const [post , setPost] = useState([]);
    const [error ,setError] = useState("");


    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then(res => res.json())
        .then(data => setPost(data))
        .catch(()=> setError("Check the internet connection..."))
    }, [])


    return(
        <>
            <h3>API Example</h3>
            <h4>Task: Display a list of posts</h4>
            <h3>ToTal Blogs {post.length}</h3>
            <hr />
            {
                error && <p>{error}</p>
            }

            {
                post.slice(0, 5).map((i)=>(
                    <div key={i.id}>
                        <h3> {i.title} </h3>
                        <p> {i.body} </p> <hr />
                    </div>
                ))
            }
            
        </>
    )
}


export default Post;