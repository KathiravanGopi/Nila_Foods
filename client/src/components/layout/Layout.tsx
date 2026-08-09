import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Modal from '../common/Modal';
import Topography from '../styles/Topography';

const Layout = () => {
  return (
    <div
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: '#080b0a',
        overflow: 'hidden',
      }}
    >
      {/* Full-site Topography Background */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100vh',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      >
        <Topography
          lowColor="#ffffff"
          midColor="#acff9f"
          highColor="#FFFFFF"
          speed={0.35}
          morphAmount={3}
          morphSpeed={0.05}
          bands={2}
          thickness={0.01}
          scale={2}
          pixelSize={1}
          glow={0.5}
          colorMode="elevation"
          contrast={3}
          brightness={1}
          fillBands={false}
          opacity={1}
          grain
          grainIntensity={0.05}
          mouseInteraction
          mouseRadius={0.3}
          mouseStrength={0.4}
        />
      </div>

      {/* Everything stays above the background */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          minHeight: '100vh',
        }}
      >
        <Header />

        <main>
          <Outlet />
        </main>

        <Footer />
      </div>

      <Modal />
    </div>
  );
};

export default Layout;