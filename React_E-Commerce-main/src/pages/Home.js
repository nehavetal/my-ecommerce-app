import { Navbar, Main, Product, Footer, CommonLine } from "../components/Index";
import Products from '../pages/Products';
function Home() {
  return (
    <>
      <Navbar />
      <Main />
      <CommonLine />
      <Products/>
      <Footer />
    </>
  );
}

export default Home;
