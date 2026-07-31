import { X } from 'lucide-react';
import PhotoCredit from './PhotoCredit';

interface Props {
  image: string | null;
  credit?: string;
  onClose: () => void;
}

export default function Lightbox({ image, credit, onClose }: Props) {
  if (!image) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-3 bg-white/20 text-white rounded-full hover:bg-white/40 transition-all"
      >
        <X className="w-6 h-6" />
      </button>
      <div className="relative max-w-full max-h-[90vh]">
        <img src={image} alt="Expanded view" className="max-w-full max-h-[90vh] rounded-2xl object-contain shadow-2xl" />
        {credit && <PhotoCredit credit={credit} className="!bottom-4 !right-4" />}
      </div>
    </div>
  );
}
