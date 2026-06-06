import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Clock, XCircle, FileImage, UploadCloud } from 'lucide-react';
import Button from '../components/common/Button';
import FileUpload from '../components/common/FileUpload';
import { useAuth } from '../context/AuthContext';
import { uploadVerification, getVerificationStatus } from '../api/verification';

export default function Verification() {
  const [status, setStatus] = useState('pending'); // pending, under_review, verified, rejected
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [files, setFiles] = useState({ id: null, photo: null });
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const { data } = await getVerificationStatus();
        if (data.status === 'verified') navigate('/dashboard');
        setStatus(data.status);
      } catch { /* handle */ }
      finally { setLoading(false); }
    };
    fetchStatus();
  }, [navigate]);

  const handleSubmit = async () => {
    if (!files.id || !files.photo) return;
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('id', files.id);
      formData.append('photo', files.photo);
      const { data } = await uploadVerification(formData);
      setStatus(data.status);
    } catch { /* handle */ }
    finally { setSubmitting(false); }
  };

  if (loading) return <div className="p-8 text-center text-surface-500">Loading...</div>;

  const StatusCard = ({ icon: Icon, title, desc, colorClass }) => (
    <div className="text-center py-8">
      <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${colorClass}`}>
        <Icon className="w-10 h-10" />
      </div>
      <h3 className="font-heading text-2xl font-bold mb-2">{title}</h3>
      <p className="text-surface-500 mb-8 max-w-sm mx-auto">{desc}</p>
      <Button onClick={() => navigate('/dashboard')} variant="secondary">Go to Dashboard</Button>
    </div>
  );

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold mb-2">Student Verification</h2>
      <p className="text-surface-500 mb-8">Verify your college identity to access all features.</p>

      {status === 'under_review' && (
        <StatusCard 
          icon={Clock} 
          title="Under Review" 
          desc="Your documents are being reviewed by our team. This usually takes 24-48 hours."
          colorClass="bg-amber-100 text-amber-500 dark:bg-amber-900/30"
        />
      )}

      {status === 'verified' && (
        <StatusCard 
          icon={ShieldCheck} 
          title="Verified" 
          desc="Your college identity has been verified successfully. Welcome to StudentHub!"
          colorClass="bg-emerald-100 text-emerald-500 dark:bg-emerald-900/30"
        />
      )}

      {status === 'rejected' && (
        <StatusCard 
          icon={XCircle} 
          title="Verification Failed" 
          desc="We couldn't verify your documents. Please upload clear, valid college ID."
          colorClass="bg-red-100 text-red-500 dark:bg-red-900/30"
        />
      )}

      {(status === 'pending' || status === 'rejected') && (
        <div className="space-y-6">
          <FileUpload 
            label="College ID Card" 
            accept="image/*,.pdf" 
            preview 
            onChange={f => setFiles(prev => ({ ...prev, id: f }))} 
          />
          <FileUpload 
            label="Recent Photograph" 
            accept="image/*" 
            preview 
            onChange={f => setFiles(prev => ({ ...prev, photo: f }))} 
          />
          
          <div className="bg-primary-50 dark:bg-primary-950/30 p-4 rounded-xl border border-primary-100 dark:border-primary-900">
            <h4 className="font-semibold text-primary-700 dark:text-primary-300 flex items-center gap-2 mb-2">
              <ShieldCheck className="w-4 h-4" /> Why do we need this?
            </h4>
            <p className="text-sm text-primary-600 dark:text-primary-400">
              StudentHub is a verified ecosystem. We need to ensure that only real college students access the platform to maintain quality and trust with recruiters.
            </p>
          </div>

          <Button 
            className="w-full" 
            onClick={handleSubmit} 
            loading={submitting}
            disabled={!files.id || !files.photo}
            icon={UploadCloud}
          >
            Submit for Verification
          </Button>
        </div>
      )}
    </div>
  );
}
