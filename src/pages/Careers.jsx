import React from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';
import { Briefcase } from 'lucide-react';

const Careers = () => {
    return (
        <Layout>
            <section className="py-20 bg-slate-50">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Join Our Team</h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-12">
                        Build the future with us. We are always looking for talented individuals who are passionate about technology.
                    </p>

                    <div className="max-w-4xl mx-auto text-left">
                        <div className="bg-white rounded-xl shadow-lg border border-slate-100 p-8 mb-6 flex flex-col md:flex-row items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">Senior React Developer</h3>
                                <div className="flex items-center space-x-4 text-slate-500 text-sm">
                                    <span className="flex items-center"><Briefcase className="w-4 h-4 mr-1" /> Full Time</span>
                                    <span>•</span>
                                    <span>Tiruvallur / Remote</span>
                                </div>
                            </div>
                            <div className="mt-4 md:mt-0">
                                <Button to="/contact" variant="outline">Apply Now</Button>
                            </div>
                        </div>

                        <div className="bg-white rounded-xl shadow-lg border border-slate-100 p-8 mb-6 flex flex-col md:flex-row items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">Flutter Developer</h3>
                                <div className="flex items-center space-x-4 text-slate-500 text-sm">
                                    <span className="flex items-center"><Briefcase className="w-4 h-4 mr-1" /> Full Time</span>
                                    <span>•</span>
                                    <span>Tiruvallur</span>
                                </div>
                            </div>
                            <div className="mt-4 md:mt-0">
                                <Button to="/contact" variant="outline">Apply Now</Button>
                            </div>
                        </div>

                        <div className="bg-white rounded-xl shadow-lg border border-slate-100 p-8 mb-6 flex flex-col md:flex-row items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">UI/UX Designer</h3>
                                <div className="flex items-center space-x-4 text-slate-500 text-sm">
                                    <span className="flex items-center"><Briefcase className="w-4 h-4 mr-1" /> Contract</span>
                                    <span>•</span>
                                    <span>Remote</span>
                                </div>
                            </div>
                            <div className="mt-4 md:mt-0">
                                <Button to="/contact" variant="outline">Apply Now</Button>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12">
                        <p className="text-slate-600">Don't see a role that fits? Send your resume to <span className="font-semibold text-secondary">hr@burjtechconsultancy.com</span></p>
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default Careers;
