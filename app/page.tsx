import Header from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { TrustBar } from "@/components/trust-bar"
import dynamic from "next/dynamic"

// Lazy load components below the fold for better performance
const NetworkSection = dynamic(() => import("@/components/network-section").then(mod => ({ default: mod.NetworkSection })), {
  loading: () => <div className="h-96 bg-muted animate-pulse rounded-lg" />,
})

const TradingFlowSection = dynamic(() => import("@/components/trading-flow-section").then(mod => ({ default: mod.TradingFlowSection })), {
  loading: () => <div className="h-96 bg-muted animate-pulse rounded-lg" />,
})

const SnipingEngineSection = dynamic(() => import("@/components/sniping-engine-section").then(mod => ({ default: mod.SnipingEngineSection })), {
  loading: () => <div className="h-96 bg-muted animate-pulse rounded-lg" />,
})

const ExecutionProfiles = dynamic(() => import("@/components/execution-profiles").then(mod => ({ default: mod.ExecutionProfiles })), {
  loading: () => <div className="h-96 bg-muted animate-pulse rounded-lg" />,
})

const SecuritySection = dynamic(() => import("@/components/security-section").then(mod => ({ default: mod.SecuritySection })), {
  loading: () => <div className="h-96 bg-muted animate-pulse rounded-lg" />,
})

const FAQSection = dynamic(() => import("@/components/faq-section").then(mod => ({ default: mod.FAQSection })), {
  loading: () => <div className="h-96 bg-muted animate-pulse rounded-lg" />,
})

const ReferralSection = dynamic(() => import("@/components/referral-section").then(mod => ({ default: mod.ReferralSection })), {
  loading: () => <div className="h-96 bg-muted animate-pulse rounded-lg" />,
})

const Footer = dynamic(() => import("@/components/footer").then(mod => ({ default: mod.Footer })), {
  loading: () => <div className="h-32 bg-muted animate-pulse rounded-lg" />,
})

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main id="main-content">
        <HeroSection />
        <TrustBar />
        <NetworkSection />
        <TradingFlowSection />
        <SnipingEngineSection />
        <ExecutionProfiles />
        <SecuritySection />
        <FAQSection />
        <ReferralSection />
      </main>
      <Footer />
    </div>
  )
}
