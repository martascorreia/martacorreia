import React from 'react';
import "../../index.css"
import "./Home.css"
import Header from "../Header/Header"
import Footer from "../Footer/Footer"
import Main from "../Main/Main"

function Home() {
    return (
    <div className="Home" id="home">
      <button className="skip-link" type="button" onClick={() => document.getElementById('main')?.focus()}>
        Skip to content
      </button>
      <Header/>
      <Main/>
      <Footer/>
    </div>
  );
}
export default Home;