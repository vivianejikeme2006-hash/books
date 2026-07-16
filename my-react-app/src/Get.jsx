import { useContext } from "react";
import {BooksContext} from "./context/Books";

function Get(){
    const {books} = useContext(BooksContext);

    return (
        <div>
            <h2>All Books</h2>

            <ul>
                {books.map((book) =>(
                    <li key = {book.id}>
                        {book.title} - {book.author}
                    </li>
                ))}
            </ul>
        </div>
    );

}

export default Get;