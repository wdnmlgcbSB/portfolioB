import Header from './components/Header.jsx';
import ProductCard from './components/ProductCard.jsx';

const PRODUCTS = [
  { id: 1, title: 'Essence Mascara Lash Princess', category: 'beauty', stock: 5, availabilityStatus: 'In Stock' },
  { id: 2, title: 'Eyeshadow Palette with Mirror', category: 'beauty', stock: 34, availabilityStatus: 'In Stock' },
  { id: 3, title: 'Powder Canister', category: 'beauty', stock: 89, availabilityStatus: 'In Stock' },
  { id: 4, title: 'Red Lipstick', category: 'beauty', stock: 91, availabilityStatus: 'In Stock' },
  { id: 5, title: 'Calvin Klein CK One', category: 'fragrances', stock: 29, availabilityStatus: 'Low Stock' },
  { id: 6, title: 'Chanel Coco Noir Eau De', category: 'fragrances', stock: 58, availabilityStatus: 'Low Stock' },
];

function App() {
  return (
    <div className="app">
      <Header title="Product Directory" />
      <main>
        <ProductCard title="CK One" category="fragrances" stock="5" availabilityStatus="Low Stock" />
      </main>
    </div>
  );
}

export default App;
