import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authRegister } from '../api/endpoints';
import { APIError } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useGame } from '../context/GameContext';

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { refreshStats } = useGame();
  const navigate = useNavigate();

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const { token, player } = await authRegister(username, email, password);
      login(token, player);
      await refreshStats();
      navigate('/');
    } catch (err) {
      setError(err instanceof APIError ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-shell min-h-screen">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center px-4 py-10 md:px-6">
        <div className="grid w-full gap-6 xl:grid-cols-[1fr_28rem] xl:items-center">
          <div className="rounded-[2.2rem] border p-7 md:p-8" style={{ background: 'linear-gradient(180deg, rgba(26,11,60,0.9), rgba(36,18,77,0.92))', borderColor: 'rgba(59,30,104,0.88)' }}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-text-muted">Join The Run</p>
            <h1 className="mt-3 text-5xl font-black tracking-tight text-text-primary">Build your first streak.</h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-secondary">
              You are signing up for a cleaner launch experience now: clearer progression, a stronger avatar studio, premium battle staging, and a cosmetics loop with real browse energy.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { label: 'Start free', value: '20 levels' },
                { label: 'Creator', value: 'Live' },
                { label: 'Shop loop', value: 'Active' },
              ].map((item) => (
                <div key={item.label} className="rounded-[1.2rem] border p-4" style={{ background: 'rgba(36,18,77,0.82)', borderColor: 'rgba(59,30,104,0.84)' }}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">{item.label}</p>
                  <p className="mt-2 text-xl font-black text-text-primary">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2.2rem] border p-7 shadow-card" style={{ background: 'rgba(26,11,60,0.92)', borderColor: 'rgba(59,30,104,0.88)' }}>
            <h2 className="text-2xl font-black text-text-primary">Create account</h2>
            <p className="mt-2 text-sm text-text-secondary">Step in with a name, then start customizing immediately.</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              {[
                { id: 'username', label: 'Username', type: 'text', value: username, set: setUsername, placeholder: 'ArenaReader', autoComplete: 'username' },
                { id: 'email', label: 'Email', type: 'email', value: email, set: setEmail, placeholder: 'you@example.com', autoComplete: 'email' },
                { id: 'password', label: 'Password', type: 'password', value: password, set: setPassword, placeholder: 'Min. 6 characters', autoComplete: 'new-password' },
              ].map((field) => (
                <div key={field.id}>
                  <label htmlFor={field.id} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type={field.type}
                    value={field.value}
                    onChange={(event) => field.set(event.target.value)}
                    className="input"
                    placeholder={field.placeholder}
                    required
                    autoComplete={field.autoComplete}
                    autoFocus={field.id === 'username'}
                  />
                </div>
              ))}

              {error && (
                <div role="alert" className="flex items-start gap-2 rounded-xl border px-3.5 py-3 text-sm" style={{ background: 'rgba(251,113,133,0.12)', borderColor: 'rgba(251,113,133,0.22)', color: '#FDA4AF' }}>
                  <span className="font-medium">{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-1 w-full rounded-xl py-3 text-sm font-bold text-white transition-all duration-150 disabled:opacity-60 active:scale-[0.98]"
                style={{
                  background: 'linear-gradient(135deg, #A855F7 0%, #22D3EE 100%)',
                  boxShadow: '0 10px 24px rgba(168,85,247,0.24)',
                }}
              >
                {loading ? 'Creating account...' : 'Start Playing Free'}
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-text-secondary">
              Already have an account? <Link to="/login" className="font-semibold text-primary hover:underline">Log in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
