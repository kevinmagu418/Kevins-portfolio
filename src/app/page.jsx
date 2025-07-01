import ContactSection from "@/components/contactsection"
import DevToolbox from "@/components/DevToolbox"
import Showcase from "@/components/showcase"
import Welcome from "@/components/welcome"
import WhyChooseMe from "@/components/whychooseme"

WhyChooseMe
export default function Home(){


return(
<>
 {/* Welcome Section */}
     
        <Welcome/>
        
      

<WhyChooseMe/>
     
        <Showcase/>

       <DevToolbox/>
      
     <ContactSection/>



</>



)


}