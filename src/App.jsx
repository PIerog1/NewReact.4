import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ArticleCard from './Components/ArticleCard'
import Header from './Components/Header'
import ProductGrid from './Components/ProductGrid'
import Footer from './Components/Footer'
function App() {
  

  return (
    <>
    <h1>4.3</h1>
     <ArticleCard />
     <ArticleCard />
     <ArticleCard />
     <h1>4.4</h1>
     <Header />
     <ProductGrid />
     <Footer />
    </>
  )
}

export default App
