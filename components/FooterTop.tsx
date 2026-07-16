import Facebook from "@/components/icons/Facebook";
import Helpcentericon from "@/components/icons/Helpcentericon";
import Instagram from "@/components/icons/Instagram";
import Linkedin from "@/components/icons/Linkedin";
import LocationIcon from "@/components/icons/LocationIcon";
import WhatsApp from "@/components/icons/WhatsApp";
import X from "@/components/icons/X";
import Youtube from "@/components/icons/Youtube";

export default function FooterTop() {
  return (
    <section className="bg-[#F8C63D]">
      <div className="mx-auto max-w-[1120px] px-5">
        <div className="grid lg:grid-cols-4">
          {/* Need Help */}
          <div className="flex items-center border-b border-[#D7AA18] py-10 lg:border-b-0 lg:border-r lg:pr-10">
            <h3 className="text-[22px] font-medium text-[#143E73]">
              Need Help?
            </h3>
          </div>

          {/* Call Us */}
          <div className="flex justify-between border-b border-[#D7AA18] py-10 lg:border-b-0 lg:border-r lg:px-10">
            <div>
              <p className="text-[15px] text-[#143E73]">
                Call Us
              </p>

              <h3 className="mt-2 text-[36px] font-bold leading-none text-[#143E73]">
                080022066
              </h3>
            </div>

            <Helpcentericon className="h-7 w-7 shrink-0 text-[#143E73]" />
          </div>

          {/* Branch */}
          <div className="flex justify-between border-b border-[#D7AA18] py-10 lg:border-b-0 lg:border-r lg:px-10">
            <div>
              <p className="text-[15px] text-[#143E73]">
                Find A Jordan Kuwait Bank
              </p>

              <h3 className="mt-2 text-[36px] font-bold leading-none text-[#143E73]">
                Branch
              </h3>
            </div>

            <LocationIcon className="h-7 w-7 shrink-0 text-[#143E73]" />
          </div>

          {/* Social */}
          <div className="py-10 lg:pl-10">
            <p className="text-[15px] text-[#143E73]">
              Stay Connected
            </p>

            <div className="mt-6 flex items-center gap-5">
              <a href="#">
                <Facebook className="h-6 w-6 text-[#143E73] hover:opacity-70" />
              </a>

              <a href="#">
                <Instagram className="h-6 w-6 text-[#143E73] hover:opacity-70" />
              </a>

              <a href="#">
                <X className="h-6 w-6 text-[#143E73] hover:opacity-70" />
              </a>

              <a href="#">
                <Youtube className="h-6 w-6 text-[#143E73] hover:opacity-70" />
              </a>

              <a href="#">
                <Linkedin className="h-6 w-6 text-[#143E73] hover:opacity-70" />
              </a>

              <a href="#">
                <WhatsApp className="h-6 w-6 text-[#143E73] hover:opacity-70" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}