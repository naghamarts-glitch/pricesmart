'use client';

import { useState, useEffect } from 'react';
import { useAppStore } from '@/store/app-store';
import { t, isRTL } from '@/i18n';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import {
  User, Mail, Phone, Building2, Edit3, Save, X, Shield,
} from 'lucide-react';
import { toast } from 'sonner';

export function ProfilePage() {
  const { language, user, setUser, token, navigate } = useAppStore();
  const rtl = isRTL(language);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    company: '',
  });

  useEffect(() => {
    if (user) {
      const timeout = setTimeout(() => {
        setForm({
          name: user.name,
          phone: user.phone || '',
          company: user.company || '',
        });
      }, 0);
      return () => clearTimeout(timeout);
    }
  }, [user]);

  const handleSave = async () => {
    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || t(language, 'error'));
        return;
      }

      setUser(data);
      setEditing(false);
      toast.success(t(language, 'success'));
    } catch {
      toast.error(t(language, 'error'));
    }
  };

  if (!user) {
    return (
      <div className="p-6 text-center py-20">
        <User className="h-16 w-16 text-muted-foreground/20 mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">{t(language, 'login')}</h2>
        <Button className="btn-gold text-navy" onClick={() => navigate('login')}>
          {t(language, 'login')}
        </Button>
      </div>
    );
  }

  const roleLabels: Record<string, { ar: string; en: string }> = {
    admin: { ar: 'مدير', en: 'Admin' },
    supplier: { ar: 'مورد', en: 'Supplier' },
    trader: { ar: 'تاجر', en: 'Trader' },
  };

  const roleColors: Record<string, string> = {
    admin: 'bg-red-500/10 text-red-500',
    supplier: 'bg-blue-500/10 text-blue-500',
    trader: 'bg-gold/10 text-gold',
  };

  return (
    <div className="p-4 sm:p-6 max-w-[800px] mx-auto">
      <h1 className="text-2xl font-bold text-navy dark:text-white mb-6 flex items-center gap-2">
        <User className="h-6 w-6 text-gold" />
        {t(language, 'profile_title')}
      </h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="border-0 shadow-lg overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-navy to-navy-light p-6 text-white">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16 border-2 border-gold">
                <AvatarFallback className="bg-gold text-navy text-xl font-bold">
                  {user.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-xl font-bold">{user.name}</h2>
                <p className="text-white/70 text-sm">{user.email}</p>
                <Badge className={`mt-2 ${roleColors[user.role] || 'bg-muted'}`}>
                  <Shield className="h-3 w-3 me-1" />
                  {language === 'ar' ? roleLabels[user.role]?.ar : roleLabels[user.role]?.en}
                </Badge>
              </div>
            </div>
          </div>

          <CardContent className="p-6">
            {editing ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">{t(language, 'name')}</Label>
                  <div className="relative">
                    <User className="absolute top-1/2 -translate-y-1/2 start-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="ps-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">{t(language, 'phone')}</Label>
                  <div className="relative">
                    <Phone className="absolute top-1/2 -translate-y-1/2 start-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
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
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="ps-10"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <Button className="btn-gold text-navy font-bold" onClick={handleSave}>
                    <Save className="h-4 w-4 me-2" />
                    {t(language, 'profile_save_changes')}
                  </Button>
                  <Button variant="outline" onClick={() => setEditing(false)}>
                    <X className="h-4 w-4 me-2" />
                    {t(language, 'cancel')}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid gap-4">
                  {[
                    { icon: User, label: t(language, 'name'), value: user.name },
                    { icon: Mail, label: t(language, 'email'), value: user.email },
                    { icon: Phone, label: t(language, 'phone'), value: user.phone || '-' },
                    { icon: Building2, label: t(language, 'company'), value: user.company || '-' },
                    { icon: Shield, label: t(language, 'profile_role'), value: language === 'ar' ? roleLabels[user.role]?.ar : roleLabels[user.role]?.en },
                  ].map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                        <Icon className="h-5 w-5 text-gold flex-shrink-0" />
                        <div>
                          <div className="text-xs text-muted-foreground">{item.label}</div>
                          <div className="text-sm font-medium">{item.value}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <Button
                  className="btn-gold text-navy font-bold w-full"
                  onClick={() => setEditing(true)}
                >
                  <Edit3 className="h-4 w-4 me-2" />
                  {t(language, 'profile_edit')}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
