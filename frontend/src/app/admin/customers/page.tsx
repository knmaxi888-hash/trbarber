'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Search, CalendarDays, DollarSign, Scissors } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { api, formatDate, formatCurrency } from '@/lib/utils';
import { Customer } from '@/types';

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.customers.list(search || undefined)
      .then((data) => setCustomers(data.customers))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [search]);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-heading text-4xl tracking-wider text-light">CLIENTES</h1>
        <p className="text-light/40 text-sm mt-1">{customers.length} clientes registrados</p>
      </motion.div>

      <div className="relative max-w-md">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-light/30" />
        <Input
          placeholder="Buscar por nombre o apellido..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-11"
        />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-48 rounded-2xl bg-dark-card border border-white/5 animate-pulse" />
          ))}
        </div>
      ) : customers.length === 0 ? (
        <div className="text-center py-20">
          <Users size={48} className="text-light/10 mx-auto mb-4" />
          <p className="text-light/40">No hay clientes registrados</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {customers.map((customer, index) => {
            const totalSpent = customer.appointments
              ?.filter((a) => a.status === 'COMPLETED')
              .reduce((sum, a) => sum + (a.price || 0), 0) || 0;
            const visits = customer.appointments?.length || 0;
            const lastVisit = customer.appointments?.[0]?.date;

            return (
              <motion.div
                key={customer.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card className="hover:border-brand/20 transition-all duration-300">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center flex-shrink-0">
                        <span className="font-heading text-lg text-brand">
                          {customer.name[0]}{customer.lastName[0]}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-light truncate">
                          {customer.name} {customer.lastName}
                        </h3>
                        {customer.phone && (
                          <p className="text-xs text-light/40 mt-0.5">{customer.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-3">
                      <div className="text-center p-2 rounded-xl bg-white/3">
                        <p className="text-lg font-heading text-light">{visits}</p>
                        <p className="text-[10px] text-light/30 uppercase">Visitas</p>
                      </div>
                      <div className="text-center p-2 rounded-xl bg-white/3">
                        <p className="text-lg font-heading text-brand">{formatCurrency(totalSpent)}</p>
                        <p className="text-[10px] text-light/30 uppercase">Gastó</p>
                      </div>
                      <div className="text-center p-2 rounded-xl bg-white/3">
                        <p className="text-xs font-medium text-light">
                          {lastVisit ? formatDate(lastVisit) : '-'}
                        </p>
                        <p className="text-[10px] text-light/30 uppercase">Última</p>
                      </div>
                    </div>

                    {customer.appointments && customer.appointments.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-white/5">
                        <p className="text-xs text-light/30 mb-2">Barbero más visitado</p>
                        <div className="flex items-center gap-2">
                          <Scissors size={12} className="text-brand/50" />
                          <span className="text-xs text-light/60">
                            {[...new Set(customer.appointments.map((a) => `${a.barber.name} ${a.barber.lastName}`))].join(', ')}
                          </span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
