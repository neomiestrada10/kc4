import AnimalCard from "./components/AnimalCard";

function App() {
  
  // let animalList;

  return (
   <>
    <div className="App">
      
      <p>Welcome to KC4</p>
      <AnimalCard
      title="Toast"
      description="A friendly corgi puppy who loves to follow you."
      imageUrl="https://mymodernmet.com/wp/wp-content/uploads/2020/10/cooper-baby-corgi-dogs-8.jpg"
      />
      <AnimalCard
      title="Teddy"
      description="An energetic rottweiler who loves to play."
      imageUrl="https://d3544la1u8djza.cloudfront.net/APHI/Blog/2024/July-August/Rottweiler-Breed-Guide-Hero.jpg"
      />
      <AnimalCard
      title="Tater Tot"
      description="A lovely yorkie who loves walks."
      imageUrl="https://i.pinimg.com/736x/cd/95/1c/cd951ceb0d17080e25c6bbf8b636dab9.jpg"
      />
      <AnimalCard
      title="Sunnny"
      description="A very happy golden retriever who loves apples."
      imageUrl="https://goldenmeadowsretrievers.com/wp-content/uploads/2023/08/How-To-Tell-If-A-Golden-Retriever-Is-Purebred.webp"
      />
      <AnimalCard
      title="Belly"
      description="A very adorable bulldog who loves to nap."
      imageUrl="https://breed-assets.wisdompanel.com/dog/bulldog-standard/Bulldog3.png"
      />
      


  
      
    </div>
    </>
  )
}

export default App
