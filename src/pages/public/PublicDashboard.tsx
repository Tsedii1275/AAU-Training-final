import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Info, Clock, CheckCircle2, XCircle } from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";

const PublicDashboard = () => {
    const { user } = useAuth();

    const registeredTrainings = [
        {
            id: 1,
            title: "Advanced Data Science with Python",
            department: "Computer Science",
            dateApplied: "2025-01-05",
            status: "Approved",
            details: "Please complete the payment to confirm your seat."
        },
        {
            id: 2,
            title: "Strategic Leadership for Public Servants",
            department: "Public Administration",
            dateApplied: "2025-01-08",
            status: "Pending",
            details: "Your application is currently being reviewed by the department head."
        }
    ];

    const rentalRequests = [
        {
            id: 1,
            facility: "Nelson Mandela Hall",
            campus: "Main Campus",
            dateRequested: "2025-01-07",
            status: "Rejected",
            details: "The hall is already booked for the requested date. Please choose another date."
        }
    ];

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "Approved": return <CheckCircle2 className="h-4 w-4 text-green-600" />;
            case "Pending": return <Clock className="h-4 w-4 text-amber-500" />;
            case "Rejected": return <XCircle className="h-4 w-4 text-red-600" />;
            default: return <Info className="h-4 w-4 text-blue-500" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "Approved": return "bg-green-50 text-green-700 border-green-200";
            case "Pending": return "bg-amber-50 text-amber-700 border-amber-200";
            case "Rejected": return "bg-red-50 text-red-700 border-red-200";
            default: return "bg-blue-50 text-blue-700 border-blue-200";
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-16 animate-fade-in">
            <div className="border-b-4 border-aau-blue pb-6 mb-12">
                <span className="text-xs font-bold text-aau-blue uppercase tracking-widest mb-2 block">Welcome Back</span>
                <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tight">{user?.name}'s Portal</h1>
                <p className="text-gray-500 mt-2 font-medium uppercase tracking-tighter">Manage your training registrations and facility rental requests</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
                {/* Trainings Section */}
                <div className="space-y-6">
                    <div className="flex items-center gap-3 border-b-2 border-gray-100 pb-3">
                        <div className="h-2 w-2 bg-aau-blue rounded-full"></div>
                        <h2 className="text-xl font-bold text-gray-800 uppercase tracking-tight">Registered Trainings</h2>
                    </div>

                    {registeredTrainings.map((t) => (
                        <Card key={t.id} className="rounded-none border-gray-200 hover:border-aau-blue transition-colors shadow-none overflow-hidden">
                            <CardHeader className="bg-gray-50 border-b border-gray-200 py-4 flex flex-row justify-between items-center space-y-0">
                                <div>
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Applied: {t.dateApplied}</span>
                                    <span className="text-sm font-bold text-gray-700 uppercase tracking-tight">{t.department}</span>
                                </div>
                                <div className={`flex items-center gap-2 px-3 py-1 border text-[10px] font-black uppercase tracking-widest ${getStatusColor(t.status)}`}>
                                    {getStatusIcon(t.status)}
                                    {t.status}
                                </div>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-4">{t.title}</h3>
                                <div className="bg-blue-50/50 p-4 border border-blue-100 flex gap-4">
                                    <Info className="h-5 w-5 text-aau-blue shrink-0 mt-0.5" />
                                    <p className="text-sm text-gray-600 italic font-medium leading-relaxed">
                                        {t.details}
                                    </p>
                                </div>
                                <div className="mt-6 flex justify-end">
                                    <Button variant="link" className="text-aau-blue font-bold uppercase tracking-widest text-[10px] h-auto p-0 hover:underline">
                                        View Program Details
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Rentals Section */}
                <div className="space-y-6">
                    <div className="flex items-center gap-3 border-b-2 border-gray-100 pb-3">
                        <div className="h-2 w-2 bg-aau-blue rounded-full"></div>
                        <h2 className="text-xl font-bold text-gray-800 uppercase tracking-tight">Facility Rental Requests</h2>
                    </div>

                    {rentalRequests.map((r) => (
                        <Card key={r.id} className="rounded-none border-gray-200 hover:border-aau-blue transition-colors shadow-none overflow-hidden">
                            <CardHeader className="bg-gray-50 border-b border-gray-200 py-4 flex flex-row justify-between items-center space-y-0">
                                <div>
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Requested: {r.dateRequested}</span>
                                    <span className="text-sm font-bold text-gray-700 uppercase tracking-tight">{r.campus}</span>
                                </div>
                                <div className={`flex items-center gap-2 px-3 py-1 border text-[10px] font-black uppercase tracking-widest ${getStatusColor(r.status)}`}>
                                    {getStatusIcon(r.status)}
                                    {r.status}
                                </div>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-4">{r.facility}</h3>
                                <div className="bg-blue-50/50 p-4 border border-blue-100 flex gap-4">
                                    <Info className="h-5 w-5 text-aau-blue shrink-0 mt-0.5" />
                                    <p className="text-sm text-gray-600 italic font-medium leading-relaxed">
                                        {r.details}
                                    </p>
                                </div>
                                <div className="mt-6 flex justify-end">
                                    <Button variant="link" className="text-aau-blue font-bold uppercase tracking-widest text-[10px] h-auto p-0 hover:underline">
                                        View Booking Summary
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}

                    {rentalRequests.length === 0 && (
                        <div className="text-center py-20 border-2 border-dashed border-gray-200">
                            <p className="text-gray-400 uppercase tracking-widest font-bold text-xs">No rental requests found</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PublicDashboard;
