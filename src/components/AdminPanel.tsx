import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Download, ChevronLeft, ChevronRight, Eye, CheckCircle, Clock, XCircle, AlertCircle } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

interface VisaApplication {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  nationality: string;
  passport_number: string;
  passport_expiry: string;
  destination_country: string;
  travel_date: string;
  return_date: string;
  purpose_of_visit: string;
  passport_document: string | null;
  status: 'submitted' | 'reviewing' | 'approved' | 'rejected';
  created_at: string;
}

interface Filters {
  search: string;
  status: string;
  country: string;
  dateFrom: string;
  dateTo: string;
}

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

const statusConfig = {
  submitted: { color: 'blue', icon: Clock, label: 'Submitted' },
  reviewing: { color: 'amber', icon: AlertCircle, label: 'Reviewing' },
  approved: { color: 'emerald', icon: CheckCircle, label: 'Approved' },
  rejected: { color: 'red', icon: XCircle, label: 'Rejected' },
};

export default function AdminPanel() {
  const [applications, setApplications] = useState<VisaApplication[]>([]);
  const [filteredApplications, setFilteredApplications] = useState<VisaApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState<VisaApplication | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Filters>({
    search: '',
    status: '',
    country: '',
    dateFrom: '',
    dateTo: '',
  });

  const itemsPerPage = 10;

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('visa_applications')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setApplications(data || []);
      applyFilters(data || []);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = (data: VisaApplication[]) => {
    let filtered = data;

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(app =>
        app.full_name.toLowerCase().includes(searchLower) ||
        app.email.toLowerCase().includes(searchLower) ||
        app.passport_number.toLowerCase().includes(searchLower)
      );
    }

    if (filters.status) {
      filtered = filtered.filter(app => app.status === filters.status);
    }

    if (filters.country) {
      filtered = filtered.filter(app =>
        app.destination_country.toLowerCase().includes(filters.country.toLowerCase())
      );
    }

    if (filters.dateFrom) {
      filtered = filtered.filter(app =>
        new Date(app.created_at) >= new Date(filters.dateFrom)
      );
    }

    if (filters.dateTo) {
      filtered = filtered.filter(app =>
        new Date(app.created_at) <= new Date(filters.dateTo)
      );
    }

    setFilteredApplications(filtered);
    setCurrentPage(1);
  };

  const handleFilterChange = (key: keyof Filters, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    applyFilters(applications);
  };

  const updateApplicationStatus = async (id: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('visa_applications')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
      fetchApplications();
      if (selectedApp?.id === id) {
        setSelectedApp({ ...selectedApp, status: newStatus as any });
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Email', 'Phone', 'Nationality', 'Destination', 'Travel Date', 'Status', 'Submitted'];
    const rows = filteredApplications.map(app => [
      app.full_name,
      app.email,
      app.phone,
      app.nationality,
      app.destination_country,
      new Date(app.travel_date).toLocaleDateString(),
      app.status,
      new Date(app.created_at).toLocaleDateString(),
    ]);

    const csv = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `visa-applications-${Date.now()}.csv`;
    a.click();
  };

  const paginatedApps = filteredApplications.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(filteredApplications.length / itemsPerPage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Visa Applications Dashboard</h1>
          <p className="text-slate-600">Manage and review all visa applications with advanced filtering and insights.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-xl shadow-sm p-6 border border-blue-100">
            <p className="text-slate-600 text-sm font-medium">Total Applications</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">{applications.length}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.05 }} className="bg-white rounded-xl shadow-sm p-6 border border-emerald-100">
            <p className="text-slate-600 text-sm font-medium">Approved</p>
            <p className="text-3xl font-bold text-emerald-600 mt-2">{applications.filter(a => a.status === 'approved').length}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="bg-white rounded-xl shadow-sm p-6 border border-amber-100">
            <p className="text-slate-600 text-sm font-medium">Under Review</p>
            <p className="text-3xl font-bold text-amber-600 mt-2">{applications.filter(a => a.status === 'reviewing').length}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="bg-white rounded-xl shadow-sm p-6 border border-red-100">
            <p className="text-slate-600 text-sm font-medium">Rejected</p>
            <p className="text-3xl font-bold text-red-600 mt-2">{applications.filter(a => a.status === 'rejected').length}</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-6 border border-blue-100 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name, email, passport..."
                value={filters.search}
                onChange={(e) => {
                  setFilters({ ...filters, search: e.target.value });
                  applyFilters(applications);
                }}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>

            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="">All Status</option>
              <option value="submitted">Submitted</option>
              <option value="reviewing">Reviewing</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>

            <input
              type="text"
              placeholder="Destination country"
              value={filters.country}
              onChange={(e) => handleFilterChange('country', e.target.value)}
              className="px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />

            <input
              type="date"
              value={filters.dateFrom}
              onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
              className="px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />

            <input
              type="date"
              value={filters.dateTo}
              onChange={(e) => handleFilterChange('dateTo', e.target.value)}
              className="px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-600">
              Showing {paginatedApps.length} of {filteredApplications.length} applications
            </p>
            <button
              onClick={exportToCSV}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-lg hover:from-blue-600 hover:to-teal-600 transition-all text-sm font-medium"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </motion.div>

        {loading ? (
          <div className="flex items-center justify-center h-96">
            <div className="text-slate-600">Loading applications...</div>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-blue-100">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200 bg-gradient-to-r from-blue-50 to-teal-50">
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Email</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Destination</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Travel Date</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Submitted</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence>
                      {paginatedApps.map((app, index) => {
                        const StatusIcon = statusConfig[app.status].icon;
                        return (
                          <motion.tr
                            key={app.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="border-b border-slate-200 hover:bg-blue-50 transition-colors"
                          >
                            <td className="px-6 py-4 text-sm text-slate-900 font-medium">{app.full_name}</td>
                            <td className="px-6 py-4 text-sm text-slate-600">{app.email}</td>
                            <td className="px-6 py-4 text-sm text-slate-600">{app.destination_country}</td>
                            <td className="px-6 py-4 text-sm text-slate-600">{new Date(app.travel_date).toLocaleDateString()}</td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <StatusIcon className={`w-4 h-4 text-${statusConfig[app.status].color}-600`} />
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold text-${statusConfig[app.status].color}-700 bg-${statusConfig[app.status].color}-100`}>
                                  {statusConfig[app.status].label}
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-600">{new Date(app.created_at).toLocaleDateString()}</td>
                            <td className="px-6 py-4 text-center">
                              <button
                                onClick={() => setSelectedApp(app)}
                                className="p-2 hover:bg-blue-100 rounded-lg transition-colors"
                              >
                                <Eye className="w-5 h-5 text-blue-600" />
                              </button>
                            </td>
                          </motion.tr>
                        );
                      })}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>

              {filteredApplications.length === 0 && (
                <div className="flex items-center justify-center h-64 text-slate-600">
                  No applications found.
                </div>
              )}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-8">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="p-2 hover:bg-blue-100 rounded-lg disabled:opacity-50 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-blue-600" />
                </button>
                <div className="flex gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-1 rounded-lg transition-all ${
                        currentPage === page
                          ? 'bg-blue-500 text-white'
                          : 'bg-white text-slate-700 border border-slate-200 hover:border-blue-500'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 hover:bg-blue-100 rounded-lg disabled:opacity-50 transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-blue-600" />
                </button>
              </div>
            )}
          </>
        )}
      </motion.div>

      <AnimatePresence>
        {selectedApp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedApp(null)}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-96 overflow-y-auto p-8 shadow-2xl"
            >
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Application Details</h2>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Full Name</p>
                  <p className="text-slate-900 font-semibold">{selectedApp.full_name}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Email</p>
                  <p className="text-slate-900 font-semibold">{selectedApp.email}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Phone</p>
                  <p className="text-slate-900 font-semibold">{selectedApp.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Nationality</p>
                  <p className="text-slate-900 font-semibold">{selectedApp.nationality}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Passport Number</p>
                  <p className="text-slate-900 font-semibold">{selectedApp.passport_number}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Passport Expiry</p>
                  <p className="text-slate-900 font-semibold">{new Date(selectedApp.passport_expiry).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Destination</p>
                  <p className="text-slate-900 font-semibold">{selectedApp.destination_country}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Travel Date</p>
                  <p className="text-slate-900 font-semibold">{new Date(selectedApp.travel_date).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Return Date</p>
                  <p className="text-slate-900 font-semibold">{new Date(selectedApp.return_date).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Purpose</p>
                  <p className="text-slate-900 font-semibold">{selectedApp.purpose_of_visit}</p>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <p className="text-sm text-slate-600 mb-4">Update Status</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {Object.entries(statusConfig).map(([status, config]) => (
                    <button
                      key={status}
                      onClick={() => updateApplicationStatus(selectedApp.id, status)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all text-sm ${
                        selectedApp.status === status
                          ? `bg-${config.color}-500 text-white`
                          : `border border-${config.color}-200 text-${config.color}-700 hover:bg-${config.color}-50`
                      }`}
                    >
                      {config.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setSelectedApp(null)}
                className="mt-6 w-full px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
