import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the portfolio navigation', () => {
  render(<App />);
  expect(screen.getByText(/JEREMIA.EXE/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /ABOUT_ME/i })).toBeInTheDocument();
});
