import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('opens the hospital dashboard after login', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /log in/i }));
  expect(screen.getByText(/gestión de pacientes/i)).toBeInTheDocument();
  expect(screen.getByText(/prototipo react \+ angular/i)).toBeInTheDocument();
});
