import Image from "next/image";
import {SignUpButton} from "@clerk/nextjs";
import {Button} from "@/components/ui/button";
import {Calendar1Icon, MicIcon, StarIcon} from "lucide-react";

const WelcomeBanner = () => {
  return (
    <section
      className="relative min-h-[90vh] sm:min-h-screen flex items-center py-20 sm:pt-16 lg:pt-28 overflow-hidden"
      style={{
        backgroundImage: `url("/pattern.svg")`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Gradient ORBS */}
      <div className="absolute top-20 left-1/4 w-48 sm:w-72 h-48 sm:h-72 rounded-full bg-gradient-to-r from-primary/30 to-primary/60 blur-3xl animate-float opacity-70"></div>
      <div className="absolute bottom-10 right-1/4 w-40 sm:w-60 h-40 sm:h-60 rounded-full bg-gradient-to-r from-primary/10 to-primary/40 blur-3xl opacity-70"></div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-10 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-primary/5 rounded-full border border-primary/20 backdrop-blur-sm">
              <div className="w-2 h-2 bg-primary rounded-full animate-ping"></div>
              <span className="text-sm sm:text-base text-primary">
                AI-Powered Dental Assistance
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
              <span className="bg-gradient-to-br from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent block">
                Your Dental
              </span>
              <span className="bg-gradient-to-r from-primary/20 to-primary/80 bg-clip-text text-transparent block">
                questions
              </span>
              <span className="bg-gradient-to-br from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent block">
                answered instantly.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light">
              Get instant, accurate answers to your dental questions powered by
              advanced AI. From symptoms to treatments, we're here to help you
              understand your oral health better — available 24/7.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <SignUpButton mode="modal">
                <Button size="lg" className="text-base sm:text-lg">
                  <MicIcon className="mr-2 size-5" /> Try voice agent
                </Button>
              </SignUpButton>
              <SignUpButton mode="modal">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base sm:text-lg"
                >
                  <Calendar1Icon className="mr-2 size-5" /> Book appointment
                </Button>
              </SignUpButton>
            </div>

            {/* Testimonials */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
              <div className="flex -space-x-3">
                {["men/32", "women/65", "men/85", "men/95", "men/89"].map(
                  (user, i) => (
                    <Image
                      key={user}
                      src={`https://randomuser.me/api/portraits/${user}.jpg`}
                      alt={`User ${i}`}
                      width={48}
                      height={48}
                      className="w-10 sm:w-12 h-10 sm:h-12 rounded-full object-cover border-2 ring-background"
                    />
                  ),
                )}
              </div>
              <div className="text-center sm:text-left space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  {[...Array(5)].map((_) => (
                    <StarIcon
                      key={_}
                      className="size-4 sm:size-5 fill-amber-300 text-amber-400"
                    />
                  ))}
                  <span className="text-sm font-bold text-foreground">
                    4.9/5
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Trusted by{" "}
                  <span className="font-semibold text-foreground">
                    1,200+ patients
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -top-4 -left-4 w-20 sm:w-24 h-20 sm:h-24 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl blur-xl"></div>
            <div className="absolute -bottom-6 -right-6 w-28 sm:w-32 h-28 sm:h-32 bg-gradient-to-br from-primary/15 to-primary/5 rounded-full blur-2xl animate-float"></div>

            <Image
              src="/hero.png"
              alt="Dentwise AI"
              width={480}
              height={480}
              className="w-[85%] sm:w-[70%] lg:w-[90%] h-auto object-contain drop-shadow-2xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeBanner;
