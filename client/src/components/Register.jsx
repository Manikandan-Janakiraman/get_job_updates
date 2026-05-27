import { useEffect, useState } from 'react';

const RegisterModal = ({ isOpen, mode, signupType, onClose, onSwitchMode }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setName('');
      setEmail('');
      setPassword('');
      setRemember(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const isLogin = mode === 'login';
  const title = isLogin ? 'Login to Get Job Updates' : 'Create a Free Get Job Updates Account';
  const subtitle = isLogin
    ? 'Enter your credentials to continue.'
    : 'Register as a candidate or employer to get started.';

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isLogin) {
      console.log('Login request', { email, password, remember });
    } else {
      console.log('Signup request', { name, email, password, signupType });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-[28px] bg-white shadow-2xl ring-1 ring-slate-200">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
            <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
          </div>
          <button
            type="button"
            className="text-slate-400 transition hover:text-slate-700"
            onClick={onClose}
            aria-label="Close auth modal"
          >
            ×
          </button>
        </div>

        <form className="px-6 py-6" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="grid grid-cols-2 gap-3 mb-5">
              <button
                type="button"
                className={`rounded-2xl py-3 text-sm font-medium transition ${signupType === 'candidate' ? 'bg-green-600 text-white' : 'border border-slate-200 text-slate-600'}`}
                onClick={() => onSwitchMode('signup', 'candidate')}
              >
                Candidate
              </button>
              <button
                type="button"
                className={`rounded-2xl py-3 text-sm font-medium transition ${signupType === 'employer' ? 'bg-slate-900 text-white' : 'border border-slate-200 text-slate-600'}`}
                onClick={() => onSwitchMode('signup', 'employer')}
              >
                Employer
              </button>
            </div>
          )}

          {!isLogin && (
            <div className="mb-4">
              <label className="mb-2 block text-sm font-medium text-slate-700">Full Name</label>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                type="text"
                placeholder="John Doe"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white"
                required
              />
            </div>
          )}

          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-slate-700">Email Address</label>
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white"
              required
            />
          </div>

          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              placeholder="********"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white"
              required
            />
          </div>

          {isLogin && (
            <div className="mb-4 flex items-center justify-between text-sm text-slate-600">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600"
                />
                Remember me
              </label>
              <button type="button" className="text-blue-600 transition hover:text-blue-800">Forgot password?</button>
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-2xl bg-blue-700 px-5 py-3 text-base font-semibold text-white transition hover:bg-blue-800"
          >
            {isLogin ? 'Log In' : 'Register'}
          </button>
        </form>

        <div className="border-t border-slate-200 px-6 py-5 text-center text-sm text-slate-500">
          {isLogin ? (
            <>
              Don't have an account?{' '}
              <button
                type="button"
                className="font-semibold text-blue-700 hover:text-blue-900"
                onClick={() => onSwitchMode('signup', 'candidate')}
              >
                Signup
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                className="font-semibold text-blue-700 hover:text-blue-900"
                onClick={() => onSwitchMode('login')}
              >
                Login
              </button>
            </>
          )}
        </div>

        <div className="border-t border-slate-200 px-6 py-5">
          <div className="text-center text-sm text-slate-500 mb-4">or continue with</div>
          <div className="grid gap-3 sm:grid-cols-2">
            <button type="button" className="rounded-2xl border border-slate-200 bg-white py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
              Log In via Facebook
            </button>
            <button type="button" className="rounded-2xl border border-slate-200 bg-white py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
              Log In via Gmail
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterModal;
