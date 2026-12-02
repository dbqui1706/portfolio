import { ArrowUp } from 'lucide-react';
import { useAppServices } from '../../app/ServiceContext';

interface FooterProps {
  brandMark: string;
  fullName: string;
}

/**
 * Pure obsidian contrast footer closing the warm-light editorial rhythm.
 */
export function Footer({ brandMark, fullName }: FooterProps) {
  const { audioService } = useAppServices();

  return (
    <footer className="relative z-10 border-t border-white/12 bg-[#050505] text-[#f4f4f4]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row lg:px-10">
        <span className="font-display text-sm font-bold tracking-tight text-[#f4f4f4]">
          {brandMark}
        </span>

        <p className="text-center font-mono-tech text-xs text-[#a1a1aa]">
          © {new Date().getFullYear()} {fullName} · Backend, Cloud &amp; Systems Architecture.
        </p>

        <a
          href="#home"
          onClick={() => audioService.play('click')}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#f4f4f4] transition-colors hover:border-[#f4f4f4] hover:bg-[#f4f4f4] hover:text-[#050505]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
