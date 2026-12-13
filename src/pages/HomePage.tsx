import HeroFloatingCard from "@/components/sections/hero/HeroFloatingCard";
import FeaturesGlassSheen from "@/components/sections/features/FeaturesGlassSheen";
import ProcessRingSteps from "@/components/sections/features/ProcessRingSteps";
import ProductCardTiers from "@/components/sections/product/ProductCardTiers";
import TestimonialRingQuotes from "@/components/sections/testimonial/TestimonialRingQuotes";
import ContactRingForm from "@/components/sections/contact/ContactRingForm";
import FaqRippleAccordion from "@/components/sections/faq/FaqRippleAccordion";
import LoaderRingCounter from "@/components/loaders/LoaderRingCounter";

export default function HomePage() {
  return (
    <>
      <LoaderRingCounter
        brand="MIHIR.DEV"
      />

      <div id="home" data-webild-section="HeroFloatingCard" data-webild-section-id="HeroFloatingCard-1" data-section="home">
        <HeroFloatingCard
          shape="cube"
          title="HEY, I'M MIHIR."
          description="Building 3D digital experiences beyond imagination."
          primaryButton={{
            text: "Explore My Work",
            href: "#highlights"
          }}
          secondaryButton={{
            text: "Let's Connect",
            href: "#contact"
          }}
        />
      </div>

      <div id="features" data-webild-section="FeaturesGlassSheen" data-webild-section-id="FeaturesGlassSheen-1" data-section="features">
        <FeaturesGlassSheen
          tag="My Services"
          title="Crafting the Future"
          titleDim="for Next-Gen Digital Brands"
          description="From bespoke business websites to interactive 3D experiences, I bring vision into reality."
          items={[
            {
              title: "Ready in minutes",
              description: "Sign up and start straight away, with no setup call and no paperwork.",
              imageSrc: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&w=800",
              imageAlt: "Man squatting a loaded barbell in a dark gym"
            },
            {
              title: "Works everywhere",
              description: "On your phone, your laptop and the web, always in sync.",
              imageSrc: "https://images.pexels.com/photos/1108117/pexels-photo-1108117.jpeg?auto=compress&w=800",
              imageAlt: "Burger on a counter at night"
            },
            {
              title: "Private by default",
              description: "Your data stays yours, encrypted and never sold.",
              imageSrc: "https://images.pexels.com/photos/2050718/pexels-photo-2050718.jpeg?auto=compress&w=800",
              imageAlt: "Survey drone on a dark background"
            },
            {
              title: "Share with others",
              description: "Invite a partner, a team or a group and work from one place.",
              imageSrc: "https://images.pexels.com/photos/4349775/pexels-photo-4349775.jpeg?auto=compress&w=800",
              imageAlt: "Barista steaming milk at the bar"
            },
            {
              title: "Clear insights",
              description: "See what matters at a glance, with a weekly summary in plain words.",
              imageSrc: "https://images.pexels.com/photos/371917/pexels-photo-371917.jpeg?auto=compress&w=800",
              imageAlt: "Solar panels at sunset by the water"
            },
            {
              title: "Help that answers",
              description: "Real people reply within minutes, day and night.",
              imageSrc: "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg?auto=compress&w=800",
              imageAlt: "Dining room with full-height windows"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessRingSteps" data-webild-section-id="ProcessRingSteps-1" data-section="process">
        <ProcessRingSteps
          tag="Process & Skills"
          title="My Development"
          titleDim="Workflow"
          items={[
            {
              title: "1. Discover",
              description: "Aligning on client vision and strategy sessions to define core objectives and project goals.",
              imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-laptop-mockup-with-notepad_23-2148111416.jpg",
              imageAlt: "Flat lay laptop mockup with notepad"
            },
            {
              title: "2. Design",
              description: "Crafting interactive wireframes and high-fidelity 3D visual mockups tailored for maximum impact.",
              imageSrc: "https://img.b2bpic.net/free-photo/blank-black-paper-stationery-set-wooden-desk-clode-up-view_211682-136.jpg",
              imageAlt: "Blank black paper stationery set on wooden desk clode-up view"
            },
            {
              title: "3. Develop",
              description: "Engineering robust, clean code integrated with immersive WebGL graphics and smooth 3D interactions.",
              imageSrc: "https://img.b2bpic.net/free-photo/business-manager-writing-diagrams-data-computer-creating-official-marketing-report-e-commerce-development-young-employee-planning-financial-project-with-statistics-night-close-up_482257-65001.jpg",
              imageAlt: "Business manager writing diagrams data on computer, creating official marketing report for e commerce development. Young employee planning financial project with statistics at night. Close up."
            },
            {
              title: "4. Launch",
              description: "Conducting performance optimization, cross-device testing, and flawless cloud deployment.",
              imageSrc: "https://img.b2bpic.net/free-photo/stationery-concept-with-stack-business-cards_23-2147786736.jpg",
              imageAlt: "Stationery concept with stack of business cards"
            }
          ]}
        />
      </div>

      <div id="highlights" data-webild-section="ProductCardTiers" data-webild-section-id="ProductCardTiers-1" data-section="highlights">
        <ProductCardTiers
          tag="Specialties"
          title="Engineered for immersive"
          titleDim="interactive web experiences"
          items={[
            {
              label: "3D Graphics",
              title: "Real-Time WebGL",
              description: "Interactive canvas scenes with custom shaders and light.",
              imageSrc: "https://img.b2bpic.net/free-photo/african-american-manager-corporate-office-reviewing-company-reports_482257-116898.jpg",
              imageAlt: "African american manager in corporate office reviewing company reports"
            },
            {
              label: "UI Architecture",
              title: "Glassmorphic UI",
              description: "Polished interfaces with smooth depth and glow effects.",
              imageSrc: "https://img.b2bpic.net/free-photo/office-supplies_23-2148103965.jpg",
              imageAlt: "Office supplies"
            },
            {
              label: "Speed & Scale",
              title: "Smooth Performance",
              description: "High frame-rate 3D assets optimized for all screens.",
              imageSrc: "https://img.b2bpic.net/free-photo/blue-monday-concept-with-keyboard_23-2148719936.jpg",
              imageAlt: "Blue monday concept with keyboard"
            },
            {
              label: "Interaction",
              title: "Dynamic Physics",
              description: "Responsive mouse pointer movement and touch physics.",
              imageSrc: "https://img.b2bpic.net/free-photo/working-photographer-man-putting-his-white-gloves_23-2148424361.jpg",
              imageAlt: "Working photographer man putting his white gloves"
            },
            {
              label: "Responsiveness",
              title: "Adaptive Layouts",
              description: "Fluid design scaling seamlessly from mobile to desktop.",
              imageSrc: "https://img.b2bpic.net/free-photo/business-desk-with-copy-space_23-2148128262.jpg",
              imageAlt: "desk with laptop and stationery"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialRingQuotes" data-webild-section-id="TestimonialRingQuotes-1" data-section="testimonial">
        <TestimonialRingQuotes
          tag="Client Feedback"
          title="Collaborations across"
          titleDim="3D web and interactive design"
          items={[
            {
              quote: "Mihir transformed our sports store concept into a dynamic WebGL showcase. The WhatsApp catalog integration works seamlessly for our customer inquiries.",
              name: "Caleb Hayes",
              role: "Sports Brand Client",
              imageSrc: "https://img.b2bpic.net/free-photo/successful-asian-businesswoman-with-colleagues_1262-2163.jpg",
              imageAlt: "Successful Asian businesswoman with colleagues"
            },
            {
              quote: "The Aurel Dental Clinic web experience Mihir developed is ultra-clean and highly responsive. Patient appointment inquiries doubled right after launch.",
              name: "Leah Henderson",
              role: "Clinic Operations Director",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-woman-with-skateboard_23-2148601570.jpg",
              imageAlt: "Side view woman with skateboard"
            },
            {
              quote: "Our diagnostic service portal turned out crisp, accessible, and fast. The interactive sample collection inquiry flow is exceptionally smooth.",
              name: "Ethan Morales",
              role: "Pathology Lab Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/couple-sitting-with-laptop-waiting-area_107420-85135.jpg",
              imageAlt: "Couple sitting with laptop in the waiting area"
            },
            {
              quote: "Mihir brought high-end 3D lighting and custom shaders to our landing page. The interaction depth is unlike anything on standard websites.",
              name: "Abigail Fletcher",
              role: "Tech Product Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/young-blonde-charming-female-isolated_176474-79042.jpg",
              imageAlt: "Young blonde charming female isolated"
            },
            {
              quote: "Working with Mihir was effortless. From initial 3D prototypes to production WebGL deployment, every detail felt fluid and polished.",
              name: "Luke Carter",
              role: "Creative Studio Founder",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-man-holding-mug_23-2148970132.jpg",
              imageAlt: "Medium shot man holding mug"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactRingForm" data-webild-section-id="ContactRingForm-1" data-section="contact">
        <ContactRingForm
          title="LET'S BUILD IT"
          titleDim="Let's create something extraordinary together."
          fields={[
            {
              name: "name",
              label: "Name",
              type: "text",
              placeholder: "Your full name"
            },
            {
              name: "email",
              label: "Email",
              type: "email",
              placeholder: "hello@mihir.dev"
            },
            {
              name: "projectType",
              label: "Project Type",
              type: "text",
              placeholder: "3D site, web app, redesign"
            },
            {
              name: "message",
              label: "Message",
              type: "textarea",
              placeholder: "Describe your futuristic project"
            }
          ]}
          buttonText="Submit Inquiry"
          imageSrc="https://img.b2bpic.net/free-photo/teleworker-home-office-editing-documents-mockup-laptop_482257-121888.jpg"
          imageAlt="Teleworker in home office editing documents on mockup laptop"
          successText="Message sent. I will get back to you shortly."
          sendingText="Transmitting message..."
          errorText="Could not send. Please try again."
        />
      </div>

      <div id="faq" data-webild-section="FaqRippleAccordion" data-webild-section-id="FaqRippleAccordion-1" data-section="faq">
        <FaqRippleAccordion
          tag="FAQ"
          title="Questions"
          titleDim="Answered"
          description="Clear answers regarding 3D web development, project timelines, workflow, and custom interactive solutions."
          primaryButton={{
            text: "Let's Collaborate",
            href: "#contact"
          }}
          items={[
            {
              title: "Do you handle 3D design and WebGL?",
              description: "Yes, I integrate Three.js and WebGL to create high-performance interactive 3D digital experiences."
            },
            {
              title: "What is the typical timeline for a project?",
              description: "Timeline depends on scope and complexity. Standard custom landing pages and websites take between 2 to 6 weeks."
            },
            {
              title: "Can you handle website redesigns?",
              description: "Yes, I breathe new life into existing sites by updating UI/UX architecture, optimizing performance, and adding modern interactive elements."
            },
            {
              title: "Are 3D web experiences mobile responsive?",
              description: "Every experience is optimized for desktop, tablet, and mobile browsers with efficient asset loading and touch interactions."
            },
            {
              title: "How do concept web demos work?",
              description: "Concept demos are fully functional prototype builds that demonstrate unique interactive layouts and tailored branding before final launch."
            }
          ]}
        />
      </div>
    </>
  );
}
