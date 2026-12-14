import ContactSection from '@/components/contactsection';
import DevToolbox from '@/components/DevToolbox';
import FeaturedProducts from '@/components/FeaturedProducts';
import Showcase from '@/components/showcase';
import Welcome from '@/components/welcome';
import WhyChooseMe from '@/components/whychooseme';

export default function Home() {
  return (
    <>
      <Welcome />
      <WhyChooseMe />
      <FeaturedProducts />
      <Showcase />
      <DevToolbox />
      <ContactSection />
    </>
  );
}
