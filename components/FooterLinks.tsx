import Link from "next/link";
import Image from "next/image";
import QrCode from "@/public/assets/images/qr-code.png"
import Certification from "@/public/assets/images/certification.png"
import GrayLogoIcon from "@/components/icons/GrayLogoIcon"

const footerLinks = [
  {
    title: "About Us",
    links: [
      { label: "Who Are We", href: "#" },
      { label: "Our Team", href: "#" },
      { label: "Compliance Policies", href: "#" },
      { label: "Awards & Recognition", href: "#" },
      { label: "News", href: "#" },
    ],
  },
  {
    title: "Information For Investors",
    links: [
      { label: "Investors Relations", href: "#" },
      { label: "Financial Reports", href: "#" },
      { label: "Sustainability", href: "#" },
      { label: "Governance", href: "#" },
      {
        label: "Information About The Bank's Perpetual Bonds In JOD",
        href: "#",
      },
    ],
  },
  {
    title: "Real Estate",
    links: [
      { label: "Lands", href: "#" },
      { label: "Real Estate", href: "#" },
      { label: "Addaliya", href: "#" },
    ],
  },
  {
    title: "Treasury And Financial Institutions",
    links: [
      { label: "Margin Trading", href: "#" },
      { label: "Foreign Exchange", href: "#" },
      { label: "Financial Derivatives", href: "#" },
      { label: "Money Market Operations", href: "#" },
      { label: "Capital Market Operations", href: "#" },
    ],
  },
  {
    title: "Investment Services",
    links: [
      { label: "Financial Institutions And International Banking Services", href: "#" },
      { label: "Remittances", href: "#" },
    ],
  },
  {
    title: "Tools And Support",
    links: [
      { label: "FAQs", href: "#" },
      { label: "Security Tips & User Guides", href: "#" },
      { label: "IBAN Generator", href: "#" },
      { label: "Interest And Fees", href: "#" },
      { label: "Terms And Conditions", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Update Account Details", href: "#" },
      { label: "Cookies Policy", href: "#" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Contact Us", href: "#" },
      { label: "Cyprus", href: "#" },
      { label: "Branches, ATM & ITM Locator", href: "#" },
      { label: "Complaints", href: "#" },
      { label: "Apply For A Job", href: "#" },
    ],
  },
];

const leftSections = footerLinks.slice(0, 3);
const middleSections = footerLinks.slice(3, 6);
const connectSection = footerLinks[6];

export default function FooterLinks() {
  const leftSections = footerLinks.slice(0, 3);
  const middleSections = footerLinks.slice(3, 6);
  const connectSection = footerLinks[6];

  return (
    <section className="bg-[#F3F3F3]">
      <div className="mx-auto max-w-[1280px] px-8">
        <div className="grid border-b border-[#D9D9D9] py-12 lg:grid-cols-[220px_220px_220px] lg:justify-center lg:gap-x-28">
          <div className="space-y-8">
            {leftSections.map((section) => (
              <div key={section.title}>
                <h3 className="mb-2 text-[12px] font-semibold text-[#143E73]">
                  {section.title}
                </h3>

                <ul className="space-y-[2px]">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[11px] leading-[15px] text-[#143E73]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 space-y-8 lg:mt-0">
            {middleSections.map((section) => (
              <div key={section.title}>
                <h3 className="mb-2 text-[12px] font-semibold text-[#143E73]">
                  {section.title}
                </h3>

                <ul className="space-y-[2px]">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[11px] leading-[15px] text-[#143E73]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 lg:mt-0">
            <h3 className="mb-2 text-[12px] font-semibold text-[#143E73]">
              {connectSection.title}
            </h3>

            <ul className="space-y-[2px]">
              {connectSection.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[11px] leading-[15px] text-[#143E73]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <Image
                src={QrCode}
                alt="QR Code"
                width={70}
                height={70}
              />
            </div>

            <div className="mt-5">
              <Image
                src={Certification}
                alt="Certification"
                width={200}
                height={55}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 py-6 lg:flex-row">
         <GrayLogoIcon />

          <p className="text-center text-[10px] text-[#777777]">
            Copyright © 2026 Jordan Kuwait Bank - All Rights Reserved.
            Developed By
          </p>
        </div>
      </div>
    </section>
  );
}