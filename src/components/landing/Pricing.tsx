import {Button} from "@/components/ui/button";
import {SignUpButton} from "@clerk/nextjs";
import {CheckCircleIcon} from "lucide-react";

function Pricing() {
  return (
    <section className="relative py-32 px-6 overflow-hidden bg-gradient-to-b from-background via-primary/5 to-background">
      {/* Subtle grid + radial pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-20 [mask-image:radial-gradient(ellipse_75%_50%_at_50%_50%,#000_50%,transparent_85%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.1),transparent_70%)]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-primary/20 rounded-full border border-primary/20 backdrop-blur-sm mb-6">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-primary">
              Simple Pricing
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            <span className="bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
              Choose your
            </span>
            <br />
            <span className="bg-gradient-to-r from-sky-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
              AI Dental Plan
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Book appointments for free and upgrade for unlimited AI
            consultations. Perfect for ongoing dental care.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Free Plan */}
          <div className="relative group">
            <div className="relative bg-gradient-to-br from-card/90 to-card/60 backdrop-blur-xl rounded-3xl p-8 border border-border/50 hover:border-sky-400/40 transition-all duration-500 hover:shadow-2xl hover:shadow-sky-400/10">
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold">Free</h3>
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-bold">$0</span>
                    <span className="text-muted-foreground mb-1">/month</span>
                  </div>
                  <p className="text-muted-foreground">
                    Essential dental appointment booking
                  </p>
                </div>
                <SignUpButton mode="modal">
                  <Button className="w-full py-3 bg-gradient-to-r from-sky-500/20 to-teal-400/20 hover:from-sky-400/30 hover:to-emerald-400/30 text-foreground rounded-xl font-semibold transition-all duration-300">
                    Get Started Free
                  </Button>
                </SignUpButton>

                <div className="space-y-4">
                  {[
                    "Unlimited appointment booking",
                    "Find dentists in your area",
                    "Basic text chat support",
                    "Appointment reminders",
                  ].map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <CheckCircleIcon className="w-5 h-5 text-sky-400 mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* AI Basic (Featured) */}
          <div className="relative group">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
              <div className="bg-gradient-to-r from-sky-500 to-teal-400 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-md">
                Most Popular
              </div>
            </div>

            <div className="relative bg-gradient-to-br from-card/95 to-card/70 backdrop-blur-xl rounded-3xl p-8 border-2 border-sky-400/40 hover:border-sky-400/60 shadow-xl hover:shadow-sky-400/20 scale-105 transition-all duration-500">
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold">AI Basic</h3>
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-bold bg-gradient-to-r from-sky-400 to-teal-400 bg-clip-text text-transparent">
                      $9
                    </span>
                    <span className="text-muted-foreground mb-1">/month</span>
                  </div>
                  <p className="text-muted-foreground">
                    AI consultations + appointment booking
                  </p>
                </div>

                <Button className="w-full py-3 bg-gradient-to-r from-sky-500 to-emerald-400 hover:from-sky-400 hover:to-emerald-300 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                  Start AI Basic
                </Button>

                <div className="space-y-4">
                  {[
                    "Everything in Free",
                    "10 AI voice calls per month",
                    "AI dental guidance & advice",
                    "Symptom assessment",
                    "Priority support",
                    "Call history & recordings",
                  ].map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <CheckCircleIcon className="w-5 h-5 text-teal-400 mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* AI Pro */}
          <div className="relative group">
            <div className="relative bg-gradient-to-br from-card/90 to-card/60 backdrop-blur-xl rounded-3xl p-8 border border-border/50 hover:border-emerald-400/40 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-400/10">
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold">AI Pro</h3>
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-bold bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
                      $19
                    </span>
                    <span className="text-muted-foreground mb-1">/month</span>
                  </div>
                  <p className="text-muted-foreground">
                    Unlimited AI consultations
                  </p>
                </div>

                <Button
                  variant="outline"
                  className="w-full py-3 border-2 border-emerald-400/40 hover:border-emerald-400/70 hover:bg-emerald-400/10 text-foreground rounded-xl font-semibold transition-all duration-300"
                >
                  Upgrade to AI Pro
                </Button>

                <div className="space-y-4">
                  {[
                    "Everything in AI Basic",
                    "Unlimited AI voice calls",
                    "Advanced AI dental analysis",
                    "Personalized care plans",
                    "24/7 priority AI support",
                    "Detailed health reports",
                  ].map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <CheckCircleIcon className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
