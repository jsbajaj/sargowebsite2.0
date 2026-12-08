import { useCallback, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { PlayCircle, X } from 'lucide-react';
import { useDialog } from '../hooks';

// "View our system": opens the manufacturing & delivery explainer in a lightbox.
// The file has no audio track (stripped at encode) and the player is muted as well.
const SPEED = 0.75; // played slightly slower so each step is easier to follow

export default function SystemVideo({ className = 'btn btn--line btn--lg', label = 'View our system' }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  useDialog(open, close);

  return (
    <>
      <button className={className} onClick={() => setOpen(true)} aria-haspopup="dialog">
        <PlayCircle size={18} aria-hidden="true" /> {label}
      </button>
      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div className="vbox" onClick={close} data-lenis-prevent
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.figure className="vbox__frame" role="dialog" aria-modal="true" aria-label="Our manufacturing and delivery system" onClick={e => e.stopPropagation()}
                initial={{ scale: 0.94, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.97, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}>
                <button className="vbox__close" onClick={close} aria-label="Close video" autoFocus><X size={20} /></button>
                <video src="/shopfloor/our-system.mp4" poster="/shopfloor/our-system.webp"
                  autoPlay muted playsInline controls controlsList="nodownload noplaybackrate" disablePictureInPicture
                  onLoadedMetadata={e => { e.currentTarget.defaultPlaybackRate = SPEED; e.currentTarget.playbackRate = SPEED; }}
                  onRateChange={e => { if (e.currentTarget.playbackRate !== SPEED) e.currentTarget.playbackRate = SPEED; }}
                  onVolumeChange={e => { e.currentTarget.muted = true; }} />
                <figcaption>Our system — from the first meeting to delivery at your plant.</figcaption>
              </motion.figure>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
