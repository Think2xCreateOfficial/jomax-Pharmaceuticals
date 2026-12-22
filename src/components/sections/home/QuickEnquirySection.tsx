import { QuickEnquiryForm } from '@/components/forms/QuickEnquiryForm';

export function QuickEnquirySection() {
  return (
    <section
      id="quick-enquiry"
      aria-label="Quick business enquiry"
      className="anchor-section relative z-20 -mt-5 lg:-mt-12 pb-6 lg:pb-10"
    >
      <div className="container-jomak">
        <div className="rounded-[10px] overflow-hidden border border-[#DFE9E5] shadow-[0_14px_34px_rgba(16,28,56,0.08)] grid grid-cols-1 lg:grid-cols-12 bg-white">
          {/* Left Dark Navy Information Block */}
          <div className="lg:col-span-3 bg-[#101C38] text-white px-6 py-5 lg:py-6 flex flex-col justify-center">
            <p className="text-[24px] lg:text-[26px] font-extrabold leading-tight tracking-tight text-white">
              Let&apos;s Connect
            </p>
            <p className="text-[13.5px] font-medium text-[#83BFAE] mt-1.5 leading-snug">
              Pharmaceutical Business Enquiries
            </p>
          </div>

          {/* Right White Quick Enquiry Form Area */}
          <div className="lg:col-span-9 bg-white px-5 py-5 sm:px-7 sm:py-6 flex flex-col justify-center">
            <QuickEnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
