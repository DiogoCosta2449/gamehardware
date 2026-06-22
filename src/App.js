import React from 'react';
import './App.css';
import { AppProvider } from './contexts/AppProvider';
import Header from './components/layout/Header';
import MainView from './components/layout/MainView';
import Footer from './components/layout/Footer';

function App() {
  return (
    <AppProvider>
      <div className="App">
        <Header />
        <MainView />
        <Footer />
      </div>
    </AppProvider>
  );
}

export default App;