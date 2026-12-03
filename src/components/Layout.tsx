import { Outlet } from "react-router-dom";
import NavbarFloatingBar from "@/components/navbars/NavbarFloatingBar";
import FooterGiantWordmark from "@/components/sections/footer/FooterGiantWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground">
      <header data-webild-section="Header">
        <NavbarFloatingBar
          brand="Funkel"
          navItems={[
            {
              name: "Flavours",
              href: "#hero"
            },
            {
              name: "Stockists",
              href: "#services"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "Crates",
              href: "#pricing"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          button={{
            text: "Order a crate",
            href: "#pricing"
          }}
        />
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterGiantWordmark
          brand="Funkel"
          description="Small batch craft soda with real fruit and roots, brewed and canned in Berlin."
          subscribe={{
            title: "Get new flavours first*",
            placeholder: "Your e-mail",
            note: "*Only new drops, no spam",
            button: "Subscribe"
          }}
          columns={[
            {
              title: "Shop",
              links: [
                {
                  label: "All flavours",
                  href: "#"
                },
                {
                  label: "Mixed crates",
                  href: "#pricing"
                },
                {
                  label: "Limited drops",
                  href: "#"
                },
                {
                  label: "Gift boxes",
                  href: "#"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  label: "About",
                  href: "#about"
                },
                {
                  label: "Stockists",
                  href: "#services"
                },
                {
                  label: "Careers",
                  href: "#"
                }
              ]
            },
            {
              title: "Help",
              links: [
                {
                  label: "Contact",
                  href: "#contact"
                },
                {
                  label: "Shipping",
                  href: "#"
                },
                {
                  label: "Returns",
                  href: "#"
                }
              ]
            }
          ]}
          socials={[
            {
              label: "Instagram",
              href: "#"
            },
            {
              label: "TikTok",
              href: "#"
            },
            {
              label: "LinkedIn",
              href: "#"
            }
          ]}
          legal={{
            text: "© 2026 Funkel Soda GmbH. All rights reserved.",
            links: [
              {
                label: "Privacy",
                href: "#"
              },
              {
                label: "Terms",
                href: "#"
              },
              {
                label: "Imprint",
                href: "#"
              }
            ]
          }}
        />
      </footer>
    </div>
  );
}
