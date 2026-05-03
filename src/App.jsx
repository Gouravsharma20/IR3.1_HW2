import 'bootstrap/dist/css/bootstrap.min.css'

import Header from './components/Header'
import Footer from './components/Footer'

function App() {

  return (
    <>
    <Header/>
    <main className="container py-4">
        <h1>Latest Listings</h1>
        <img src='https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' className='rounded mx-auto d-block img-fluid'></img>
        <h3 className='pt-4'><strong>Cozy lift in the City Center</strong></h3>
        <p>Entire Loft - 2 guests 1 bedroom - 1 bed - 1 bath</p>
        <p>Enjoy your stay in this stylist loft apartment located in the heart of the city. Close to restraunts,shops and attractions, it's the perfect base for exploring the city</p>
        <p>$120 per night</p>
        <img src='https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' className='rounded mx-auto d-block img-fluid'></img>
        <h3 className='pt-4'><strong>Beachfront Villa with Stunning Views</strong></h3>
        <p>Entire villa - 6 guests -2 bedrooms -3 beds -2 baths</p>
        <p>Relax and unwind in this beautiful beachfront villa.Wake up to panoramic ocean views, take a dip in the private pool,and enjoy seamless indoore-outdoorliving</p>
        <p>$300 per night</p>
    </main>
    <Footer/>
    </>
    
  )
  }

export default App
