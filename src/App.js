import Navbar from './components/Navbar';
import './App.css';
import News from './components/Newsk';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

import React, { Component } from 'react'

export default class App extends Component {
  apikey=process.env.REACT_APP_NEWS_API
  render() {
    return (
      <div>
        <Router>
        <Navbar/>
        
        <Routes>
          <Route exact path="/" element={<News key="home" apikey={this.apikey} pageSize={5} country="us" category="general"/>}></Route>
          <Route exact path="/sports" element={<News key="sports" apikey={this.apikey} pageSize={5} country="us" category="sports"/>}/>
          <Route exact path="/business" element={<News key="business" apikey={this.apikey} pageSize={5} country="us" category="business"/>}/>
          <Route exact path="/entertainment" element={<News key="entertainment" apikey={this.apikey} pageSize={5} country="us" category="entertainment"/>}/>
          <Route exact path="/science" element={<News key="science" apikey={this.apikey} pageSize={5} country="us" category="science"/>}/>
          <Route exact path="/technology" element={<News key="technology" apikey={this.apikey} pageSize={5} country="us" category="technology"/>}/>
          <Route exact path="/general" element={<News key="general" apikey={this.apikey} pageSize={5} country="us" category="general"/>}/>
          <Route exact path="/health" element={<News key="health" apikey={this.apikey} pageSize={5} country="us" category="health"/>}/>
        </Routes>
        </Router>
      </div>
    )
  }
}
