import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, Info, X, Sparkles, ShoppingBag } from 'lucide-react';

export type ToastType = 'success' | 'info' | 'warning' | 'error' | 'order-status';

export interface Toast {
  id: string;
  title: string;
  message: string;
  type: ToastType;
  duration?: number;
}

interface ToastContextType {
  toast: (title: string, message: string, type?: ToastType, duration?: number) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback((title: string, message: string, type: ToastType = 'info', duration = 5000) => {
    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newToast: Toast = { id, title, message, type, duration };
    setToasts((prev) => [...prev, newToast]);

    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  }, [removeToast]);

  const getIcon = (type: ToastType) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-amber-500" />;
      case 'order-status':
        return <Sparkles className="w-5 h-5 text-honey-gold" />;
      case 'info':
      default:
        return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getToastColors = (type: ToastType) => {
    switch (type) {
      case 'success':
        return 'bg-white border-green-100 shadow-green-100/30 text-earth-brown';
      case 'error':
        return 'bg-white border-red-100 shadow-red-100/30 text-earth-brown';
      case 'warning':
        return 'bg-white border-amber-100 shadow-amber-100/30 text-earth-brown';
      case 'order-status':
        return 'bg-[#2E1E12] border-honey-gold/30 shadow-honey-gold/10 text-cream-light';
      case 'info':
      default:
        return 'bg-white border-blue-100 shadow-blue-100/30 text-earth-brown';
    }
  };

  return (
    <ToastContext.Provider value={{ toast, removeToast }}>
      {children}
      
      {/* Toast Overlay Container */}
      <div 
        id="toast-notifications-container" 
        className="fixed top-20 right-4 sm:right-6 z-[100] flex flex-col gap-3 w-full max-w-sm pointer-events-none"
      >
        <AnimatePresence mode="popLayout">
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: -20, scale: 0.95, x: 20 }}
              animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10, transition: { duration: 0.2 } }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className={`pointer-events-auto w-full p-4.5 rounded-2xl border flex items-start gap-3.5 shadow-xl ${getToastColors(
                t.type
              )}`}
            >
              <div className="shrink-0 mt-0.5" id={`toast-icon-${t.id}`}>
                {getIcon(t.type)}
              </div>
              
              <div className="flex-1 min-w-0" id={`toast-content-${t.id}`}>
                <h5 className={`text-xs font-extrabold tracking-tight ${t.type === 'order-status' ? 'text-honey-gold' : 'text-[#4A2D16]'}`}>
                  {t.title}
                </h5>
                <p className={`text-[11px] leading-relaxed mt-0.5 ${t.type === 'order-status' ? 'text-cream-light/80' : 'text-earth-brown/70'}`}>
                  {t.message}
                </p>
              </div>

              <button
                type="button"
                onClick={() => removeToast(t.id)}
                className={`shrink-0 p-1 rounded-full hover:bg-cream/40 transition-colors cursor-pointer ${
                  t.type === 'order-status' ? 'text-cream-light/40 hover:text-white' : 'text-earth-brown/40 hover:text-earth-brown'
                }`}
                title="Close Alert"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};
