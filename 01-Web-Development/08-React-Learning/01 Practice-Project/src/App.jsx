import { Navbar } from './components/nav.jsx';
import { Card } from './components/card.jsx';
import { useState } from 'react';



function App(props) {
  const [cart, setCart] = useState([]);

  function handleAddCart(product) {
    setCart(prev => [...prev, product]);
  }
  return (
    <>
      <header className='flex justify-between items-center text-sm font-medium text-slate-600 border border-gray-300 px-5 py-3 m-5 rounded-xl'>
        <Navbar />
        <span className='font-bold text-slate-900'>Cart: {cart.length} items</span>
      </header>
      <main className='px-5 space-y-10'>
        <section>
          <h1 className='text-2xl font-bold tracking-tight text-slate-900'>Featured Products</h1>
          <p className='text-sm font-normal text-slate-500'>Showing {props.products.length} items</p>
        </section>
        <section className='flex flex-wrap justify-center gap-6 mb-10'>
          {props.products.map(n => (
            <Card
              key={n.id}
              id={n.id}
              name={n.name}
              price={n.price}
              image={n.image}
              inStock={n.inStock}
              discount={n.discount}
              onAddToCart={() => handleAddCart(n)}
            />
          ))}
        </section>
      </main>
    </>
  )
}

export { App }