'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export function ContactForm({ propertyTitle = "Général" }: { propertyTitle?: string }) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, propertyTitle }),
      });
      
      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div className="pt-8 border-t border-slate-100 dark:border-slate-800">
      <h4 className="font-black text-xl mb-6">Contactez l'agence</h4>
      
      {status === 'success' && (
        <div className="p-4 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-xl text-sm font-bold mb-6 border border-emerald-200 dark:border-emerald-800">
          Votre message a été envoyé avec succès ! L'agent vous répondra sous peu.
        </div>
      )}
      
      {status === 'error' && (
        <div className="p-4 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-xl text-sm font-bold mb-6 border border-red-200 dark:border-red-800">
          Une erreur est survenue lors de l'envoi. Veuillez réessayer plus tard.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input 
          type="text" 
          placeholder="Votre nom complet" 
          required
          disabled={status === 'loading'}
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          className="h-14 rounded-xl bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-base focus-visible:ring-primary"
        />
        <Input 
          type="email" 
          placeholder="Votre adresse e-mail" 
          required
          disabled={status === 'loading'}
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          className="h-14 rounded-xl bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-base focus-visible:ring-primary"
        />
        <Input 
          type="tel" 
          placeholder="Votre numéro de téléphone" 
          disabled={status === 'loading'}
          value={formData.phone}
          onChange={(e) => setFormData({...formData, phone: e.target.value})}
          className="h-14 rounded-xl bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-base focus-visible:ring-primary"
        />
        <Textarea 
          placeholder="Bonjour, je suis intéressé par ce bien..." 
          required
          disabled={status === 'loading'}
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
          className="rounded-xl bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 resize-none py-4 text-base focus-visible:ring-primary"
        />
        <Button 
          type="submit" 
          disabled={status === 'loading'}
          className="w-full h-14 font-bold text-lg rounded-xl shadow-lg shadow-primary/30 transition-transform active:scale-95 mt-2"
        >
          {status === 'loading' ? 'Envoi en cours...' : 'Envoyer le message'}
        </Button>
      </form>
    </div>
  );
}
