import {createContext, useState, useEffect} from "react";

const { useEffect } = require("react");
const { useState } = require("react");

const [books, setBooks] = useState
setBooks(data);

const books = [
    { id: 0, title: 'The Hobbit', author: 'J.R.R. Tolkien' },
	{ id: 1, title: '1984', author: 'George Orwell' },
	{ id: 2, title: 'Pride and Prejudice', author: 'Jane Austen' },
	{ id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee' },
	{ id: 4, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
	{ id: 5, title: 'Moby Dick', author: 'Herman Melville' },
	{ id: 6, title: 'Jane Eyre', author: 'Charlotte Brontë' },
	{ id: 7, title: 'Brave New World', author: 'Aldous Huxley' },
	{ id: 8, title: 'The Catcher in the Rye', author: 'J.D. Salinger' },
	{ id: 9, title: 'The Lord of the Rings', author: 'J.R.R. Tolkien' },
	{ id: 10, title: 'The Chronicles of Narnia', author: 'C.S. Lewis' },
	{ id: 11, title: 'The Alchemist', author: 'Paulo Coelho' },
	{ id: 12, title: 'Animal Farm', author: 'George Orwell' },
	{ id: 13, title: 'The Odyssey', author: 'Homer' },
];

const getBooks = async () =>{
    useEffect(() =>{
        getBooks();
    },
)
}

export const BookProvider = ({books}) =>{
    const [books, setBooks] = useState([]);

    const createBook = async(books) =>{
        create('http://localhost:3000')
    };
    const updateBook = async(books) =>{
        update('http://localhost:3000')
    }
    const deleteBook = async(books) =>{
        delete('http://localhost:3000')
    }

    return(
        <BookContext.Provider
        value={{
            books,
            createBook,
            updateBook,
            deleteBook
        }}
        >

        </BookContext.Provider>
    );
};
export const BookContext = createContext();
