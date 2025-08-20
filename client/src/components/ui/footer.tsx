const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold mb-4">Product</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-overview">Overview</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-tech-specs">Tech Specs</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-compare">Compare</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-release-notes">Release Notes</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-get-started">Get Started</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-user-guide">User Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-community">Community</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-contact-support">Contact Support</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold mb-4">Developers</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-visionos-sdk">visionOS SDK</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-documentation">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-sample-code">Sample Code</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-design-resources">Design Resources</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-about-apple">About Apple</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-careers">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-privacy-policy">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors" data-testid="link-terms-of-service">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p data-testid="text-copyright">&copy; 2024 Apple Inc. All rights reserved. Prices in Indian Rupees include applicable taxes.</p>
          <p className="mt-2 text-sm" data-testid="text-made-in-india">Made by VANSH with ❤️ for the Indian market</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
