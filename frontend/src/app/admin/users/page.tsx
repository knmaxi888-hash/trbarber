'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { UserCog, Plus, Trash2, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { api } from '@/lib/utils';

const roleLabels: Record<string, string> = {
  ADMIN: 'Administrador',
  BARBER_GUSTAVO: 'Gustavo Romero',
  BARBER_TONY: 'Tony Romero',
};

const roleColors: Record<string, string> = {
  ADMIN: 'text-purple-400 bg-purple-400/10',
  BARBER_GUSTAVO: 'text-brand bg-brand/10',
  BARBER_TONY: 'text-sky-400 bg-sky-400/10',
};

interface UserItem {
  id: string;
  email: string;
  name: string;
  role: string;
  createdAt: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', name: '', role: 'ADMIN' });
  const [submitting, setSubmitting] = useState(false);

  const loadUsers = () => {
    api.users.list()
      .then((data) => setUsers(data.users))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.users.create(form);
      setShowForm(false);
      setForm({ email: '', password: '', name: '', role: 'ADMIN' });
      loadUsers();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Eliminar este usuario?')) return;
    try {
      await api.users.delete(id);
      loadUsers();
    } catch {}
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="font-heading text-4xl tracking-wider text-light">USUARIOS</h1>
          <p className="text-light/40 text-sm mt-1">{users.length} usuarios registrados</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus size={16} className="mr-2" />
          Nuevo Usuario
        </Button>
      </motion.div>

      {/* Create Form */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-brand/20">
            <CardContent className="p-6">
              <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label className="mb-1 block text-xs">Nombre</Label>
                  <Input
                    placeholder="Nombre"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label className="mb-1 block text-xs">Email</Label>
                  <Input
                    type="email"
                    placeholder="email@trbarber.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label className="mb-1 block text-xs">Contraseña</Label>
                  <Input
                    type="password"
                    placeholder="Mínimo 6 caracteres"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label className="mb-1 block text-xs">Rol</Label>
                  <select
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className="flex h-11 w-full rounded-xl border border-white/10 bg-dark-card px-4 py-2 text-sm text-light"
                  >
                    <option value="ADMIN">Administrador</option>
                    <option value="BARBER_GUSTAVO">Gustavo Romero</option>
                    <option value="BARBER_TONY">Tony Romero</option>
                  </select>
                </div>
                <div className="flex items-end gap-2 sm:col-span-2 lg:col-span-4">
                  <Button type="submit" disabled={submitting} size="sm">
                    {submitting ? 'Creando...' : 'Crear Usuario'}
                  </Button>
                  <Button type="button" variant="ghost" size="sm" onClick={() => setShowForm(false)}>
                    Cancelar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Users List */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-20 rounded-2xl bg-dark-card border border-white/5 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {users.map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="hover:border-white/10 transition-all">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                        <UserCog size={20} className="text-light/40" />
                      </div>
                      <div>
                        <p className="font-medium text-light">{user.name}</p>
                        <p className="text-xs text-light/40">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${roleColors[user.role] || 'text-light/40 bg-white/5'}`}>
                        {roleLabels[user.role] || user.role}
                      </span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(user.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
