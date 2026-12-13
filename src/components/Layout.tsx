import { Outlet } from "react-router-dom";
import NavbarGlidePill from "@/components/navbars/NavbarGlidePill";
import FooterRingHorizon from "@/components/sections/footer/FooterRingHorizon";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarGlidePill
          brand="MIHIR.DEV"
          navItems={[
            {
              name: "Services",
              href: "#features"
            },
            {
              name: "Workflow",
              href: "#process"
            },
            {
              name: "Projects",
              href: "#highlights"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Let's Collaborate",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore Work",
            href: "#highlights"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterRingHorizon
          brand="MIHIR.DEV"
          titleMuted="Digital Experiences"
          title="Beyond Imagination"
          note="Have a futuristic idea? Let's build immersive 3D web experiences and high-performance digital products together."
          primaryButton={{
            text: "Let's Collaborate",
            href: "mailto:hello@mihir.dev"
          }}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#home"
                },
                {
                  text: "Services",
                  href: "#features"
                },
                {
                  text: "Workflow",
                  href: "#process"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Email",
                  href: "mailto:hello@mihir.dev"
                },
                {
                  text: "Instagram",
                  href: "https://instagram.com"
                },
                {
                  text: "GitHub",
                  href: "https://github.com"
                }
              ]
            },
            {
              title: "Explore",
              links: [
                {
                  text: "Concept Demos",
                  href: "#highlights"
                },
                {
                  text: "Client FAQs",
                  href: "#faq"
                },
                {
                  text: "Start Project",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 MIHIR.DEV"
          legal={[
            {
              text: "Privacy",
              href: "#"
            },
            {
              text: "Terms",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
