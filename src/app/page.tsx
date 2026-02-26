"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="mediumSmall"
      sizing="medium"
      background="noise"
      cardStyle="gradient-bordered"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered 
          navItems={[{name: 'Hero', id: 'hero-section'}, {name: 'About', id: 'about-section'}, {name: 'Feature', id: 'features-section'}, {name: 'Product', id: 'products-section'}, {name: 'Testimonial', id: 'testimonials-section'}, {name: 'Contact', id: 'contact-section'}]}
          button={{text: 'Order Now', href: '#products-section'}}
          brandName="WarmCrust Bakery"
        />
      </div>
      <div id="hero-section" data-section="hero-section">
        <HeroBillboard 
          title="Fresh Baked Goods Delivered to Your Doorstep"
          description="Experience the warmth of our artisanal breads, decadent pastries, and traditional recipes made with locally-sourced ingredients. Every bite tells a story of passion and craftsmanship."
          background={{ variant: 'radial-gradient' }}
          tag="Locally Sourced Ingredients"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[{text: 'View Our Menu', href: '#products-section'}, {text: 'Visit Us Today', href: '#contact-section'}]}
          buttonAnimation="slide-up"
          avatars={[{src: 'http://img.b2bpic.net/free-photo/portrait-smiling-male-baker-preparing-bread-bakery_23-2147888425.jpg', alt: 'Happy customer enjoying fresh croissants'}, {src: 'http://img.b2bpic.net/free-photo/bakery-atmospheric-photo_1321-4640.jpg', alt: 'Baker preparing artisanal sourdough'}]}
          avatarText="Join over 500+ satisfied customers"
          imageSrc="http://img.b2bpic.net/free-photo/bread-table_171337-16139.jpg"
          imageAlt="Freshly baked bread and pastries arranged on a rustic wooden table"
          mediaAnimation="slide-up"
          marqueeItems={[{type: 'text', text: 'Artisanal Bread'}, {type: 'text', text: 'Fresh Pastries'}, {type: 'text', text: 'Traditional Recipes'}]}
          showMarqueeCard={true}
          ariaLabel="Hero section showcasing fresh baked goods"
        />
      </div>
      <div id="about-section" data-section="about-section">
        <TextAbout 
          tag="Our Story"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          title="Crafted with Love, Baked with Care"
          buttons={[{text: 'Explore Our Products', href: '#products-section', props: {variant: 'primary'}}, {text: 'Visit Our Bakery', href: '#contact-section', props: {variant: 'secondary'}}]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>
      <div id="features-section" data-section="features-section">
        <FeatureCardEight 
          title="Our Traditional Baking Process"
          description="Each loaf and pastry is crafted with care using time-honored techniques passed down through generations, ensuring every bite delivers the warmth and comfort your family deserves."
          textboxLayout="split-description"
          useInvertedBackground={false}
          features={[
            {id: 1, title: 'Artisanal Ingredients', description: 'We source only the finest organic flours, natural yeasts, and locally-grown produce to create our signature flavors.', imageSrc: 'http://img.b2bpic.net/free-photo/top-view-bread-bun-grains_23-2147761371.jpg', imageAlt: 'Fresh organic ingredients used in baking'},
            {id: 2, title: 'Slow-Rising Dough', description: 'Our doughs are allowed to rise naturally over 24 hours, developing deep, complex flavors and a perfect texture.', imageSrc: 'http://img.b2bpic.net/free-photo/baker-forming-dough-sphere-wooden-board_74855-5658.jpg', imageAlt: 'Dough rising in a rustic bowl'},
            {id: 3, title: 'Community Connection', description: 'We bake fresh daily for local families, supporting neighborhood businesses and building lasting relationships.', imageSrc: 'http://img.b2bpic.net/free-photo/help-yourself_1098-16047.jpg', imageAlt: 'Bakery team serving customers in a cozy setting'}
          ]}
          buttons={[{text: 'Explore Our Products', href: '#products-section'}]}
        />
      </div>
      <div id="products-section" data-section="products-section">
        <ProductCardOne 
          title="Our Freshly Baked Selection"
          description="Discover our handcrafted pastries, artisanal breads, and sweet treats made with locally sourced ingredients and traditional baking techniques."
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          products={[
            {id: 'croissant', name: 'Butter Croissant', price: '$3.50', imageSrc: 'http://img.b2bpic.net/free-photo/homemade-sweet-pastry-green-plate_114579-72101.jpg', imageAlt: 'Golden butter croissant with flaky layers'},
            {id: 'sourdough', name: 'Sourdough Bread', price: '$5.00', imageSrc: 'http://img.b2bpic.net/free-photo/bread-menu-restaurant_624325-713.jpg', imageAlt: 'Artisan sourdough loaf with rustic crust'},
            {id: 'chocolate-chip', name: 'Chocolate Chip Cookie', price: '$2.50', imageSrc: 'http://img.b2bpic.net/free-photo/chocolate-cookies-with-grid-white-table_181624-57138.jpg', imageAlt: 'Warm chocolate chip cookie with gooey center'}
          ]}
        />
      </div>
      <div id="testimonials-section" data-section="testimonials-section">
        <TestimonialCardFive 
          title="What Our Customers Say"
          description="Hear from our beloved community members who have experienced the warmth and deliciousness of our freshly baked goods."
          textboxLayout="inline-image"
          useInvertedBackground={false}
          testimonials={[
            {id: 'testimonial-1', name: 'Sarah Johnson', date: 'May 15, 2023', title: 'The Best Croissants in Town', quote: 'Every morning, I start my day with a flaky croissant from this bakery. The buttery texture and perfect golden crust make it worth every penny!', tag: 'Fresh & Delicious', avatarSrc: 'http://img.b2bpic.net/free-photo/happy-mother-with-apron-holding-plate-muffins_23-2148414889.jpg', avatarAlt: 'Sarah Johnson'},
            {id: 'testimonial-2', name: 'Michael Torres', date: 'June 22, 2023', title: 'Artisan Bread That Warms the Soul', quote: 'Their sourdough bread is incredible. The flavor is complex and the texture is just right. It\'s become a staple in my weekly grocery run.', tag: 'Traditional Taste', avatarSrc: 'http://img.b2bpic.net/free-photo/portrait-family-having-fun-kitchen_329181-5378.jpg', avatarAlt: 'Michael Torres'},
            {id: 'testimonial-3', name: 'Emma Richardson', date: 'July 8, 2023', title: 'A True Community Gem', quote: 'This place feels like home. The staff remembers your name and your usual order. The pastries are always fresh and made with love.', tag: 'Community Focused', avatarSrc: 'http://img.b2bpic.net/free-photo/portrait-waiter-standing-counter_1170-558.jpg', avatarAlt: 'Emma Richardson'}
          ]}
        />
      </div>
      <div id="contact-section" data-section="contact-section">
        <ContactSplitForm 
          title="We'd Love to Hear From You!"
          description="Whether you have questions about our fresh baked goods, want to place a custom order, or just want to say hello, our friendly team is here to help. Reach out and we'll get back to you as soon as possible."
          inputs={[{name: 'name', type: 'text', placeholder: 'Your Name', required: true}, {name: 'email', type: 'email', placeholder: 'Your Email', required: true}, {name: 'phone', type: 'tel', placeholder: 'Your Phone Number'}]}
          textarea={{name: 'message', placeholder: 'Your Message', rows: 5, required: true}}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/crumbles-chocholate-tasty-dessert-with-biscuit-top-wooden-table-near-delicious-coffee-mini-cake-baked-after-traditional-recipe_482257-19880.jpg"
          imageAlt="Cozy bakery interior with warm lighting and fresh pastries on display"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Send Message"
          ariaLabel="Contact section"
          titleClassName="text-3xl md:text-4xl font-bold text-amber-900"
          descriptionClassName="text-lg text-amber-800 mt-2"
          buttonClassName="bg-amber-700 hover:bg-amber-800 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 ease-in-out transform hover:scale-105"
          buttonTextClassName="font-medium"
        />
      </div>
      <div id="footer-section" data-section="footer-section">
        <FooterBaseCard 
          logoText="Sweet Crumb Bakery"
          columns={[
            {title: 'Explore', items: [{label: 'Our Story', href: '#about-section'}, {label: 'Fresh Products', href: '#products-section'}, {label: 'Special Orders', href: '#contact-section'}, {label: 'Baking Classes', href: '#events-section'}]},
            {title: 'Support', items: [{label: 'Contact Us', href: '#contact-section'}, {label: 'FAQs', href: '#faq-section'}, {label: 'Delivery Info', href: '#delivery-section'}, {label: 'Returns & Refunds', href: '#returns-section'}]},
            {title: 'Connect', items: [{label: 'Instagram', href: 'https://instagram.com/sweetcrumbbakery'}, {label: 'Facebook', href: 'https://facebook.com/sweetcrumbbakery'}, {label: 'Newsletter', href: '#newsletter-section'}, {label: 'Community Events', href: '#events-section'}]}
          ]}
          copyrightText="© 2025 Sweet Crumb Bakery | Crafted with Love in Our Cozy Kitchen"
          ariaLabel="Site footer"
        />
      </div>
    </ThemeProvider>
  );
}
