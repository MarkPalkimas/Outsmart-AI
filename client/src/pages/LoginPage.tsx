import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authLogin } from '../api/endpoints';
import { APIError } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useGame } from '../context/GameContext';

export default function LoginPage() {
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
    setLoading(true);
    try {
      const { token, player } = await authLogin(email, password);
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
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-text-muted">Welcome Back</p>
            <h1 className="mt-3 text-5xl font-black tracking-tight text-text-primary">Return to the run.</h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-secondary">
              Jump back into the duel loop, keep the streak moving, and keep shaping a profile that looks premium across the hub, the map, and the battle stage.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { label: 'Daily duels', value: 'Live' },
                { label: 'Avatar builds', value: 'Custom' },
                { label: 'Reward loop', value: 'Tight' },
              ].map((item) => (
                <div key={item.label} className="rounded-[1.2rem] border p-4" style={{ background: 'rgba(36,18,77,0.82)', borderColor: 'rgba(59,30,104,0.84)' }}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">{item.label}</p>
                  <p className="mt-2 text-xl font-black text-text-primary">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2.2rem] border p-7 shadow-card" style={{ background: 'rgba(26,11,60,0.92)', borderColor: 'rgba(59,30,104,0.88)' }}>
            <h2 className="text-2xl font-black text-text-primary">Log in</h2>
            <p className="mt-2 text-sm text-text-secondary">Pick up where you left off.</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="input"
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  autoFocus
                />
              </div>

              <div>
                <label htmlFor="password" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="input"
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
                />
              </div>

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
                {loading ? 'Logging in...' : 'Enter The Hub'}
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-text-secondary">
              No account? <Link to="/register" className="font-semibold text-primary hover:underline">Start free</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
