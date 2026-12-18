type Mode = 'light' | 'dark';

class ThemeState {
  current = $state<Mode>('light');

  toggle() {
    this.current = this.current === 'light' ? 'dark' : 'light';
  }
}

export const theme = new ThemeState();