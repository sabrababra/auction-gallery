
import './App.css'
import Auctions from './Components/Sections/Auctions/Auctions'
import Banner from './Components/Sections/Banner/Banner'
import Favourite from './Components/Sections/Favourite/Favourite'
import Footer from './Components/Shared/Footer/Footer'
import Header from './Components/Shared/Header/Header'

function App() {


  return (
    <div className='sora-font bg-[#EBF0F5]'>
      <Header />
      <Banner />
      <Auctions />

      <Footer />
    </div>
  )
}

export default App
