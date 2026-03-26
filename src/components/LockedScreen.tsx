import React, { useState, useEffect } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';

const LockedScreen: React.FC<{ onUnlock: () => void }> = ({ onUnlock }) => {
  const [accessCode, setAccessCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => {
    // Add noindex meta tag
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);

    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Simple hash check using environment variable
    const storedHash = import.meta.env.VITE_ACCESS_CODE || '';
    
    if (accessCode === storedHash) {
      onUnlock();
    } else {
      setError('Invalid access code');
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  return (
    <div className="min-h-screen bg-alabaster flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white border border-gray-200 rounded-sm p-10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]">
          <div className="flex justify-center mb-8">
            <div className="p-3 bg-gray-100 rounded-full">
              <Lock className="w-8 h-8 text-charcoal" strokeWidth={1} />
            </div>
          </div>
          
          <h1 className="text-3xl font-serif text-charcoal text-center mb-2 tracking-tight">
            Private Portfolio
          </h1>
          <p className="text-stone text-center mb-10 text-sm font-sans">
            Enter access code to continue
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value)}
                placeholder="Access code"
                className={`w-full px-4 py-3 bg-alabaster border border-gray-200 rounded-sm text-charcoal placeholder-gray-400 focus:outline-none focus:border-charcoal focus:bg-white transition-all font-sans ${
                  isShaking ? 'animate-pulse' : ''
                }`}
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-stone hover:text-charcoal transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" strokeWidth={1} /> : <Eye className="w-5 h-5" strokeWidth={1} />}
              </button>
            </div>
            
            {error && (
              <p className="text-red-500 text-sm text-center font-sans">
                {error}
              </p>
            )}
            
            <button
              type="submit"
              className="w-full py-3 bg-charcoal text-alabaster font-sans font-medium rounded-sm hover:bg-gray-800 transition-colors duration-200 tracking-wide"
            >
              Unlock Portfolio
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LockedScreen;
