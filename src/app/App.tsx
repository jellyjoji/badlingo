import { Hero } from "./components/hero";
import { WhatIsBadLingo } from "./components/what-is-badlingo";
import { WhatYouLearn } from "./components/what-you-learn";
import { WhyBadLingo } from "./components/why-badlingo";
import { AdultDisclaimer } from "./components/adult-disclaimer";
import { FinalCTA } from "./components/final-cta";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950">
      <Hero />
      <WhatIsBadLingo />
      <WhatYouLearn />
      <WhyBadLingo />
      <AdultDisclaimer />
      <FinalCTA />
    </div>
  );
}
