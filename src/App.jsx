import './App.css'
import Gdrive from './components/GDrive_Upload/Gdrive'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import GdriveManger from './components/GDrive_Upload/GdriveManger';
import Navigation from './components/Navigation';

function App() {

  return (
    <>
      <BrowserRouter>
      <Navigation/>
        <Routes>
          <Route path='/' element={<>HOme page</>}/>
          <Route path='/upload' element={<Gdrive/>}/>
          <Route path='/docx-manager' element={<GdriveManger/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
