import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import GetStartedModal from '../ui/GetStartedModal';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isGetStartedModalOpen, setIsGetStartedModalOpen] = useState(false);

  const handleGetStartedClick = () => {
    setIsGetStartedModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsGetStartedModalOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header onGetStarted={handleGetStartedClick} />
      <main className="flex-grow">{children}</main>
      <Footer onGetStarted={handleGetStartedClick} />
      
      <GetStartedModal
        isOpen={isGetStartedModalOpen}
        onClose={handleCloseModal}
        serviceName="general inquiries"
      />
    </div>
  );
};

export default Layout;