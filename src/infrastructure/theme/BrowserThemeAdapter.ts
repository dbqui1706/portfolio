import type { IThemeService } from '../../core/ports/portfolioPorts';
import type { ThemeMode } from '../../core/types/portfolio';

const STORAGE_KEY = 'architect-portfolio-theme';

/**
 * Browser DOM & localStorage adapter for theme persistence.
 * Defaults to warm Apple light mode ('light') unless the user explicitly chose 'dark'.
 */
export class BrowserThemeAdapter implements IThemeService {
  private mode: ThemeMode;

  constructor(defaultMode: ThemeMode = 'light') {
    this.mode = this.readInitialTheme(defaultMode);
    this.applyToDocument(this.mode);
  }

  private readInitialTheme(fallback: ThemeMode): ThemeMode {
    if (typeof window === 'undefined') return fallback;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch {
      // Storage may be unavailable in restricted contexts
    }
    return fallback;
  }

  private applyToDocument(mode: ThemeMode): void {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('dark', mode === 'dark');
    document.documentElement.dataset.theme = mode;
  }

  getTheme(): ThemeMode {
    return this.mode;
  }

  setTheme(mode: ThemeMode): void {
    this.mode = mode;
    this.applyToDocument(mode);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, mode);
      } catch {
        // Ignore storage write errors
      }
    }
  }

  toggle(): ThemeMode {
    const next: ThemeMode = this.mode === 'light' ? 'dark' : 'light';
    this.setTheme(next);
    return next;
  }
}
