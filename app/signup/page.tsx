'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Loader2, Upload, ArrowRight, User, Store, ShieldCheck } from 'lucide-react';
import { toast, Toaster } from 'sonner';

const InputField = ({ label, name, type = "text", placeholder, icon: Icon, showToggle, toggle, value, onChange, required = true }: any) => (
    <div className="space-y-1.5">
        <label className="text-xs font-semibold text-white/90 uppercase tracking-wider ml-1">{label} *</label>
        <div className="relative group">
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all font-medium"
                placeholder={placeholder}
            />
            {showToggle && (
                <button
                    type="button"
                    onClick={toggle}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
                >
                    {showToggle ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
            )}
        </div>
    </div>
);

export default function SignupPage() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [showTransPassword, setShowTransPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        trans_password: '',
        confirmTransPassword: '',
        invitation_code: '',
        shop_name: '',
        cert_type: 'id_card',
    });

    const [files, setFiles] = useState<{ cert_front: File | null; cert_back: File | null }>({
        cert_front: null,
        cert_back: null,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFiles({ ...files, [e.target.name]: e.target.files[0] });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            return toast.error("Passwords don't match");
        }
        if (formData.trans_password !== formData.confirmTransPassword) {
            return toast.error("Transaction passwords don't match");
        }

        setLoading(true);

        try {
            const data = new FormData();
            Object.entries(formData).forEach(([key, value]) => {
                if (!key.includes('confirm')) { // simplistic way to exclude confirm fields
                    data.append(key, value);
                }
            });

            if (files.cert_front) data.append('cert_front', files.cert_front);
            if (files.cert_back) data.append('cert_back', files.cert_back);

            const res = await fetch('https://e-smart-seller-backend.vercel.app/api/auth/register', {
                method: 'POST',
                body: data,
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.message || 'Registration failed');
            }

            toast.success('Registration Successful! Redirecting...');

            setTimeout(() => {
                router.push('/login');
            }, 1500);

        } catch (err: any) {
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#8B5CF6] relative overflow-y-auto py-10 custom-scrollbar">
            <Toaster position="top-center" />

            {/* Background Shapes */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-purple-400/20 blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-400/20 blur-[120px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-2xl relative z-10 px-4"
            >
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-10 shadow-2xl">
                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-bold text-white mb-2">Create Seller Account</h1>
                        <p className="text-white/70">Join us and start selling today</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">

                        {/* Personal Info Section */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2">
                                <User className="text-white/80" size={20} />
                                <h3 className="text-lg font-semibold text-white">Personal Info</h3>
                            </div>

                            <InputField label="Your Name" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} />
                            <InputField label="Your Email" name="email" type="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <InputField
                                    label="Password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    showToggle={showPassword}
                                    toggle={() => setShowPassword(!showPassword)}
                                    value={formData.password}
                                    onChange={handleChange}
                                />
                                <InputField
                                    label="Repeat Password"
                                    name="confirmPassword"
                                    type="password"
                                    placeholder="••••••••"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <InputField
                                    label="Transaction Password"
                                    name="trans_password"
                                    type={showTransPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    showToggle={showTransPassword}
                                    toggle={() => setShowTransPassword(!showTransPassword)}
                                    value={formData.trans_password}
                                    onChange={handleChange}
                                />
                                <InputField
                                    label="Repeat Trans Password"
                                    name="confirmTransPassword"
                                    type="password"
                                    placeholder="••••••••"
                                    value={formData.confirmTransPassword}
                                    onChange={handleChange}
                                />
                            </div>

                            <InputField label="Invitation Code" name="invitation_code" placeholder="Required code from Admin" required={true} value={formData.invitation_code} onChange={handleChange} />
                        </div>

                        {/* Basic Info Section */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2 mt-6">
                                <Store className="text-white/80" size={20} />
                                <h3 className="text-lg font-semibold text-white">Basic Info</h3>
                            </div>

                            <InputField label="Shop Name" name="shop_name" placeholder="My Awesome Store" value={formData.shop_name} onChange={handleChange} />

                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-white/90 uppercase tracking-wider ml-1">Certificates Type *</label>
                                <select
                                    name="cert_type"
                                    value={formData.cert_type}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-white/30 transition-all font-medium cursor-pointer"
                                >
                                    <option value="id_card" className="text-gray-900">ID Card</option>
                                    <option value="passport" className="text-gray-900">Passport</option>
                                    <option value="driving_license" className="text-gray-900">Driving License</option>
                                </select>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-white/90 uppercase tracking-wider ml-1">Certificates Front *</label>
                                    <div className="relative">
                                        <input
                                            type="file"
                                            name="cert_front"
                                            onChange={handleFileChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/10 text-white/80 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-white file:text-purple-700 hover:file:bg-gray-100 cursor-pointer"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-white/90 uppercase tracking-wider ml-1">Certificates Back *</label>
                                    <div className="relative">
                                        <input
                                            type="file"
                                            name="cert_back"
                                            onChange={handleFileChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/10 text-white/80 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-white file:text-purple-700 hover:file:bg-gray-100 cursor-pointer"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-white text-[#8B5CF6] font-bold text-lg rounded-xl hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-[#8B5CF6] shadow-lg hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-8"
                        >
                            {loading ? (
                                <Loader2 className="animate-spin" />
                            ) : (
                                <>
                                    Sign me up <ArrowRight size={20} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 text-center text-white/80 text-sm">
                        Already have an account?{' '}
                        <Link href="/login" className="text-white font-semibold hover:underline">
                            Log in
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
