import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Gem, Heart, Gift } from 'lucide-react';
import './about.css';

export default function About(){
 return <main className="about-page">
  <div className="about-topline"><span className="about-mark">K&K</span><span>THE ART OF EVERYDAY ADORNMENT</span><span>EST. 2024 · INDIA</span></div>
  <section className="about-editorial">
   <div className="about-copy"><div className="about-kicker"><Sparkles size={15}/> A NOTE FROM OUR HOUSE</div><h1>Jewellery should<br/>feel like <i>you.</i></h1>
    <p>We believe the pieces you reach for every day can still feel extraordinary. Karat & Kin brings together thoughtful design, warm materials, and the small details that make a piece your own.</p>
    <p>From a delicate chain worn close to the heart to a keepsake chosen for someone you love, our collection is made for real moments and lasting memories.</p>
    <p>We choose each design with care, celebrate personal style, and believe luxury is best when it feels welcoming, considered, and enduring.</p>
    <Link className="about-cta" to="/collections">Explore our collection <ArrowRight size={16}/></Link>
   </div>
   <div className="about-art"><figure className="about-photo about-photo-one"><img src="https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=850&q=85" alt="Gold earrings in warm light"/><figcaption>Made to make a moment.</figcaption></figure><figure className="about-photo about-photo-two"><img src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=85" alt="A fine jewellery ring"/></figure><span className="about-seal">MADE TO<br/>BE KEPT</span></div>
  </section>
  <section className="about-values"><div className="about-value"><Gem/><h2>Thoughtful quality</h2><p>Materials and finishes chosen to be loved for a long time.</p></div><div className="about-value"><Sparkles/><h2>Personal design</h2><p>Quietly distinctive pieces for your own way of dressing.</p></div><div className="about-value"><Gift/><h2>Ready to gift</h2><p>Every order arrives wrapped with care and a little ceremony.</p></div><div className="about-value"><Heart/><h2>Here for you</h2><p>Personal service from first look to keepsake care.</p></div></section>
  <section className="about-last"><span>OUR PROMISE</span><p>A little more meaning in the pieces you wear.</p></section>
 </main>
}
