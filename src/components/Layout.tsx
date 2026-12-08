import { Outlet } from "react-router-dom";
import NavbarFloatingBar from "@/components/navbars/NavbarFloatingBar";
import FooterGiantWordmark from "@/components/sections/footer/FooterGiantWordmark";
import { CartProvider } from "@/utils/CartProvider";
import { useCart } from "@/utils/useCart";
import CartDrawer from "@/components/cart/CartDrawer";
import BackgroundAudio from "@/components/BackgroundAudio";
import ChromeMovingBackground from "@/components/backgrounds/ChromeMovingBackground";

function HeaderWithCart() {
  const { items, setIsCartOpen } = useCart();
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header data-webild-section="Header">
      <NavbarFloatingBar
        brand="H-Town Rugs"
        logoSrc="https://storage.googleapis.com/webild/users/user_3MyvQ6R5MY5S5yvBkwlx4FtEwEp/uploaded-1796534807345-bqjx910n.jpg"
        navItems={[
          {
            name: "Rug Studio",
            href: "#customizer",
          },
          {
            name: "About",
            href: "#about",
          },
          {
            name: "Shipping",
            href: "#shipping",
          },
          {
            name: "Contact",
            href: "#contact",
          },
        ]}
        button={{
          text: "Upload Design",
          href: "#customizer",
        }}
        cartCount={totalCount}
        onOpenCart={() => setIsCartOpen(true)}
      />
    </header>
  );
}

export default function Layout() {
  return (
    <CartProvider>
      <ChromeMovingBackground />
      <div className="relative isolate min-h-svh flex flex-col bg-transparent text-foreground">
        <HeaderWithCart />
        <main className="flex-grow">
          <Outlet />
        </main>
        <CartDrawer />
        <BackgroundAudio videoId="MwWrh2O-ktc" startTime={82} endTime={136} />
        <footer data-webild-section="Footer" data-section="footer">
          <FooterGiantWordmark
            brand="Remember, life truly begings when we stop worrying about tomorrow and start making the most of each day          Sincerely,        Htown rugs"
            description="Handcrafted custom tufted rugs. Premium yarn, hand-carved detail line finish, and worldwide shipping."
            subscribe={{
              title: "Get new rug drops & custom designs*",
              placeholder: "Your email address",
              note: "*Only design updates & custom releases, no spam",
              button: "Subscribe",
            }}
            columns={[
              {
                title: "Products & Studio",
                links: [
                  {
                    label: "Custom Tufted Rugs",
                    href: "#customizer",
                  },
                  {
                    label: "Design Upload Studio",
                    href: "#customizer",
                  },
                  {
                    label: "Rug Sizes (Standard & Custom)",
                    href: "#customizer",
                  },
                ],
              },
              {
                title: "Studio & Craft",
                links: [
                  {
                    label: "About H-Town Rugs",
                    href: "#about",
                  },
                  {
                    label: "Tufting Process",
                    href: "#about",
                  },
                  {
                    label: "Worldwide Shipping",
                    href: "#shipping",
                  },
                ],
              },
              {
                title: "Customer Support",
                links: [
                  {
                    label: "Contact Us",
                    href: "#contact",
                  },
                  {
                    label: "Email: htownrugs@gmail.com",
                    href: "mailto:htownrugs@gmail.com",
                  },
                  {
                    label: "Instagram: @_Htownrugs_",
                    href: "https://www.instagram.com/htownrugs/",
                  },
                ],
              },
            ]}
            socials={[
              {
                label: "Instagram (@_Htownrugs_)",
                href: "https://www.instagram.com/htownrugs/",
              },
              {
                label: "Email Support",
                href: "mailto:htownrugs@gmail.com",
              },
            ]}
            legal={{
              text: "© 2026 H-Town Rugs. All rights reserved.",
              links: [
                {
                  label: "Custom Rug Policy",
                  href: "#shipping",
                },
                {
                  label: "Worldwide Delivery",
                  href: "#shipping",
                },
                {
                  label: "Terms of Service",
                  href: "#",
                },
              ],
            }}
          />
        </footer>
      </div>
    </CartProvider>
  );
}
