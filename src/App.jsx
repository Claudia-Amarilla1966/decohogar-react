import Navbar from "./components/Navbar";
import ItemListContainer from "./components/ItemListContainer";
import './App.css';


function App() {
  return (
    <>
      <Navbar />

      <ItemListContainer greeting="Bienvenidos a DecoHogar" />

    <p className="subtitulo-bienvenida">Pequeños detalles, grandes espacios</p>
    </>
  );
}

export default App;