import Facebook from "@/components/icons/Facebook";
import Instagram from "@/components/icons/Instagram";
import Linkedin from "@/components/icons/Linkedin";
import LocationIcon from "@/components/icons/LocationIcon";
import WhatsApp from "@/components/icons/WhatsApp";
import Youtube from "@/components/icons/Youtube";
import X from "@/components/icons/X";
import ContactIcon from "./icons/Contacticon";

export default function FooterTop() {
  return (
   <section className="bg-[#F2C62C]">
  <div className="mx-auto max-w-[1440px] px-6 lg:px-[60px]">
    <div className="flex flex-col lg:flex-row lg:items-center">
      <div className="py-10 lg:pr-10">
        <h2 className="text-[24px] font-light text-[#0373BB]">
          Need Help?
        </h2>
      </div>

      {/* Divider */}
      <div className="hidden lg:block h-12 w-px bg-white/70" />

      {/* Call Us */}
      <div className="flex items-center justify-between py-10 lg:px-10">
        <div>
          <p className="text-[16px] font-semibold text-[#0373BB]">
            Call Us
          </p>

          <h3 className="mt-2 text-[36px] font-bold leading-none text-[#1F3A6D]">
            080022066
          </h3>
        </div>

        <ContactIcon className="ml-8 h-7 w-7 text-[#143E73]" />
      </div>

      {/* Divider */}
      <div className="hidden lg:block h-12 w-px bg-white/70" />

      {/* Branch */}
      <div className="flex items-center justify-between py-10 lg:px-10">
        <div>
          <p className="text-[16px] font-semibold text-[#0373BB]">
            Find A Jordan Kuwait Bank
          </p>

          <h3 className="mt-2 text-[36px] font-bold leading-none text-[#1F3A6D]">
            Branch
          </h3>
        </div>

        <LocationIcon className="ml-8 h-7 w-7 text-[#143E73]" />
      </div>

      {/* Divider */}
      <div className="hidden lg:block h-12 w-px bg-white/70" />

      {/* Social */}
      <div className="py-10 lg:pl-10">
        <p className="text-[16px] font-semibold text-[#0373BB]">
          Stay Connected
        </p>

        <div className="mt-6 flex items-center gap-3">
          <Facebook className="h-6 w-6 text-[#143E73]" />
          <Instagram className="h-6 w-6 text-[#143E73]" />
          <X className="h-6 w-6 text-[#143E73]" />
          <WhatsApp className="h-6 w-6 text-[#143E73]" />
          <Linkedin className="h-6 w-6 text-[#143E73]" />
          <Youtube className="h-6 w-6 text-[#143E73]" />
        </div>
      </div>
    </div>
  </div>
</section>
  );
}