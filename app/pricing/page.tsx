import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
 
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";


async function getProducts() {
  const res = await fetch("http://localhost:3000/api/products");
  return res.json();
}


export default async function PricingPage() {
  const products = await getProducts();
  console.log(products);
  return (
     
  <>
    <Navbar />  
        <h1>Pricing Plans</h1>
        <p>Choose the best plan for your needs</p>
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Name</th>
              <th>Mobile</th>
              <th>Email</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
             {products.map((p: any) => (
          <tr>
              <td><h3>{p.c_name}</h3></td>
              <td><p>₹{p.c_mobile}</p></td>
              <td><p>₹{p.c_email}</p></td>
              <td><p>₹{p.c_address}</p></td>
          </tr>
               ))}
            </tbody>
        </table>
       
   
    <Footer />
</>


  );
}