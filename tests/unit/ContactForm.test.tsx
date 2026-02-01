import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import ContactForm from '../../src/components/ContactForm';

// Mock react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

// Mock fetch
// Mock fetch
const fetchMock = vi.spyOn(global, 'fetch');

describe('ContactForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders all form fields', () => {
    render(<ContactForm />);
    
    expect(screen.getByLabelText(/form.name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/form.email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/form.message/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /form.send/i })).toBeInTheDocument();
  });

  it('validates required fields', async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    
    const submitButton = screen.getByRole('button', { name: /form.send/i });
    await user.click(submitButton);

    expect(screen.getAllByText('form.requiredField')).toHaveLength(3);
  });

  it('validates email format', async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    
    const emailInput = screen.getByLabelText(/form.email/i);
    await user.type(emailInput, 'invalid-email');
    
    const submitButton = screen.getByRole('button', { name: /form.send/i });
    await user.click(submitButton);

    expect(screen.getByText(/form.invalidEmail/i)).toBeInTheDocument();
  });

  it('validates message length', async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    
    const messageInput = screen.getByLabelText(/form.message/i);
    await user.type(messageInput, 'short');
    
    const submitButton = screen.getByRole('button', { name: /form.send/i });
    await user.click(submitButton);

    expect(screen.getByText(/form.messageTooShort/i)).toBeInTheDocument();
  });

  it('submits the form successfully', async () => {
    const user = userEvent.setup();
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({}),
    } as Response);

    render(<ContactForm />);
    
    await user.type(screen.getByLabelText(/form.name/i), 'John Doe');
    await user.type(screen.getByLabelText(/form.email/i), 'john@example.com');
    await user.type(screen.getByLabelText(/form.message/i), 'This is a valid message.');
    
    const submitButton = screen.getByRole('button', { name: /form.send/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/form.success/i)).toBeInTheDocument();
    });

    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it('handles submission error', async () => {
    const user = userEvent.setup();
    fetchMock.mockResolvedValueOnce({
      ok: false,
      json: async () => ({ error: 'Something went wrong' }),
    } as Response);

    render(<ContactForm />);
    
    await user.type(screen.getByLabelText(/form.name/i), 'John Doe');
    await user.type(screen.getByLabelText(/form.email/i), 'john@example.com');
    await user.type(screen.getByLabelText(/form.message/i), 'This is a valid message.');
    
    const submitButton = screen.getByRole('button', { name: /form.send/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Something went wrong/i)).toBeInTheDocument();
    });
  });

  it('handles network error', async () => {
    const user = userEvent.setup();
    fetchMock.mockRejectedValueOnce(new Error('Network error'));

    render(<ContactForm />);
    
    await user.type(screen.getByLabelText(/form.name/i), 'John Doe');
    await user.type(screen.getByLabelText(/form.email/i), 'john@example.com');
    await user.type(screen.getByLabelText(/form.message/i), 'This is a valid message.');
    
    const submitButton = screen.getByRole('button', { name: /form.send/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/form.networkError/i)).toBeInTheDocument();
    });
  });


});
