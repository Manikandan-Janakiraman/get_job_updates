import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setIsSubmitted(true);
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: ''
            });
        }, 800);
    };

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Header Hero Section */}
            <div className="bg-gradient-to-r from-blue-900 to-indigo-800 text-white py-16 px-4 text-center">
                <h1 className="text-4xl font-extrabold mb-3">Contact Us</h1>
                <p className="text-blue-100 max-w-xl mx-auto text-lg">
                    Have questions? We're here to help. Send us a message and our team will get back to you shortly.
                </p>
            </div>

            {/* Grid Container */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 px-4 py-12">
                {/* Left Side: Form */}
                <div className="lg:col-span-7 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                    {isSubmitted ? (
                        <div className="h-full flex flex-col items-center justify-center text-center py-12">
                            <CheckCircle size={60} className="text-emerald-500 mb-4 animate-bounce" />
                            <h2 className="text-2xl font-bold text-slate-800 mb-2">Thank You!</h2>
                            <p className="text-slate-600 max-w-md">
                                Your message has been sent successfully. We will review your inquiry and contact you as soon as possible.
                            </p>
                            <button 
                                onClick={() => setIsSubmitted(false)}
                                className="mt-6 bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded-xl font-medium transition duration-200"
                            >
                                Send Another Message
                            </button>
                        </div>
                    ) : (
                        <>
                            <h2 className="text-2xl font-bold text-slate-800 mb-6">Send us a Message</h2>
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
                                        <input 
                                            type="text" 
                                            id="name" 
                                            name="name" 
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="block w-full border border-slate-200 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition" 
                                            placeholder="Your Name" 
                                            required 
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
                                        <input 
                                            type="email" 
                                            id="email" 
                                            name="email" 
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="block w-full border border-slate-200 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition" 
                                            placeholder="Your Email" 
                                            required 
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-1">Mobile Number</label>
                                        <input 
                                            type="tel" 
                                            id="phone" 
                                            name="phone" 
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="block w-full border border-slate-200 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition" 
                                            placeholder="Your Phone Number" 
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="subject" className="block text-sm font-semibold text-slate-700 mb-1">Subject</label>
                                        <input 
                                            type="text" 
                                            id="subject" 
                                            name="subject" 
                                            value={formData.subject}
                                            onChange={handleChange}
                                            className="block w-full border border-slate-200 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition" 
                                            placeholder="Message Topic" 
                                            required 
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-1">Message</label>
                                    <textarea 
                                        id="message" 
                                        name="message" 
                                        rows="5" 
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="block w-full border border-slate-200 rounded-xl shadow-sm p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition" 
                                        placeholder="Type your message here..." 
                                        required
                                    ></textarea>
                                </div>
                                <button 
                                    type="submit" 
                                    className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 px-6 rounded-xl font-semibold flex items-center justify-center gap-2 transition duration-300 shadow-lg shadow-blue-200 cursor-pointer"
                                >
                                    <Send size={18} />
                                    Send Message
                                </button>
                            </form>
                        </>
                    )}
                </div>

                {/* Right Side: Contact Info */}
                <div className="lg:col-span-5 bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-6">Contact Info</h2>
                        <p className="text-slate-500 mb-8 leading-relaxed">
                            Feel free to reach out via phone, email, or by visiting our office. We are dedicated to providing the best support.
                        </p>
                        
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-blue-50 rounded-xl text-blue-700 flex-shrink-0">
                                    <MapPin size={22} />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-800">Our Address</h4>
                                    <p className="text-slate-600 mt-1 text-sm leading-relaxed">
                                        100 Feet Ring Road, BTM Layout,<br />
                                        Bengaluru, Karnataka 560076
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-blue-50 rounded-xl text-blue-700 flex-shrink-0">
                                    <Mail size={22} />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-800">Email Address</h4>
                                    <p className="text-slate-600 mt-1 text-sm">
                                        <a href="mailto:support@getjobupdates.com" className="hover:underline hover:text-blue-700">
                                            support@getjobupdates.com
                                        </a>
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-blue-50 rounded-xl text-blue-700 flex-shrink-0">
                                    <Phone size={22} />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-800">Mobile Number</h4>
                                    <p className="text-slate-600 mt-1 text-sm">
                                        <a href="tel:+919876543210" className="hover:underline hover:text-blue-700">
                                            +91 98765 43210
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-8 border-t border-slate-100">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                                <Clock size={18} />
                            </div>
                            <div>
                                <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">Office Hours</span>
                                <span className="text-sm text-slate-600 font-medium">Mon - Fri: 9:00 AM - 6:00 PM</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Google Map Section */}
            <div className="max-w-6xl mx-auto px-4 pb-16">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <h3 className="text-lg font-bold text-slate-800 mb-4 px-2">Find Us on Google Maps</h3>
                    <div className="rounded-xl overflow-hidden h-96 relative">
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9676648172535!2d77.592023!3d12.973305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1672c3ca44e1%3A0xadbe99b4a4506c13!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1672531111111!5m2!1sen!2sin" 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            allowFullScreen="" 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Office Location Map"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;