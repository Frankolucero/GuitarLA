import Header from "./components/Header"
import Guitar from "./components/Guitar"
import { useCart } from "./hooks/useCart.js"
function App() {

  const { data,cart,addToCart, removeToCart, increaseQuantity, decreaseQuantity, clearCart, isEmpty, cartTotal} = useCart()

    
   

  return (
    <>
    
    <Header 
      
      cart={cart}
      removeToCart ={removeToCart}
      increaseQuantity = {increaseQuantity}
      decreaseQuantity = {decreaseQuantity}
      clearCart = {clearCart}
      isEmpty = {isEmpty}
      cartTotal = {cartTotal}
    />
    

    <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
            {data.map((guitar) => {
              return (
                <Guitar 
                  key={guitar.id}
                  guitar={guitar}
                  cart = {cart}
                  addToCart={addToCart}
                />
              )
            })}
            
            
            
        </div>
    </main>

    </>
  )
}

export default App
