import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Footer from './components/Footer';
import Home from './pages/Home';



function App() {
  return (
    <div>
      <Home/>
    </div>
    // <Router>
    //   <div className="flex flex-col min-h-screen">
    //     <Route> <Home/>
    //     </Route>
       
    //     {/* <main className="flex-grow"/>
    //       <Routes>
    //         <Route path="/" element={<Home />} /> 
    //     <Footer />
    //       </Routes> */}
    //   </div>
    // </Router>
  );
}

export default App;