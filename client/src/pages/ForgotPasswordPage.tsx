import { Link } from 'react-router-dom';
const ForgotPasswordPage = () => <div className="page container"><div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 text-center"><h1 className="text-2xl font-semibold text-white">Password reset</h1><p className="mt-3 text-white/65">Password reset is not configured for this store yet. Please contact support or return to sign in.</p><Link to="/login" className="mt-6 inline-block rounded-lg bg-[#acff9f] px-5 py-3 font-semibold text-black">Back to sign in</Link></div></div>;
export default ForgotPasswordPage;
