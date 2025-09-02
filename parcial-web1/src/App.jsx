import { useEffect, useState } from 'react'
import './App.css'
import BookCardList from './components/BookCardList'
import AddBookList from './components/AddBookList'
function App() {

  const [search, setSearch] = useState('')
  const [books, setBooks] = useState([])
  const [addBook, setAddBooks] = useState([])





  useEffect(() => {
    console.log(search);

  }, [search, books])

  const handleOnChange = (e) => {
    setSearch(e.target.value)
  }

  const handleOnSubmit = (e) => {
    e.preventDefault();
    fetch(` https://openlibrary.org/search.json?q=${search}&limit=10`)
      .then((res) => res.json()
        .then((datos) => {
          setBooks(datos.docs)
          console.log(datos.docs);

        })
      )

  }
 
  const handleOnClickAdd = (books)=>{
  setAddBooks([...addBook, 
    books 
  ])
  console.log(addBook);
  
  }
  const handleOnClickDelet = () => {
  const filtred =  addBook.filter((book) => book !== book)
  setAddBooks(filtred)
  } 

  return (
    <>
      <form onSubmit={(e) => handleOnSubmit(e)} >
        <input type="text" name='search' placeholder='search' value={search} onChange={handleOnChange} />
        <button type='submit'>Search</button>
      </form>

      <BookCardList books={books} onAddBook={handleOnClickAdd}></BookCardList>

      <section>
        <h1>Added Books</h1>
        <AddBookList books= {addBook} onDeletBook={handleOnClickDelet}></AddBookList>
      </section>
      
    </>


  )
}

export default App
