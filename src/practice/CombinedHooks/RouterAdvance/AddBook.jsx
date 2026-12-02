import { useState } from "react";

function AddBook(){

    
    const [title , setTitle] = useState("")
    const [author , setAuthor] = useState("")
    const [genre , setGenre] = useState("")
    const [description , setDescription] = useState("")
    const [totalPages , setTotalPages] = useState("")
    const [readStatus , setStatus] = useState("")

    const [error , setError] = useState({});


    function handleSubmit(e){
        e.preventDefault();

        const newError = {};

        if(!title.trim()){
            newError.title = "Title is Required"
        }
        if(!author.trim()){
            newError.author = "author is required"
        }
        if(genre.length === 0){
            newError.genre = "Select at least one genre"
        }
        if(!description.trim()){
            newError.description= "Description in required"
        }
        if(totalPages.length <= 0){
            newError.totalPages = "Must be greter than zero"
        }

        setError(newError)

        if(Object.keys(newError).length === 0){
            alert("Done!")
        }

    }
    function reset(){
        setTitle("")
        setAuthor("")
        setGenre("")
        setDescription("")
        setTotalPages("")
        setStatus("")
    }
    return(
        <>
            <div className="add-book">
                <h3>Add a New Book 📖</h3>
                <p>Add your favourite books to your personal reading library.</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-section">
                        <h4>Book Information</h4>

                        <label>Book Title</label> <br />
                        <input type="text" value={title} onChange={(e)=> setTitle(e.target.value)} placeholder="Enter book title" /> <br /> <br />
                        {error.title && <p style={{color : "red"}}>{error.title}</p>}

                        <label>Author Name</label> <br />
                        <input type="text" value={author} onChange={(e)=> setAuthor(e.target.value)} placeholder="Enter author name"/> <br />  <br />
                        {error.author && <p style={{color : "red"}}>{error.author}</p>}


                        <label>Genre</label> <br />
                        <select value={genre} onChange={(e)=> setGenre(e.target.value)}>
                            <option value="select genre">Select Genre</option>
                            <option value="Fiction">Fiction</option>
                            <option value="Self-help">Self-help</option>
                            <option value="Finance">Finance</option>
                            <option value="Productivity">Productivity</option>
                            <option value="Technology">Technology</option>
                            <option value="Biography">Biography</option>
                        </select> 
                        {error.genre && <p style={{color : "red"}}>{error.genre}</p>}

                        
                        <br /><br />

                        <label>Description</label> <br />
                        <textarea value={description} onChange={(e)=> setDescription(e.target.value)} placeholder="Write a short description..."></textarea> <br /> <br />
                        {error.description && <p style={{color : "red"}}>{error.description}</p>}


                        <label>Total Pages</label> <br />
                        <input type="number" value={totalPages} onChange={(e)=> setTotalPages(e.target.value)} placeholder="Enter total pages"/> <br /> <br />
                        {error.totalPages && <p style={{color : "red"}}>{error.totalPages}</p>}



                        <h4>Reading Information</h4>
                        <label>Reading Status</label> <br />
                        <select value={readStatus} onChange={(e)=> setStatus(e.target.value)}>
                            <option value="Want to Read">Want to Read</option>
                            <option value="Currently Reading">Currently Reading</option>
                            <option value="Completed">Completed</option>
                        </select> <br /><br />



                        <label >♡ Add to Favourites</label>  <br /> <br />


                        <button type="submit">Add Book</button>
                        <button type="button" onClick={reset}>Reset Form</button>




                    </div>
                </form>
            </div>
        
        </>
    )
}
export default AddBook;
