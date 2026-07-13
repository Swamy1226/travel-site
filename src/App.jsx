import  Navbar  from './components/Navbar.jsx'
import Hero from './components/Hero.jsx';
import Footer from './components/Footer.jsx';
import ShowPlaces from './components/PlaceList.jsx';

function App() {
  const places = [
    {placeId:1,placeName:"vanjangi",state:"AndhraPradesh",visitedYear:2022},
    {placeId:2,placeName:"charminar",state:"Telangana",visitedYear:2024},
    {placeId:3,placeName:"puri",state:"odisha",visitedYear:2023},
    {placeId:4,placeName:"shiridi",state:"maharastra",visitedYear:2026},
    {placeId:5,placeName:"vizag",state:"andhra",visitedYear:2026},
  ]
  return (
    <>
   
    <Navbar/>
    <Hero/>     
    <ShowPlaces places={places}/>
    <h1>This is Sri manikanta Bonagiri </h1>
    <h2>Welcome to my page lets get explore with me the places i visited will blow your mind enjoy this small tour of places in south india</h2>
    <h3>And my favourite place is vanjangi a mountain peak point</h3>
    <Footer/>
    </>
  );
}
export default App;
