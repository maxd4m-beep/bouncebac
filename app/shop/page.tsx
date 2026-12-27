import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { MerchShop } from '@/components/merch-shop'
import { ShopCategoryTabs } from '@/components/shop-category-tabs'
import { QuickPlansShop } from '@/components/quick-plans-shop'
import { TrainingPlans } from '@/components/training-plans'

export const metadata: Metadata = {
  title: 'Shop — BounceBackFiTT LLC',
  description:
    'Shop ready-made $60 meal plans with protected PDF access after payment, explore personalized coaching, and browse BounceBackFiTT LLC apparel and gear.'
}

export default function ShopPage() {
  return (
    <>
      <PageHero
        eyebrow="BounceBackFiTT LLC Shop"
        title="Train with purpose. Gear up."
        description="Choose a ready-made $60 Quick Plan, explore coaching built around your goals, or browse BounceBackFiTT apparel and training gear."
      />

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 md:pb-28">
        <ShopCategoryTabs />

        <section id="training" aria-labelledby="training-heading" className="scroll-mt-28 pt-8">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Personalized coaching</p>
            <h2 id="training-heading" className="mt-3 font-heading text-3xl font-black tracking-tight text-foreground sm:text-4xl">Training & nutrition</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">Every offering is tailored to your goals, schedule, and life. Start with a free consultation, then we&apos;ll build a plan that works for you.</p>
          </div>
          <TrainingPlans />
          <p className="mt-8 text-center text-sm leading-relaxed text-muted-foreground">Pricing is tailored to your plan and goals. Book a free consultation and we&apos;ll put together the right package for you.</p>
        </section>

        <QuickPlansShop />

        <section id="merchandise" aria-labelledby="merchandise-heading" className="mt-20 scroll-mt-28 border-t border-border pt-16 md:mt-28 md:pt-20">
          <div className="mb-2">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Wear the comeback</p>
            <h2 id="merchandise-heading" className="mt-3 font-heading text-3xl font-black tracking-tight text-foreground sm:text-4xl">Clothing & accessories</h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">Browse BounceBackFiTT gear. Choose your color, add it to your cart, and check out securely.</p>
          </div>
          <MerchShop />
        </section>
      </section>
    </>
  )
}
