import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Check, User, Mail, Phone, Calendar, MapPin, FileText, Plane, Home, X } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';
import MagneticButton from './MagneticButton';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

interface Question {
  id: string;
  question: string;
  description?: string;
  placeholder: string;
  type: 'text' | 'email' | 'tel' | 'date' | 'select';
  icon: React.ElementType;
  options?: string[];
}

const questions: Question[] = [
  {
    id: 'fullName',
    question: 'Your Full Name',
    description: 'As it appears in your passport—this is the foundation of your international identity',
    placeholder: 'John David Smith',
    type: 'text',
    icon: User,
  },
  {
    id: 'email',
    question: 'Email Address',
    description: 'Your gateway to seamless communication—we\'ll keep you updated every step of your visa journey',
    placeholder: 'john@example.com',
    type: 'email',
    icon: Mail,
  },
  {
    id: 'phone',
    question: 'Phone Number',
    description: 'Connect with us instantly—include your country code for swift and reliable contact',
    placeholder: '+1 (555) 123-4567',
    type: 'tel',
    icon: Phone,
  },
  {
    id: 'nationality',
    question: 'Your Nationality',
    description: 'The country that has shaped your journey—a vital detail in your visa application',
    placeholder: 'United States',
    type: 'text',
    icon: MapPin,
  },
  {
    id: 'passportNumber',
    question: 'Passport Number',
    description: 'Your unique international credentials—transcribed precisely as it appears in your passport',
    placeholder: 'ABC123456789',
    type: 'text',
    icon: FileText,
  },
  {
    id: 'passportExpiry',
    question: 'Passport Expiry Date',
    description: 'Your document\'s validity is paramount—ensure it remains active for at least 6 months beyond your travels',
    placeholder: '',
    type: 'date',
    icon: Calendar,
  },
  {
    id: 'destinationCountry',
    question: 'Dream Destination Country',
    description: 'Where adventure awaits—tell us the country that sparks your wanderlust and ambitions',
    placeholder: 'Select or type destination',
    type: 'text',
    icon: Plane,
  },
  {
    id: 'travelDate',
    question: 'Your Departure Date',
    description: 'The beginning of your extraordinary adventure—when will your journey commence?',
    placeholder: '',
    type: 'date',
    icon: Calendar,
  },
  {
    id: 'returnDate',
    question: 'Your Return Date',
    description: 'The closing chapter of this expedition—when will you return home with unforgettable memories?',
    placeholder: '',
    type: 'date',
    icon: Home,
  },
  {
    id: 'purposeOfVisit',
    question: 'Purpose of Your Visit',
    description: 'The essence of your journey—whether it\'s discovering new cultures, advancing your career, or pursuing education',
    placeholder: 'Tourism, Business, Education...',
    type: 'text',
    icon: FileText,
  },
];

interface VisaFormProps {
  onBack: () => void;
}

