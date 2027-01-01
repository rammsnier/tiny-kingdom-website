import { About } from '../sections/About'
import { Contact } from '../sections/Contact'
import { Elements } from '../sections/Elements'
import { Enemies } from '../sections/Enemies'
import { Features } from '../sections/Features'
import { Friend } from '../sections/Friend'
import { Gallery } from '../sections/Gallery'
import { Hero } from '../sections/Hero'
import { Promo } from '../sections/Promo'
import { Quest } from '../sections/Quest'
import { Story } from '../sections/Story'

export function Home() {
  return (
    <>
      <Hero />
      <Promo />
      <About />
      <Story />
      <Elements />
      <Enemies />
      <Features />
      <Friend />
      <Gallery />
      <Quest />
      <Contact />
    </>
  )
}
