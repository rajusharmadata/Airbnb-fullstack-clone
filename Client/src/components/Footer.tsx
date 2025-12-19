import React from 'react';
const Footer = () => {
    return (
        <footer className="bg-gray-100 border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Support */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Support</h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><a href="#" className="hover:text-gray-900">Help Center</a></li>
                            <li><a href="#" className="hover:text-gray-900">Safety Information</a></li>
                            <li><a href="#" className="hover:text-gray-900">Cancellation Options</a></li>
                        </ul>
                    </div>

                    {/* Community */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Community</h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><a href="#" className="hover:text-gray-900">Airbnb Adventures</a></li>
                            <li><a href="#" className="hover:text-gray-900">Forum</a></li>
                            <li><a href="#" className="hover:text-gray-900">Blog</a></li>
                        </ul>
                    </div>

                    {/* Hosting */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">Hosting</h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><a href="#" className="hover:text-gray-900">How to Host</a></li>
                            <li><a href="#" className="hover:text-gray-900">Responsible Hosting</a></li>
                            <li><a href="#" className="hover:text-gray-900">Community Center</a></li>
                        </ul>
                    </div>

                    {/* About */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-4">About</h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><a href="#" className="hover:text-gray-900">About Us</a></li>
                            <li><a href="#" className="hover:text-gray-900">Careers</a></li>
                            <li><a href="#" className="hover:text-gray-900">Press</a></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-gray-300 pt-8 flex flex-col sm:flex-row justify-between items-center">
                    <p className="text-gray-600 text-sm">© 2024 Airbnb Clone. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 sm:mt-0">
                        <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Privacy</a>
                        <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Terms</a>
                        <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Sitemap</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;