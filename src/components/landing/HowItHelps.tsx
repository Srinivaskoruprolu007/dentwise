import {ArrowRightIcon, ZapIcon} from "lucide-react";
import Image from "next/image";
import {SignUpButton} from "@clerk/nextjs";
import {Button} from "@/components/ui/button";

const HowItHelps = () => {
  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12 z-10 max-w-7xl mx-auto ">
      {/* Header */}
      <div className="text-center mb-14 sm:mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-primary/20 rounded-full border border-primary/20 backdrop-blur-md mb-5 sm:mb-6">
          <ZapIcon className="size-4 text-primary animate-pulse" />
          <span className="text-sm sm:text-base font-medium text-primary">
            Simple Process
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-5 sm:mb-6 tracking-tight leading-tight">
          <span className="bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent block">
            Three steps to
          </span>
          <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent block">
            better dental health
          </span>
        </h2>

        <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl sm:max-w-3xl mx-auto leading-relaxed px-2">
          Our streamlined process makes dental care accessible, convenient, and
          stress-free for everyone.
        </p>
      </div>
      {/* Steps */}
      <div className="relative">
        {/* Connection line (desktop only) */}
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent transform -translate-y-1/2 hidden lg:block"></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-8">
          {[
            {
              num: "1",
              img: "/mic.png",
              title: "Ask Questions",
              desc: "Chat with our AI assistant about any dental concerns. Get instant answers about symptoms, treatments, and oral health tips.",
              pills: ["24/7 Available", "Instant Response"],
            },
            {
              num: "2",
              img: "/brain.png",
              title: "Get Expert Advice",
              desc: "Receive personalized recommendations based on thousands of dental cases. Our AI provides professional-grade insights.",
              pills: ["AI-Powered", "Personalized"],
            },
            {
              num: "3",
              img: "/calendar.png",
              title: "Book & Get Care",
              desc: "Schedule with verified dentists and receive comprehensive follow-up care. Track your progress seamlessly.",
              pills: ["Verified Doctors", "Follow-up Care"],
            },
          ].map((step) => (
            <div
              key={step.num}
              className="relative group bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10"
            >
              {/* Step Number */}
              <div className="absolute -top-4 left-6 sm:left-8 w-8 h-8 bg-gradient-to-r from-primary to-primary/80 rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold shadow-lg">
                {step.num}
              </div>

              {/* Icon */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 mb-5 sm:mb-6">
                <Image
                  src={step.img}
                  alt={step.title}
                  width={48}
                  height={48}
                  className="w-10 sm:w-14"
                />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-center">
                {step.title}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground text-center leading-relaxed mb-4 sm:mb-6">
                {step.desc}
              </p>

              <div className="flex flex-wrap gap-2 justify-center">
                {step.pills.map((pill) => (
                  <span
                    key={pill}
                    className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-14 sm:mt-20">
        <SignUpButton mode="modal">
          <Button size="lg" className="text-base sm:text-lg">
            <ArrowRightIcon className="mr-2 size-5" />
            Get started now
          </Button>
        </SignUpButton>
      </div>
    </section>
  );
};

export default HowItHelps;
