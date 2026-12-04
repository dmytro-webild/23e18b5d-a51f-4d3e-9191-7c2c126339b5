import HeroFloatingModel from "@/components/sections/hero/HeroFloatingModel";
import AboutInkStatement from "@/components/sections/about/AboutInkStatement";
import CtaScrubStatement from "@/components/sections/statement/CtaScrubStatement";
import TestimonialDragCards from "@/components/sections/testimonial/TestimonialDragCards";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderGridWordmark from "@/components/loaders/LoaderGridWordmark";
import RugModel from "@/components/models/RugModel";
import ProductsGrid from "@/components/sections/products/ProductsGrid";
import RugCustomizer from "@/components/sections/customizer/RugCustomizer";
import ShippingInfoSection from "@/components/sections/shipping/ShippingInfoSection";
import ContactUsSection from "@/components/sections/contact/ContactUsSection";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />

      <LoaderGridWordmark
        brand="H-Town Rugs"
        status="Tufting Custom Rugs"
      />

      {/* Hero Section */}
      <div id="hero" data-webild-section="HeroFloatingModel" data-webild-section-id="HeroFloatingModel-1" data-section="hero" data-scene>
        <HeroFloatingModel
          model={<RugModel primaryColor="rgb(255, 113, 32)" />}
          title={[
            "Custom Tufted",
            "& Logo Rugs"
          ]}
          subtitle="Handcrafted in Houston. Custom shapes, custom colors, built to last."
          tags={[
            {
              label: "100% Hand-Tufted",
              caption: "High density plush yarn"
            },
            {
              label: "Custom Logo Rugs",
              caption: "For brands & studios"
            }
          ]}
          marker="HOUSTON TX / USA"
          strip={[
            {
              value: "2x2 to 5x6",
              caption: "Rug sizes"
            },
            {
              value: "100%",
              caption: "Handcrafted tufting"
            },
            {
              value: "Global",
              caption: "Worldwide shipping"
            },
            {
              value: "Custom",
              caption: "Die-cut shapes"
            }
          ]}
          productLabel="Craftsmanship"
          productName="Custom Tufted & Logo Rugs"
          productSpec="Hand-carved detail line finish & anti-slip cloth backing"
          stats={[
            {
              value: "2 Categories",
              caption: "Tufted & Logo"
            },
            {
              value: "4 Sizes",
              caption: "Small to Custom"
            },
            {
              value: "Heavy",
              caption: "Non-slip backing"
            },
            {
              value: "Plush",
              caption: "High density yarn"
            }
          ]}
          detailsLabel="Materials & Craft"
          details="100% acrylic & wool blend yarn, durable anti-slip felt backing, high-precision hand shearing & custom edge binding"
          descriptionLabel="About H-Town Rugs"
          description="We craft bespoke hand-tufted art rugs and custom logo rugs for homes, gaming setups, businesses, and creative studios. Upload your artwork or logo reference and we bring it to life in vibrant plush yarn."
          button={{
            text: "Spin 3D Rug"
          }}
          introDelay={1}
        />
      </div>

      {/* Products & Rug Sizes Section */}
      <ProductsGrid />

      {/* Interactive Custom Rug Studio & Upload Section */}
      <RugCustomizer />

      {/* About Section */}
      <div id="about" data-webild-section="AboutInkStatement" data-webild-section-id="AboutInkStatement-1" data-section="about">
        <AboutInkStatement
          label="About H-Town Rugs"
          title="Transforming your ideas & logos into handcrafted tufted art"
          description="At H-Town Rugs, every rug starts with a blank canvas and a tufting gun. We hand-select high-density yarns, trace your artwork or company logo with surgical precision, and carve every detail line by hand for a bold 3D pop effect. Whether you need a custom room decor rug or a crisp logo rug for your brand studio, we deliver museum-quality tufting built for everyday life."
          stats={[
            {
              value: "Houston",
              label: "Crafted Studio"
            },
            {
              value: "2",
              label: "Rug Categories"
            },
            {
              value: "4",
              label: "Rug Sizes (2x2 to 5x6)"
            },
            {
              value: "100%",
              label: "Hand-Tufted & Carved"
            }
          ]}
        />
      </div>

      {/* Call to Action Banner */}
      <div id="cta" data-webild-section="CtaScrubStatement" data-webild-section-id="CtaScrubStatement-1" data-section="cta" data-scene>
        <CtaScrubStatement
          title="Bring your design to life"
          accentWord="life"
          tag="Custom Tufting"
          subline="Prepared for worldwide shipping with full tracking"
          primaryButton={{
            text: "Upload Your Design",
            href: "#customizer"
          }}
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/fabric-texture-background_1385-1247.jpg",
              imageAlt: "Fabric texture for the background"
            }
          ]}
          cardImageSrc="https://storage.googleapis.com/webild/users/user_3MyvQ6R5MY5S5yvBkwlx4FtEwEp/uploaded-1796343297354-izoawca4.png"
          cardImageAlt="H-Town Rugs Logo"
        />
      </div>

      {/* Testimonials */}
      <div id="testimonial" data-webild-section="TestimonialDragCards" data-webild-section-id="TestimonialDragCards-1" data-section="testimonial">
        <TestimonialDragCards
          title="Loved by Creators, Studios & Businesses"
          tag="Client Reviews"
          subline="From gaming setups to corporate lobbies"
          asideImageSrc="photo://artisan using tufting gun creating custom tufted rug"
          asideImageAlt="Artisan tufting a rug in studio"
          items={[
            {
              quote: "Our custom logo rug turned out insanely clean! The lines are super sharp and the yarn feels amazingly soft in our reception space.",
              name: "Marcus Vance",
              role: "Founder, Apex Creative Studio",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-woman-restoring-wooden-furniture_23-2150062538.jpg",
              imageAlt: "Front view woman restoring wooden furniture"
            },
            {
              quote: "I sent over a custom anime artwork file and H-Town Rugs reproduced every color gradient perfectly. The hand carving makes it pop!",
              name: "Elena Rostova",
              role: "Streamer & Content Creator",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/craft-soda-brand/arrangement-with-delicious-mezcal-beverage-1600.webp",
              imageAlt: "portrait young female creator in gaming room"
            },
            {
              quote: "Ordered the 4x4 ft Custom Logo Rug for our coffee shop entrance. Customers ask about it every single day. Top tier craft!",
              name: "David Chen",
              role: "Owner, Grid Coffee Houston",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/craft-soda-brand/arrangement-with-delicious-mezcal-beverage-1600.webp",
              imageAlt: "portrait cafe owner smiling at camera"
            },
            {
              quote: "The ordering process was smooth, and shipping was fast. The anti-slip backing keeps it locked in place on our hardwood floors.",
              name: "Samantha Wright",
              role: "Interior Designer",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-woman-creating-vision-board_23-2150061921.jpg",
              imageAlt: "Medium shot woman creating vision board"
            }
          ]}
        />
      </div>

      {/* Worldwide Shipping Info */}
      <ShippingInfoSection />

      {/* Contact Us Section */}
      <ContactUsSection />
    </>
  );
}
