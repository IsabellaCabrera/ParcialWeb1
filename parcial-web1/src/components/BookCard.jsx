const BookCard = ({book,onAddBook,onDeletBook,addBook}) => {

    return (
    <>
     <article>
          <h1>{book.title}</h1>
          <p> Author Name: {book.author_name}</p>
          <p> Year of publish: {book.first_publish_year}</p>
          {
            onAddBook && <button onClick={()=> onAddBook(book)}>add</button>
          } {
            onDeletBook && <button onClick={()=> onDeletBook(addBook)}>Delet</button>
          }
    
       


        </article>
    </>
    )
}

export default BookCard;