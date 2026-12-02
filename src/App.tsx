import { BrowserRouter } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Portfolio } from './pages/Portfolio';
import { portfolioData } from './data/portfolio';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen w-full bg-white text-[#0E0E24] flex flex-col antialiased selection:bg-[#EDE8FC] selection:text-[#5420C9]">
        <Navbar
          monogram={portfolioData.personal.monogram}
          name={`${portfolioData.personal.firstName} ${portfolioData.personal.lastName}`}
          navItems={portfolioData.navigation}
          resumeUrl={portfolioData.personal.resumeUrl}
        />

        <main className="flex-1 w-full">
          <Portfolio />
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
