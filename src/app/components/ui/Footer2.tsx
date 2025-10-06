import { Facebook, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';

const Footer2 = () => {
    return (
        <footer className="bg-gradient-to-l to-[#00573F] from-green-900 text-gray-300 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-4 gap-6">

                {/* Company Info */}
                <div className="md:col-span-1">
                    <div className="flex items-center mb-4">
                        <img src="/logo.png" alt="Bizvaarta Logo"
                            className="h-16 w-auto mr-2" />
                    </div>
                    <p className="text-sm text-gray-100">
                        The ultimate **WhatsApp marketing platform** to engage, convert, and retain customers with ease.
                    </p>
                    <div className="flex space-x-4 mt-4">
                        {/* Social Icons - Hover Green */}
                        <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
                            <Twitter className="w-5 h-5" />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
                            <Linkedin className="w-5 h-5" />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
                            <Facebook className="w-5 h-5" />
                        </a>
                    </div>
                </div>

                {/* Navigation Links */}
                {/* <div className="md:col-span-1">
                    <h4 className="font-semibold text-gray-100 mb-4">Product</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link to="/features" className="hover:text-green-500 transition-colors">Features</Link></li>
                        <li><Link to="/pricing" className="hover:text-green-500 transition-colors">Pricing</Link></li>
                        <li><Link to="/demo" className="hover:text-green-500 transition-colors">Request a Demo</Link></li>
                    </ul>
                </div> */}

                {/* Resources */}
                <div className="md:col-span-1">
                    <h4 className="font-semibold text-gray-100 mb-4">Resources</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/blog" className="hover:text-green-500 transition-colors">Blog</Link></li>
                        <li><Link href="/instructions" className="hover:text-green-500 transition-colors">Instructions</Link></li>
                        <li><Link href="/reach-us" className="hover:text-green-500 transition-colors">Reach Us</Link></li>
                    </ul>
                </div>

                {/* Support & Legal */}
                <div className="md:col-span-1">
                    <h4 className="font-semibold text-gray-100 mb-4">Company</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/about" className="hover:text-green-500 transition-colors">About Us</Link></li>
                        <li><Link href="/contact" className="hover:text-green-500 transition-colors">Contact Us</Link></li>
                        <li><Link href="/terms" className="hover:text-green-500 transition-colors">Terms of Service</Link></li>
                        <li><Link href="/privacy" className="hover:text-green-500 transition-colors">Privacy Policy</Link></li>
                    </ul>
                </div>
            </div>

            {/* Copyright */}
            <div className="mt-8 pt-6 border-t border-green-900 text-center">
                <p className="text-sm text-white">
                    &copy; 2025 Bizvaarta. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer2;