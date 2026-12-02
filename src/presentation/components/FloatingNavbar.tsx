import { Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { useAppServices } from '../../app/ServiceContext';
import type { ThemeMode } from '../../core/types/portfolio';

export interface NavItem {
  id: string;
  label: string;
}

interface FloatingNavbarProps {
  monogram: string;
  timezoneLabel: string;
  items: NavItem[];
  activeSection: string;
  sfxEnabled: boolean;
  themeMode: ThemeMode;
  onToggleSfx: () => void;
  onToggleTheme: () => void;
}

/**
 * Monochrome Apple Editorial Sticky Header + Floating Pill Navigation.
 * Keeps monogram, availability/timezone metadata, Light/Dark toggle, and SFX toggle
 * crisp and accessible on both desktop and 390px mobile without clipping or overlap.
 */
export function FloatingNavbar({
  monogram,
  timezoneLabel,
  items,
  activeSection,
  sfxEnabled,
  themeMode,
  onToggleSfx,
  onToggleTheme,
}: FloatingNavbarProps) {
  const { audioService } = useAppServices();

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bg-nav)',
        borderColor: 'var(--hairline)',
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2.5 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-3">
        {/* Top Row (Mobile) / Left + Right Anchors (Desktop) */}
        <div className="flex items-center justify-between gap-3 lg:contents">
          {/* Brand Monogram & Live Availability Indicator */}
          <a
            href="#home"
            onClick={() => audioService.play('click')}
            className="flex items-center gap-2.5 lg:order-1"
          >
            <span className="font-display text-lg font-bold tracking-tight text-[var(--ink-primary)]">
              {monogram}
            </span>
            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-[var(--hairline)] sm:inline-block"
            />
            <span className="hidden items-center gap-1.5 font-mono-tech text-[11px] text-[var(--ink-muted)] sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink-primary)]" />
              <span>Available</span>
            </span>
          </a>

          {/* Right Utility Strip: Timezone + Theme Toggle + SFX Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:order-3">
            <span className="hidden font-mono-tech text-[11px] text-[var(--ink-muted)] xl:inline-block">
              {timezoneLabel}
            </span>
            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-[var(--hairline)] xl:inline-block"
            />

            <button
              type="button"
              data-testid="theme-toggle"
              onClick={onToggleTheme}
              aria-label={themeMode === 'light' ? 'Switch to dark mode' : 'Switch to warm light mode'}
              title={themeMode === 'light' ? 'Switch to Obsidian Dark' : 'Switch to Warm Light'}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] cursor-pointer"
            >
              {themeMode === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              data-testid="sfx-toggle"
              onClick={onToggleSfx}
              aria-label={sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              title={sfxEnabled ? 'Sound Effects: On' : 'Sound Effects: Off'}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                sfxEnabled
                  ? 'border-[var(--ink-primary)]/35 bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                  : 'border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {sfxEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Center Floating Pill Nav */}
        <nav
          aria-label="Primary Navigation"
          data-testid="primary-nav"
          className="flex justify-center lg:order-2"
        >
          <div className="apple-pill-nav inline-flex max-w-full flex-nowrap items-center gap-0.5 overflow-x-auto scrollbar-none rounded-full p-1 sm:gap-1">
            {items.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => audioService.play('click')}
                  onMouseEnter={() => audioService.play('hover')}
                  className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-tight transition-all duration-200 sm:px-3.5 sm:py-1.5 sm:text-xs ${
                    isActive
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] shadow-xs'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}
