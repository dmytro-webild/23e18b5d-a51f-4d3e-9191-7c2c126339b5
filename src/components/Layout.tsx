import { Outlet } from "react-router-dom";
import NavbarFloatingBar from "@/components/navbars/NavbarFloatingBar";
import FooterGiantWordmark from "@/components/sections/footer/FooterGiantWordmark";
import { CartProvider } from "@/utils/CartProvider";
import { useCart } from "@/utils/useCart";
import CartDrawer from "@/components/cart/CartDrawer";
import BackgroundAudio from "@/components/BackgroundAudio";

function HeaderWithCart() {
  const { items, setIsCartOpen } = useCart();
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header data-webild-section="Header">
      <NavbarFloatingBar
        brand="H-Town Rugs"
        logoSrc="https://storage.googleapis.com/webild/users/user_3MyvQ6R5MY5S5yvBkwlx4FtEwEp/uploaded-1796343297354-izoawca4.png"
        navItems={[
          {
            name: "Products",
            href: "#products",
          },
          {
            name: "Customizer",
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
      <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
        <HeaderWithCart />
        <main className="flex-grow">
          <Outlet />
        </main>
        <CartDrawer />
        <BackgroundAudio videoId="MwWrh2O-ktc" startTime={82} endTime={136} />
        <footer data-webild-section="Footer" data-section="footer">
          <FooterGiantWordmark
            brand="H-Town Rugs"
            description="Handcrafted custom tufted rugs & custom logo rugs. Premium yarn, hand-carved detail line finish, and worldwide shipping."
            subscribe={{
              title: "Get new rug drops & custom designs*",
              placeholder: "Your email address",
              note: "*Only design updates & custom releases, no spam",
              button: "Subscribe",
            }}
            columns={[
              {
                title: "Rug Categories",
                links: [
                  {
                    label: "Custom Tufted Rugs",
                    href: "#products",
                  },
                  {
                    label: "Custom Logo Rugs",
                    href: "#products",
                  },
                  {
                    label: "Design Upload Studio",
                    href: "#customizer",
                  },
                  {
                    label: "Rug Sizes (2x2 to 5x6)",
                    href: "#products",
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
                    label: "Instagram: @htownrugs",
                    href: "https://www.instagram.com/htownrugs/",
                  },
                ],
              },
            ]}
            socials={[
              {
                label: "Instagram (@htownrugs)",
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
