"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MediaSplitTabsAbout from '@/components/sections/about/MediaSplitTabsAbout';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="compact"
      sizing="mediumLarge"
      background="circleGradient"
      cardStyle="gradient-mesh"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="layered"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Nano"
          navItems={[
            { name: "Gallery", id: "gallery" },
            { name: "About", id: "about" },
            { name: "Services", id: "services" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Order Now",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCentered
          title="Handcrafted Floral Artistry"
          description="Welcome to Nano, where every bloom tells a story. We create bespoke floral arrangements that celebrate nature's beauty and elevate your most precious moments."
          background={{ variant: "sparkles-gradient" }}
          avatars={[
            {
              src: "http://img.b2bpic.net/free-photo/still-life-with-bouquet-blue-pink-wildflowers-vase_169016-58261.jpg",              alt: "flowers floral arrangement botanical bouquet"
            }
          ]}
          avatarText="Trusted by 500+ celebrations"
          buttons={[
            { text: "Explore Gallery", href: "#gallery" },
            { text: "Order Today", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <MediaSplitTabsAbout
          title="Our Floral Philosophy"
          description="At Nano, we believe that flowers are more than decorations—they're expressions of emotion, artistry, and connection."
          tabs={[
            {
              id: "craftsmanship",              label: "Craftsmanship",              description: "Each arrangement is meticulously designed by our master florists, combining color theory, form, and texture to create harmonious compositions that last."
            },
            {
              id: "sourcing",              label: "Premium Sourcing",              description: "We partner with local growers and international suppliers to bring you the freshest, most exotic blooms available year-round."
            },
            {
              id: "sustainability",              label: "Sustainability",              description: "We're committed to eco-conscious practices, using recyclable materials and supporting sustainable flower farming methods."
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-with-flowers_23-2149247537.jpg"
          imageAlt="flower studio florist workshop floral design creative space artisan"
          mediaAnimation="slide-up"
          imagePosition="right"
          useInvertedBackground={false}
        />
      </div>

      <div id="gallery" data-section="gallery">
        <ProductCardThree
          title="Our Signature Collections"
          description="Explore our curated selection of handcrafted floral arrangements, each designed to bring joy and elegance to your special moments."
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={true}
          gridVariant="three-columns-all-equal-width"
          products={[
            {
              id: "romantic-rose",              name: "Romantic Rose Ensemble",              price: "$89.00",              imageSrc: "http://img.b2bpic.net/free-photo/bouquet-pink-roses-single-branch-rose-with-green-leaves-inside-vase_114579-1440.jpg?_wi=1",              imageAlt: "rose arrangement floral bouquet wedding flowers luxury flowers premium arrangement",              initialQuantity: 1
            },
            {
              id: "spring-garden",              name: "Spring Garden Collection",              price: "$75.00",              imageSrc: "http://img.b2bpic.net/free-photo/overhead-view-colorful-tulips-baby-s-breath-flower-wooden-desk_23-2148048500.jpg?_wi=1",              imageAlt: "tulip arrangement spring flowers colorful bouquet fresh flowers garden arrangement",              initialQuantity: 1
            },
            {
              id: "modern-minimalist",              name: "Modern Minimalist Bouquet",              price: "$65.00",              imageSrc: "http://img.b2bpic.net/free-photo/bouquet-dried-flowers-glass-vase-light-background-with-sunlight_169016-12896.jpg?_wi=1",              imageAlt: "dried flowers modern arrangement minimalist flowers contemporary floral artistic bouquet",              initialQuantity: 1
            }
          ]}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardSix
          title="Our Services"
          description="From weddings to corporate events, we offer comprehensive floral solutions tailored to your vision."
          tag="Services"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              id: 1,
              title: "Custom Arrangements",              description: "Personalized designs created specifically for your event, color palette, and preferences. Our florists work with you to bring your vision to life.",              imageSrc: "http://img.b2bpic.net/free-photo/bouquet-pink-roses-single-branch-rose-with-green-leaves-inside-vase_114579-1440.jpg?_wi=2",              imageAlt: "rose arrangement floral bouquet wedding flowers luxury flowers premium arrangement"
            },
            {
              id: 2,
              title: "Wedding Florals",              description: "Complete floral packages for your wedding day, including bridal bouquets, centerpieces, ceremony arrangements, and venue styling.",              imageSrc: "http://img.b2bpic.net/free-photo/overhead-view-colorful-tulips-baby-s-breath-flower-wooden-desk_23-2148048500.jpg?_wi=2",              imageAlt: "tulip arrangement spring flowers colorful bouquet fresh flowers garden arrangement"
            },
            {
              id: 3,
              title: "Event Decoration",              description: "Transform any venue with stunning floral installations, from intimate gatherings to grand corporate events. We handle setup and styling.",              imageSrc: "http://img.b2bpic.net/free-photo/bouquet-dried-flowers-glass-vase-light-background-with-sunlight_169016-12896.jpg?_wi=2",              imageAlt: "dried flowers modern arrangement minimalist flowers contemporary floral artistic bouquet"
            },
            {
              id: 4,
              title: "Subscription Service",              description: "Receive fresh seasonal arrangements delivered to your home or office weekly, bi-weekly, or monthly. Sustainability and beauty combined.",              imageSrc: "http://img.b2bpic.net/free-photo/bouquet-pink-roses-single-branch-rose-with-green-leaves-inside-vase_114579-1440.jpg?_wi=3",              imageAlt: "rose arrangement floral bouquet wedding flowers luxury flowers premium arrangement"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="Loved by Our Customers"
          description="See what people are saying about their Nano floral experiences."
          textboxLayout="default"
          useInvertedBackground={true}
          testimonials={[
            {
              id: "1",              title: "Made Our Wedding Day Perfect",              quote: "Nano's team transformed our vision into the most beautiful floral arrangements. Every detail was perfect, and the flowers lasted beautifully throughout the entire event.",              name: "Sarah Johnson",              role: "Bride",              imageSrc: "http://img.b2bpic.net/free-photo/young-businesswoman-portrait-office_1262-1506.jpg?_wi=1",              imageAlt: "woman portrait happy customer smiling face professional headshot female avatar"
            },
            {
              id: "2",              title: "Exceptional Service and Quality",              quote: "The quality of blooms and the artistry in each arrangement is unmatched. We order from Nano for all our corporate events and never look back.",              name: "Michael Chen",              role: "Event Coordinator",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-businessman-standing-airport_107420-85035.jpg?_wi=1",              imageAlt: "man portrait happy customer smiling face professional headshot male avatar"
            },
            {
              id: "3",              title: "Weekly Flowers Brighten My Home",              quote: "The subscription service is amazing. Fresh, beautiful arrangements arrive every week, and the variety keeps surprising us. It's like having a florist on speed dial.",              name: "Emily Rodriguez",              role: "Homeowner",              imageSrc: "http://img.b2bpic.net/free-photo/young-businesswoman-portrait-office_1262-1506.jpg?_wi=2",              imageAlt: "woman portrait happy customer smiling face professional headshot female avatar"
            },
            {
              id: "4",              title: "Professional and Passionate",              quote: "The team at Nano truly cares about their craft. Custom work, attention to detail, and a passion for flowers. Highly recommended for any occasion.",              name: "David Kim",              role: "Business Owner",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-businessman-standing-airport_107420-85035.jpg?_wi=2",              imageAlt: "man portrait happy customer smiling face professional headshot male avatar"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Newsletter"
          title="Stay Connected With Fresh Updates"
          description="Subscribe to our newsletter for seasonal arrangements, special offers, and floral inspiration delivered to your inbox."
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          inputPlaceholder="Enter your email address"
          buttonText="Subscribe"
          termsText="We respect your privacy. Unsubscribe anytime. We'll only send you the finest floral updates and exclusive offers."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="Nano"
          columns={[
            {
              title: "About",              items: [
                { label: "Our Story", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Sustainability", href: "#" },
                { label: "Blog", href: "#" }
              ]
            },
            {
              title: "Services",              items: [
                { label: "Custom Arrangements", href: "#" },
                { label: "Wedding Florals", href: "#" },
                { label: "Event Decoration", href: "#" },
                { label: "Subscriptions", href: "#" }
              ]
            },
            {
              title: "Connect",              items: [
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Facebook", href: "https://facebook.com" },
                { label: "Contact Us", href: "mailto:hello@nanoflowers.com" },
                { label: "Book Consultation", href: "#contact" }
              ]
            }
          ]}
          copyrightText="© 2025 Nano Flowers. Crafted with care and creativity."
        />
      </div>
    </ThemeProvider>
  );
}