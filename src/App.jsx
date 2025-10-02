import { BrowserRouter } from "react-router";
import Header from "./components/Header";
import Banner from "./components/Banner";
import Product from "./components/Product";
import { ProductProvider } from "./context/ProductContext";

function App(){
  return (
    <>
      <BrowserRouter>
       <ProductProvider>
           <Header/>
        <section>
          <Banner/>
          <Product/>
        </section>
       </ProductProvider>
      </BrowserRouter>
    </>
  );
}
export default App;