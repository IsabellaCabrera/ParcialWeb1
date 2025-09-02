import BookCard from "./BookCard";


const AddBookList = ({ books,onDeletBook }) => {

    return (
        <>

            {books.map((book) =>
                <BookCard book={book} key={book.key} onDeletBook ={onDeletBook} />)}
        </>
    )
}

export default AddBookList