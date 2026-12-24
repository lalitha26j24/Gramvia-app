import { render, screen } from '@testing-library/react-native';

import { APP_INFO } from '@/constants/app';
import { WelcomeScreen } from '@/screens/WelcomeScreen';
import { formatAppIdentity, getSourceLabel } from '@/utils/formatting';

describe('Gramvia Phase 1 baseline', () => {
  it('renders application identity, tagline, and positioning notice', async () => {
    await render(<WelcomeScreen />);

    expect(screen.getByText(APP_INFO.name)).toBeTruthy();
    expect(screen.getByText(APP_INFO.tagline)).toBeTruthy();
    expect(screen.getByText(APP_INFO.positioning)).toBeTruthy();
  });

  it('distinguishes official information from general guidance', () => {
    expect(getSourceLabel('official')).toBe('Official Source');
    expect(getSourceLabel('guidance')).toBe('General Guidance');
  });

  it('formats app identity string consistently', () => {
    expect(formatAppIdentity('Gramvia', '1.0.0')).toBe('Gramvia v1.0.0');
  });
});
