import AnimalCard from "./components/AnimalCard";

function App() {
  
  // let animalList;

  return (
   <>
    <div className="App">
      
      <p>Welcome to KC4</p>
      <AnimalCard
      title ="Toast"
      description="A friendly corgi puppy who loves to follow you"
      imageUrl="https://mymodernmet.com/wp/wp-content/uploads/2020/10/cooper-baby-corgi-dogs-8.jpg"
      />
  
      
    </div>
    </>
  )
}

export default App
