import { useRef } from 'react';
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const titleRef = useRef(null);
  const genreRef = useRef(null);
  
  function handleButton() {
    const title = titleRef.current.value;
    const genre = genreRef.current.value;

    console.log(`tytul: ${title}; rodzaj: ${genre}`);
  }

  return (
    <div className='continer'>
      <form>
        <div className="mb-3">
          <label htmlFor="inputTitle" className="form-label">Tytuł filmu</label>
          <input ref={titleRef} type="text" className="form-control" id="inputTitle" />
        </div>
        <div className="mb-3">
          <label htmlFor="inputGenre" className="form-label">Rodzaj</label>
          <select ref={genreRef} className='form-select' id='inputGenre'>
            <option> </option>
            <option value={1}>Komedia</option>
            <option value={2}>Obyczajowy</option>
            <option value={3}>Sensacyjny</option>
            <option value={4}>Horror</option>
          </select>
        </div>
        <button type="button" className="btn btn-primary" onClick={handleButton}>Dodaj</button>
      </form>
    </div>
  )
}

export default App
