'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/app-store';
import { t, isRTL } from '@/i18n';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { BarChart3, Eye, EyeOff, Mail, Lock, User, Building2, Phone } from 'lucide-react';
import { toast } from 'sonner';

interface LoginPageProps {
  isRegister?: boolean;
}

export function LoginPage({ isRegister = false }: LoginPageProps) {
  const { language, setUser, setToken, navigate } = useAppStore();
  const rtl = isRTL(language);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [registerMode, setRegisterMode] = useState(isRegister);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    company: '',
    role: 'trader',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (registerMode) {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        const data = await res.json();

        if (!res.ok) {
          toast.error(data.error || t(language, 'error'));
          return;
        }

        setUser(data.user);
        setToken(data.token);
        toast.success(t(language, 'success'));
        navigate('dashboard');
      } else {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: form.email, password: form.password }),
        });
        const data = await res.json();

        if (!res.ok) {
          toast.error(data.error || t(language, 'error'));
          return;
        }

        setUser(data.user);
        setToken(data.token);
        toast.success(t(language, 'success'));
        navigate('dashboard');
      }
    } catch {
      toast.error(t(language, 'error'));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-[calc(100vh-120px)] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center mx-auto mb-4 shadow-lg">
              <BarChart3 className="h-8 w-8 text-navy" />
            </div>
            <h1 className="text-2xl font-bold text-navy dark:text-white">
              {registerMode ? t(language, 'register') : t(language, 'login')}
            </h1>
            <p className="text-muted-foreground mt-2 text-sm">
              {registerMode
                ? (language === 'ar' ? 'أنشئ حسابك الجديد' : 'Create your new account')
                : (language === 'ar' ? 'مرحبًا بك مرة أخرى' : 'Welcome back')}
            </p>
          </div>

          <Card className="border-0 shadow-xl">
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {registerMode && (
                  <div className="space-y-2">
                    <Label htmlFor="name">{t(language, 'name')}</Label>
                    <div className="relative">
                      <User className="absolute top-1/2 -translate-y-1/2 start-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="name"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder={language === 'ar' ? 'أدخل اسمك' : 'Enter your name'}
                        className="ps-10"
                        required
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email">{t(language, 'email')}</Label>
                  <div className="relative">
                    <Mail className="absolute top-1/2 -translate-y-1/2 start-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
                      className="ps-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">{t(language, 'password')}</Label>
                  <div className="relative">
                    <Lock className="absolute top-1/2 -translate-y-1/2 start-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={(e) => handleChange('password', e.target.value)}
                      placeholder={language === 'ar' ? 'أدخل كلمة المرور' : 'Enter your password'}
                      className="ps-10 pe-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute top-1/2 -translate-y-1/2 end-3 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {registerMode && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="phone">{t(language, 'phone')}</Label>
                      <div className="relative">
                        <Phone className="absolute top-1/2 -translate-y-1/2 start-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="phone"
                          value={form.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          placeholder={language === 'ar' ? 'رقم الهاتف' : 'Phone number'}
                          className="ps-10"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">{t(language, 'company')}</Label>
                      <div className="relative">
                        <Building2 className="absolute top-1/2 -translate-y-1/2 start-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="company"
                          value={form.company}
                          onChange={(e) => handleChange('company', e.target.value)}
                          placeholder={language === 'ar' ? 'اسم الشركة' : 'Company name'}
                          className="ps-10"
                        />
                      </div>
                    </div>
                  </>
                )}

                <Button
                  type="submit"
                  className="btn-gold w-full text-navy font-bold py-3"
                  disabled={loading}
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 border-2 border-navy/30 border-t-navy rounded-full animate-spin" />
                      {t(language, 'loading')}
                    </div>
                  ) : (
                    registerMode ? t(language, 'register') : t(language, 'login')
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  {registerMode
                    ? (language === 'ar' ? 'لديك حساب بالفعل؟' : 'Already have an account?')
                    : (language === 'ar' ? 'ليس لديك حساب؟' : "Don't have an account?")}
                  <button
                    onClick={() => setRegisterMode(!registerMode)}
                    className="text-gold hover:text-gold-dark font-medium ms-1"
                  >
                    {registerMode ? t(language, 'login') : t(language, 'register')}
                  </button>
                </p>
              </div>

              {/* Demo credentials */}
              {!registerMode && (
                <div className="mt-4 p-3 rounded-lg bg-muted text-xs">
                  <p className="font-semibold text-foreground mb-1">
                    {language === 'ar' ? 'بيانات تجريبية:' : 'Demo credentials:'}
                  </p>
                  <p className="text-muted-foreground">
                    Email: ahmed@pricesmart.com<br />
                    Password: trader123
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
