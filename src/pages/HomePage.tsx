import HeroFloatingModel from "@/components/sections/hero/HeroFloatingModel";
import AboutInkStatement from "@/components/sections/about/AboutInkStatement";
import ServicesTiltBento from "@/components/sections/features/ServicesTiltBento";
import CtaScrubStatement from "@/components/sections/statement/CtaScrubStatement";
import TestimonialDragCards from "@/components/sections/testimonial/TestimonialDragCards";
import PricingOutlineTiers from "@/components/sections/pricing/PricingOutlineTiers";
import ContactOutlineForm from "@/components/sections/contact/ContactOutlineForm";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderGridWordmark from "@/components/loaders/LoaderGridWordmark";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderGridWordmark
        brand="Funkel"
        status="Shaking up the fizz"
      />

      <div id="hero" data-webild-section="HeroFloatingModel" data-webild-section-id="HeroFloatingModel-1" data-section="hero" data-scene>
        <HeroFloatingModel
          modelSrc="https://storage.googleapis.com/webild/default/models/can/model.f6f3982ffc0d.glb"
          title={[
            "Seriously",
            "Fizzy"
          ]}
          subtitle="Craft soda brewed in Berlin with real fruit and roots."
          tags={[
            {
              label: "Small batch",
              caption: "Brewed in Kreuzberg"
            },
            {
              label: "Real ginger",
              caption: "Pressed every week"
            }
          ]}
          marker="52.49 N / 13.42 E"
          strip={[
            {
              value: "330 ml",
              caption: "Per can"
            },
            {
              value: "4.8 g",
              caption: "Sugar per 100 ml"
            },
            {
              value: "5",
              caption: "Ingredients"
            },
            {
              value: "DE",
              caption: "Made in Berlin"
            },
            {
              value: "100%",
              caption: "Recyclable can"
            }
          ]}
          productLabel="Craft soda"
          productName="Blood Orange Ginger"
          productSpec="330 ml, lightly sweetened with cane sugar"
          stats={[
            {
              value: "330 ml",
              caption: "Per can"
            },
            {
              value: "16 g",
              caption: "Cane sugar"
            },
            {
              value: "5",
              caption: "Ingredients"
            },
            {
              value: "68 kcal",
              caption: "Energy"
            }
          ]}
          detailsLabel="Ingredients"
          details="Carbonated water, blood orange juice, cane sugar, fresh ginger, lemon juice"
          descriptionLabel="About the can"
          description="Sicilian blood oranges meet a hard kick of fresh ginger, brewed in small batches and carbonated until it bites back. A third of the sugar of a regular soda, none of the syrup."
          button={{
            text: "Spin the can"
          }}
          introDelay={1}
        />
      </div>

      <div id="about" data-webild-section="AboutInkStatement" data-webild-section-id="AboutInkStatement-1" data-section="about">
        <AboutInkStatement
          label="About Funkel"
          title="Soda the way it used to taste, before syrup took over"
          description="Funkel started in a Kreuzberg kitchen with a pot of ginger, a crate of oranges and a soda siphon. We still brew every batch by hand from whole fruit, roots and spices, sweeten it lightly with cane sugar and can it the same week. No concentrates, no artificial flavour, no colourings. Just bold soda with a short ingredient list you can read in one breath."
          stats={[
            {
              value: "2020",
              label: "Founded"
            },
            {
              value: "6",
              label: "Flavours"
            },
            {
              value: "5",
              label: "Ingredients max"
            },
            {
              value: "0",
              label: "Concentrates"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltBento" data-webild-section-id="ServicesTiltBento-1" data-section="services">
        <ServicesTiltBento
          label="Where to find us"
          sublabel="Cans, plus swing-top bottles for bars"
          title="Funkel for every fridge"
          counterLabel="All services"
          imageSrc="https://storage.googleapis.com/webild/default/templates/craft-soda-brand/arrangement-with-delicious-mezcal-beverage-1600.webp"
          imageAlt="Iced orange soda in the sun with fresh orange wedges"
          items={[
            {
              title: "Shops and delis",
              description: "Weekly drops of cans and trays to Spätis, delis and grocers.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/craft-soda-brand/beautiful-young-woman-shopping-food-1600.webp",
              imageAlt: "Shopper reaching into a chilled drinks fridge",
              href: "#contact"
            },
            {
              title: "Bars and clubs",
              description: "Swing-top bottles, mixer cans and branded fridges for late service.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/craft-soda-brand/close-up-woman-s-hand-making-1600.webp",
              imageAlt: "Bartender pouring a highball with lime on the bar counter",
              href: "#contact"
            },
            {
              title: "Office fridges",
              description: "A mixed crate on a schedule that suits your team.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/craft-soda-brand/front-view-friends-spending-time-together-1600.webp",
              imageAlt: "Colleagues on a break with cold drinks and pastries",
              href: "#contact"
            },
            {
              title: "Festivals",
              description: "Ice-cold cans and a pop-up bar for launches and open airs.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/craft-soda-brand/smiley-woman-toasting-beer-with-her-1600.webp",
              imageAlt: "Friends toasting with glass bottles outdoors in the sun",
              href: "#contact"
            },
            {
              title: "Restaurants",
              description: "Our sodas on the menu, paired with your kitchen.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/craft-soda-brand/close-up-view-friends-eating-1600.webp",
              imageAlt: "Guests sharing plates and cold drinks at a wooden table",
              href: "#contact"
            },
            {
              title: "Collabs",
              description: "Limited flavours brewed with chefs, bars and artists.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/craft-soda-brand/woman-is-holding-glass-iced-cocktail-1600.webp",
              imageAlt: "Iced orange soda garnished with rosemary",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaScrubStatement" data-webild-section-id="CtaScrubStatement-1" data-section="cta" data-scene>
        <CtaScrubStatement
          title="Pop it, feel it"
          accentWord="feel"
          tag="Order now"
          subline="Ships across Germany in 48 hours"
          primaryButton={{
            text: "Order a crate",
            href: "#pricing"
          }}
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/default/templates/craft-soda-brand/bright-orange-fresh-drink-glass-1600.webp",
              imageAlt: "Ice cold orange soda in a glass"
            }
          ]}
          cardImageSrc="https://storage.googleapis.com/webild/default/templates/craft-soda-brand/woman-80s-aesthetic-summer-clothing-1600.webp"
          cardImageAlt="Woman in sunglasses sipping an orange soda in the sun"
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialDragCards" data-webild-section-id="TestimonialDragCards-1" data-section="testimonial">
        <TestimonialDragCards
          title="Loved from Späti to cocktail bar"
          tag="Heard at the counter"
          subline="From shops, bars and kitchens"
          asideImageSrc="https://storage.googleapis.com/webild/default/templates/craft-soda-brand/male-bartender-adding-cherry-into-drink-1600.webp"
          asideImageAlt="Bartender garnishing a tall drink"
          items={[
            {
              quote: "The blood orange ginger outsells every cola in our fridge. People buy one, then come back for a four pack.",
              name: "Lucia Ferreira",
              role: "Owner, Feinkost am Kanal",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/craft-soda-brand/portrait-woman-farmer-selling-healthy-food-1600.webp",
              imageAlt: "Portrait of Lucia Ferreira"
            },
            {
              quote: "It is the only craft soda that holds its fizz in a highball. Our ginger mule is built on it now.",
              name: "Jonas Reid",
              role: "Head bartender, Bar Elf",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/craft-soda-brand/close-up-bartender-cocktail-shaker-1600.webp",
              imageAlt: "Portrait of Jonas Reid"
            },
            {
              quote: "Short ingredient list, bold flavour and a can that jumps off the shelf. Easy to stock, easy to sell.",
              name: "Mara Voss",
              role: "Bakery stall, Markthalle Neun",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/craft-soda-brand/concentrated-young-lady-baker-standing-with-1600.webp",
              imageAlt: "Portrait of Mara Voss"
            },
            {
              quote: "We replaced every soft drink in the office with a mixed crate. The rhubarb goes first every week.",
              name: "Marco Sousa",
              role: "Office manager, Studio Haven",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/craft-soda-brand/young-handsome-smiling-man-sitting-open-1600.webp",
              imageAlt: "Portrait of Marco Sousa"
            },
            {
              quote: "Real ginger heat, not too sweet. It is what I reach for after a long shift instead of a beer.",
              name: "Ines Rocha",
              role: "Chef, Kantine Ost",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/craft-soda-brand/medium-shot-smiley-woman-cutting-onion-1600.webp",
              imageAlt: "Portrait of Ines Rocha"
            },
            {
              quote: "Deliveries are always on time and the crates stack neatly behind the bar. Small things that add up.",
              name: "Priya Nair",
              role: "Café owner, Kiez Kaffee",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/craft-soda-brand/portrait-nerdy-waitress-work-1600.webp",
              imageAlt: "Portrait of Priya Nair"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingOutlineTiers" data-webild-section-id="PricingOutlineTiers-1" data-section="pricing">
        <PricingOutlineTiers
          label="Crates delivered to your door"
          sublabel="Pause or stop any time"
          title="Pick your crate"
          items={[
            {
              tag: "Monthly crate",
              name: "Taster",
              price: "€26",
              unit: "/ month",
              stats: [
                {
                  value: "12",
                  label: "Cans"
                },
                {
                  value: "€4.90",
                  label: "Delivery"
                },
                {
                  value: "3",
                  label: "Flavours"
                },
                {
                  value: "Any time",
                  label: "Pause"
                }
              ],
              features: [
                "Mix your flavours",
                "Skip any month",
                "Recyclable crate"
              ],
              button: {
                text: "Start a crate",
                href: "#pricing"
              }
            },
            {
              tag: "Monthly crate",
              name: "Party",
              price: "€46",
              unit: "/ month",
              stats: [
                {
                  value: "24",
                  label: "Cans"
                },
                {
                  value: "Free",
                  label: "Delivery"
                },
                {
                  value: "6",
                  label: "Flavours"
                },
                {
                  value: "Any time",
                  label: "Pause"
                }
              ],
              features: [
                "Mix your flavours",
                "Skip any month",
                "Limited drops first"
              ],
              button: {
                text: "Start a crate",
                href: "#pricing"
              }
            },
            {
              tag: "Every two weeks",
              name: "Office",
              price: "€98",
              unit: "/ month",
              stats: [
                {
                  value: "72",
                  label: "Cans"
                },
                {
                  value: "Free",
                  label: "Delivery"
                },
                {
                  value: "6",
                  label: "Flavours"
                },
                {
                  value: "On loan",
                  label: "Fridge"
                }
              ],
              features: [
                "One monthly invoice",
                "Restocked by us",
                "Limited drops first"
              ],
              button: {
                text: "Talk to us",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactOutlineForm" data-webild-section-id="ContactOutlineForm-1" data-section="contact">
        <ContactOutlineForm
          title="Stock Funkel in your fridge"
          fields={{
            name: "Name",
            email: "Email",
            message: "Message"
          }}
          button={{
            text: "Send message"
          }}
          note="*We reply within two working days"
          imageSrc="https://storage.googleapis.com/webild/default/templates/craft-soda-brand/fruit-juice-milk-1600.webp"
          imageAlt="Bottled drinks chilling in a wooden ice tub"
        />
      </div>
    </>
  );
}
