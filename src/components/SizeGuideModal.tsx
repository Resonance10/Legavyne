import { AnimatePresence, motion } from 'framer-motion';
import { Ruler, X } from 'lucide-react';
import { useEffect } from 'react';
import { useStore } from '../context/StoreContext';

const SIZE_ROWS = [
  { size: 'XS', bust: '34"', waist: '28"', hip: '37"', length: '44"' },
  { size: 'S', bust: '36"', waist: '30"', hip: '39"', length: '44.5"' },
  { size: 'M', bust: '38"', waist: '32"', hip: '41"', length: '45"' },
  { size: 'L', bust: '40"', waist: '34"', hip: '43"', length: '45.5"' },
  { size: 'XL', bust: '42"', waist: '36"', hip: '45"', length: '46"' },
  { size: 'XXL', bust: '44"', waist: '38"', hip: '47"', length: '46"' },
];

export function SizeGuideModal() {
  const { isSizeGuideOpen, setSizeGuideOpen } = useStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSizeGuideOpen) setSizeGuideOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSizeGuideOpen, setSizeGuideOpen]);

  return (
    <AnimatePresence>
      {isSizeGuideOpen && (
        <div className="fixed inset-0 z-[85] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Size Guide">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSizeGuideOpen(false)}
            className="fixed inset-0 bg-[#1A1718]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="relative z-10 w-full max-w-xl bg-[#FCF9F8] rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#1A1718]/12"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#1A1718]/10">
              <div className="flex items-center gap-2.5">
                <Ruler size={18} className="text-[#9E5657]" />
                <h3 className="font-serif text-2xl">Legavyne Garment Measurements</h3>
              </div>
              <button
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Close size guide"
                className="w-8 h-8 rounded-full hover:bg-[#F5ECEB] flex items-center justify-center cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <p className="text-xs text-[#6E6061] mt-4 mb-5 leading-relaxed">
              Measurements represent ready garment sizing in inches. For relaxed everyday comfort on
              straight kurtis, choose your standard size; if between sizes, size up.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-[#1A1718]/10 bg-white">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F5ECEB] font-mono uppercase text-[10px] tracking-[0.16em] text-[#6E6061]">
                  <tr>
                    <th className="py-3 px-4">Size</th>
                    <th className="py-3 px-4">Bust</th>
                    <th className="py-3 px-4">Waist</th>
                    <th className="py-3 px-4">Hip</th>
                    <th className="py-3 px-4">Kurta Length</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A1718]/8 font-mono">
                  {SIZE_ROWS.map((r) => (
                    <tr key={r.size} className="hover:bg-[#FCF9F8]/70">
                      <td className="py-2.5 px-4 font-semibold text-[#1A1718]">{r.size}</td>
                      <td className="py-2.5 px-4 text-[#6E6061]">{r.bust}</td>
                      <td className="py-2.5 px-4 text-[#6E6061]">{r.waist}</td>
                      <td className="py-2.5 px-4 text-[#6E6061]">{r.hip}</td>
                      <td className="py-2.5 px-4 text-[#6E6061]">{r.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
