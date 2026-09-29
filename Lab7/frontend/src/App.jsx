const b1 = {
  picUrl : "https://m.media-amazon.com/images/I/61ledg2cLaL._AC_UY436_FMwebp_QL65_.jpg",
  bname : "Mern stack development",
  price: 1499,
  quantity: 10,
  rating: 5.0,
}


function Book() {
  return (
    <div>
      <img src="https://m.media-amazon.com/images/I/61ledg2cLaL._AC_UY436_FMwebp_QL65_.jpg" alt="Design Pattern React JS" 
      />
      <h1>Lets Us React</h1>
      <h2>Price: 765.00</h2>
      <h3>Quantity: 5</h3>
      <h4>Rating: 4</h4>
    </div>
  );
}

export default function App(){
  return (
    <>
      <Book />
      <h1>Hello React</h1>
      <Book />
      <Book />
      <Book />
    </>
  );
}