"use client";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
// import DomainSearch from "@/components/DomainSearch";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const params = useSearchParams();
  const success = params.get("success");
  return ( 
     <>
        <Navbar />
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-6 offset-md-3 p-5">
                <div className="card">
                <div className="card-body">
                <h1>Contact Page</h1>
               
        {success && (
          <p className="text-success">
            {decodeURIComponent(params.get("success") || "")}
          </p>
        )}
                  <h5 className="card-title">Get in Touch</h5>
                  <p className="card-text">Have questions? We're here to help!</p>
                
                  <form action="http://localhost:3000/api/products" method="POST">
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label">Name</label>
                      <input type="text" name="name" className="form-control" id="name" placeholder="Enter your name" />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label">Email</label>
                      <input type="email" name="email" className="form-control" id="email" placeholder="Enter your email" />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="message" className="form-label">Message</label>
                      <textarea className="form-control" name="message"  id="message" rows={4} placeholder="Enter your message"></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary">Submit</button>
                  </form> 
              </div>
              </div>
              </div>
          </div>
            </div>
          <Footer />
        </>
  );
}



