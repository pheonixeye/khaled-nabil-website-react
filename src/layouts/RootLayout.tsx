import { Outlet } from 'react-router-dom';
import { LocaleProvider } from '../contexts/LocaleContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './RootLayout.css';

export default function RootLayout() {
  return (
    <LocaleProvider>
      <div className="root-layout">
        <Navbar />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </LocaleProvider>
  );
}
