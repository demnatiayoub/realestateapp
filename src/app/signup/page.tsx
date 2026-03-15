'use client';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import Link from 'next/link';

export default function SignupPage() {
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    alert('Signup complete. Redirecting to login...');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-[url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=2000&q=80')] bg-cover bg-center">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"></div>
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 animate-in fade-in slide-in-from-bottom-4">
        <h2 className="mt-6 text-center text-3xl font-black text-white">
          Create an Account
        </h2>
        <p className="mt-2 text-center text-sm text-slate-200">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-white hover:underline">
            Sign in here
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 animate-in fade-in slide-in-from-bottom-8">
        <div className="bg-white dark:bg-slate-900 py-8 px-4 shadow-2xl sm:rounded-2xl sm:px-10 border border-border">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <Label htmlFor="name" className="font-bold">Full Name</Label>
              <div className="mt-1">
                <Input id="name" name="name" type="text" required className="py-6 rounded-xl bg-slate-50 dark:bg-slate-800" placeholder="John Doe" />
              </div>
            </div>

            <div>
              <Label htmlFor="email" className="font-bold">Email address</Label>
              <div className="mt-1">
                <Input id="email" name="email" type="email" required className="py-6 rounded-xl bg-slate-50 dark:bg-slate-800" placeholder="johndoe@example.com" />
              </div>
            </div>

            <div>
              <Label htmlFor="password" className="font-bold">Password</Label>
              <div className="mt-1">
                <Input id="password" name="password" type="password" required className="py-6 rounded-xl bg-slate-50 dark:bg-slate-800" placeholder="••••••••" />
              </div>
            </div>

            <div>
              <Button type="submit" className="w-full h-12 rounded-xl font-bold text-lg">
                Create Account
              </Button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200 dark:border-slate-700" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white dark:bg-slate-900 px-2 text-slate-500">
                  Or sign up with
                </span>
              </div>
            </div>

            <div className="mt-6">
              <Button variant="outline" className="w-full h-12 rounded-xl font-bold border-2">
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                </svg>
                Google
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
