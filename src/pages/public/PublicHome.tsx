import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { GraduationCap, Building, ClipboardCheck, ArrowRight } from "lucide-react";

const PublicHome = () => {
    return (
        <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="bg-gray-50 border-b border-gray-200 py-20">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
                        Unified Resource & <span className="text-aau-blue">Training Facility</span> Management
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                        Welcome to the official portal for AAU training programs and facility rentals.
                        We provide seamless access to university resources for students, staff, and external partners.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Button asChild className="bg-aau-blue hover:bg-blue-800 text-white rounded-none px-8 py-6 font-bold uppercase tracking-widest text-xs">
                            <Link to="/public/trainings">View Trainings</Link>
                        </Button>
                        <Button asChild variant="outline" className="border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white rounded-none px-8 py-6 font-bold uppercase tracking-widest text-xs">
                            <Link to="/public/rentals">Explore Facilities</Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24 max-w-7xl mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-12">
                    {/* Service 1 */}
                    <div className="group">
                        <div className="h-16 w-16 bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-aau-blue transition-colors">
                            <GraduationCap className="h-8 w-8 text-aau-blue group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-tight">Professional Training</h3>
                        <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                            Explore a wide range of academic and professional development programs offered by our specialized departments and centers.
                        </p>
                        <Link to="/public/trainings" className="inline-flex items-center text-xs font-bold text-aau-blue uppercase tracking-widest hover:gap-2 transition-all">
                            Learn More <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </div>

                    {/* Service 2 */}
                    <div className="group">
                        <div className="h-16 w-16 bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-aau-blue transition-colors">
                            <Building className="h-8 w-8 text-aau-blue group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-tight">Facility Rentals</h3>
                        <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                            Rent world-class auditoriums, conference halls, laboratories, and sports facilities for your events and research projects.
                        </p>
                        <Link to="/public/rentals" className="inline-flex items-center text-xs font-bold text-aau-blue uppercase tracking-widest hover:gap-2 transition-all">
                            Browse Spaces <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </div>

                    {/* Service 3 */}
                    <div className="group">
                        <div className="h-16 w-16 bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-aau-blue transition-colors">
                            <ClipboardCheck className="h-8 w-8 text-aau-blue group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-tight">Quick Registration</h3>
                        <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                            Apply for trainings or request facility rentals through our simplified online registration process. Track your requests via your personal dashboard.
                        </p>
                        <Link to="/public/registration" className="inline-flex items-center text-xs font-bold text-aau-blue uppercase tracking-widest hover:gap-2 transition-all">
                            Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Banner */}
            <section className="bg-aau-blue py-16 text-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight mb-4 italic">"Seek Wisdom, Elevate Your Intellect"</h2>
                    <p className="text-blue-100 uppercase tracking-widest text-xs font-semibold">Serving the community since 1950</p>
                </div>
            </section>
        </div>
    );
};

export default PublicHome;
