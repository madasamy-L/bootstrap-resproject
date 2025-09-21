import './App.css';
import '../node_modules/bootstrap/dist/css/bootstrap.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.js'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { } from '@fortawesome/free-brands-svg-icons'
import { } from '@fortawesome/free-regular-svg-icons'
import { } from '@fortawesome/free-solid-svg-icons'
import Home from './component/Home.jsx';
import About from './component/About.jsx';
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Service from './component/Service.jsx';
import Portfolio from './component/Portofolio.jsx';
import Team from './component/Team.jsx';
import Blog from './component/Blog.jsx';
import Contact from './component/Contact.jsx';
import Nav from './component/Nav.jsx';
import Footer from './component/Footer.jsx';


function App() {
  
  return (
    <>
      {/* <Home />
      <About />
      <Service />
      <Portfolio />
      <Team />
      <Blog />
      <Contact />
      <Nav />
      <Footer/> */}
      

      <BrowserRouter>
        <Routes>
          <Route path='/' element={[<Nav />, <Home />,<Footer/>]} />
          <Route path='abo' element={[<Nav />, <About />,<Footer/>]} />
          <Route path='/ser' element={[<Nav />, <Service />,<Footer/>]} />
          <Route path='/por' element={[<Nav />, <Portfolio />,<Footer/>]} />
          <Route path='/team' element={[<Nav />, <Team />,<Footer/>]} />
          <Route path='/blog' element={[<Nav />, <Blog />,<Footer/>]} />
          <Route path='/con' element={[<Nav />, <Contact />,<Footer/>]} />
          

        </Routes>
      </BrowserRouter>


    </>
  );
}

export default App;
