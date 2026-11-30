import { BrowserRouter } from 'react-router-dom'
import AppRouter from './router/AppRouter'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import './styles/variables.css'
import './styles/layout.css'
import './styles/components.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <AppRouter />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