export default function VisaForm({ onBack }: VisaFormProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [passportFile, setPassportFile] = useState<File | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (id: string, value: string) => {
    setAnswers({ ...answers, [id]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && (file.type === 'application/pdf' || file.type.startsWith('image/'))) {
      setPassportFile(file);
    }
  };

  const allFieldsFilled = questions.every(q => answers[q.id]?.trim()) && passportFile;

  const handleSubmit = async () => {
    if (!passportFile) {
      alert('Please upload your passport document');
      return;
    }

    if (!allFieldsFilled) {
      alert('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('visa-documents')
        .upload(`${Date.now()}-${passportFile.name}`, passportFile);

      let documentPath = null;
      if (!uploadError && uploadData) {
        documentPath = uploadData.path;
      }

      const { error: insertError } = await supabase
        .from('visa_applications')
        .insert([
          {
            full_name: answers.fullName,
            email: answers.email,
            phone: answers.phone,
            nationality: answers.nationality,
            passport_number: answers.passportNumber,
            passport_expiry: answers.passportExpiry,
            destination_country: answers.destinationCountry,
            travel_date: answers.travelDate,
            return_date: answers.returnDate,
            purpose_of_visit: answers.purposeOfVisit,
            passport_document: documentPath,
            status: 'submitted',
          },
        ]);

      if (insertError) {
        throw new Error('Failed to save application');
      }

      setIsComplete(true);
    } catch (error) {
      console.error('Submission error:', error);
      alert('Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="min-h-screen flex items-center justify-center px-6 py-24 bg-gradient-to-br from-midnight-950 via-midnight-900 to-midnight-800"
      >
        <button
          onClick={onBack}
          className="absolute top-6 left-6 p-2 rounded-full hover:bg-white/10 transition-all text-white/70 hover:text-white"
        >
          <X className="w-6 h-6" />
        </button>
        <div className="max-w-2xl w-full text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-32 h-32 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center mx-auto mb-8"
          >
            <Check className="w-16 h-16 text-white" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-display text-5xl font-bold text-white mb-4"
          >
            Your Journey Awaits
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-white/70 mb-8"
          >
            Your visa application has been masterfully submitted. Our dedicated team of visa experts will meticulously review every detail and reach out to you within 24 hours with the next exciting steps in your international adventure.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="backdrop-blur-2xl bg-gradient-to-br from-white/8 to-white/3 border border-white/15 rounded-2xl p-8"
          >
            <p className="text-white/80 font-medium mb-6">Your Travel Profile</p>
            <div className="space-y-3 text-left">
              {questions.map((q) => (
                <div key={q.id} className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-white/70 font-medium">{q.question}</span>
                  <span className="text-white font-semibold text-right">{answers[q.id] || '—'}</span>
                </div>
              ))}
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <span className="text-white/70 font-medium">Passport Document</span>
                <span className="text-emerald-400 font-semibold">{passportFile?.name ? '✓ Uploaded' : 'Pending'}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-white/60 text-sm"
          >
            <p>Application Reference: <span className="text-gold-300 font-mono">VIS-{Date.now().toString().slice(-8)}</span></p>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center px-6 py-24 bg-gradient-to-br from-midnight-950 via-midnight-900 to-midnight-800 relative"
    >
      <button
        onClick={onBack}
        className="absolute top-6 left-6 p-2 rounded-full hover:bg-white/10 transition-all text-white/70 hover:text-white"
      >
        <X className="w-6 h-6" />
      </button>
      <div className="max-w-5xl w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="font-display text-5xl font-bold text-white mb-4">
            Embark on Your Global Journey
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Share your complete travel narrative with us. Every detail you provide brings you one step closer to exploring the world's most enchanting destinations. Let's make your dreams of international adventure a stunning reality.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="backdrop-blur-2xl bg-gradient-to-br from-white/8 to-white/3 border border-white/15 rounded-3xl p-12 shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {questions.map((question, index) => (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * (index + 1) }}
                className="flex flex-col"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold-400/30 to-gold-600/20 flex items-center justify-center backdrop-blur-sm border border-gold-400/40 flex-shrink-0 mt-1">
                    <question.icon className="w-5 h-5 text-gold-300" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <label className="block font-semibold text-white mb-1">
                      {question.question}
                    </label>
                    {question.description && (
                      <p className="text-white/60 text-xs leading-relaxed">
                        {question.description}
                      </p>
                    )}
                  </div>
                </div>

                <input
                  type={question.type}
                  value={answers[question.id] || ''}
                  onChange={(e) => handleInputChange(question.id, e.target.value)}
                  placeholder={question.placeholder}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-gold-400/50 focus:border-gold-400/50 transition-all backdrop-blur-sm"
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 pt-8 border-t border-white/10"
          >
            <div className="mb-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold-400/30 to-gold-600/20 flex items-center justify-center backdrop-blur-sm border border-gold-400/40 flex-shrink-0 mt-1">
                  <FileText className="w-5 h-5 text-gold-300" />
                </div>
                <div className="flex-1">
                  <label className="block font-semibold text-white mb-1">
                    Your Passport Document
                  </label>
                  <p className="text-white/60 text-xs leading-relaxed">
                    Upload a clear copy of your passport—the cornerstone of international travel. Accepts PDF, JPG, or PNG files.
                  </p>
                </div>
              </div>

              <label className="block w-full">
                <div className="relative border-2 border-dashed border-white/20 rounded-2xl p-8 hover:border-gold-400/50 transition-all cursor-pointer hover:bg-gold-500/5">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <div className="text-center">
                    {passportFile ? (
                      <>
                        <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-3 border border-emerald-500/30">
                          <Check className="w-6 h-6 text-emerald-400" />
                        </div>
                        <p className="text-white font-semibold mb-1">{passportFile.name}</p>
                        <p className="text-white/60 text-xs">Click to select a different file</p>
                      </>
                    ) : (
                      <>
                        <FileText className="w-12 h-12 text-gold-300/40 mx-auto mb-3" />
                        <p className="text-white font-semibold mb-1">Drag your passport here or click to browse</p>
                        <p className="text-white/60 text-xs">PDF, JPG, or PNG format</p>
                      </>
                    )}
                  </div>
                </div>
              </label>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-between mt-10 pt-8 border-t border-white/10"
          >
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-6 py-3 text-white/70 hover:text-white transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Return</span>
            </button>

            <MagneticButton
              onClick={handleSubmit}
              disabled={!allFieldsFilled || isSubmitting}
              className="flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-white font-semibold rounded-full shadow-lg shadow-gold-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>{isSubmitting ? 'Processing Your Dreams...' : 'Begin Your Adventure'}</span>
              <Check className="w-5 h-5" />
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
