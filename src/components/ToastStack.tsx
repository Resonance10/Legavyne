import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function ToastStack() {
  const { toasts } = useStore();

  return (
    <div
      className="fixed bottom-20 right-5 z-[95] flex flex-col gap-2 pointer-events-none"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#1A1718] text-[#FCF9F8] border border-[#D79D96]/40 shadow-xl text-xs"
          >
            <span className="w-4 h-4 rounded-full bg-[#D79D96] text-[#1A1718] flex items-center justify-center">
              <Check size={10} strokeWidth={3} />
            </span>
            <span>{toast.text}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
