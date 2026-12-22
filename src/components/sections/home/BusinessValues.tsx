import { BriefcaseMedical, FileText, PhoneCall, Handshake } from 'lucide-react';

const VALUE_ITEMS = [
  {
    title: 'Pharmaceutical Portfolio',
    description: 'Explore our listed pharmaceutical formulations.',
    icon: BriefcaseMedical,
  },
  {
    title: 'Clear Product Information',
    description: 'Access product composition and packaging information.',
    icon: FileText,
  },
  {
    title: 'Professional Communication',
    description: 'Connect directly with our sales contact.',
    icon: PhoneCall,
  },
  {
    title: 'Growth-Focused',
    description: "Discuss your organization's requirements.",
    icon: Handshake,
  },
];

export function BusinessValues() {
  return (
    <section
      aria-labelledby="values-heading"
      className="py-10 lg:py-12 bg-white border-y border-[#DFE9E5]"
    >
      <div className="container-jomak">
        <h2
          id="values-heading"
          className="text-[20px] sm:text-[24px] font-bold text-[#101C38] text-center mb-8"
        >
          A Professional Approach to Healthcare Business
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-y-6 lg:gap-y-0 lg:divide-x divide-[#DFE9E5]">
          {VALUE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="py-4 sm:py-0 sm:px-5 first:pt-0 last:pb-0 lg:first:pl-0 lg:last:pr-0 flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-[8px] bg-[#E8F5EF] text-[#006B50] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-[15px] font-bold text-[#101C38]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#44545C]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
