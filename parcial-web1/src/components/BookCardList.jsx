import BookCard from "./BookCard";


const BookCardList = ({ books,onAddBook }) => {

    return (
        <>

            {books.map((book) =>
                <BookCard book={book} key={book.key} onAddBook={onAddBook}  />)}
        </>
    )
}

export default BookCardList

