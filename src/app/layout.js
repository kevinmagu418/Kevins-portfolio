// app/layout.tsx
import { Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/Themebutton";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins', // optional for Tailwind
  display: 'swap',
});



export const metadata = {
  title: "Kevin Portfolio",
  description: "Portfolio website for developer",
  icons: {
    icon: "/magudark_logo.png", 
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      
      <body className={`${poppins.variable} antialiased flex flex-col min-h-screen`}>
       <ThemeProvider>  
        

       <Header/>

        
        
        <main>
        {children}
        </main>
        <ThemeToggle/>
           <Footer/>
        
        </ThemeProvider>
      </body>
    </html>
  );
}
