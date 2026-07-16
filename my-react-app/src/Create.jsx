import { useState, useContext } from "react";
import {BooksContext} from "./context/Books";

function Create(){
    const {createBook} = useContext(BooksContext);
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    

    createBook({
        title,
        author,
    });

    setTitle("")
    setAuthor("")
};

return (
    <form onSubmit={handleSubmit}>
        <h2>Add Books</h2>

        <input
        type="text"
        placeholder="Book Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        />
        <input
        type="text"
        placeholder="Author"
        value={title}
        onChange={(e) => setAuthor(e.target.value)}
        />

        <button type="submit">Add Book</button>
    </form>
);

export default Create;
