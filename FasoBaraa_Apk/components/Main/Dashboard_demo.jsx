"use client"
import { motion } from 'framer-motion';
import {
  Bell,
  Bookmark,
  Briefcase,
  Calendar,
  CheckCircle,
  ChevronRight,
  Clock,
  FileText,
  LogOut,
  Mail,
  MapPin,
  Plus,
  Search,
  TrendingUp,
  User,
  XCircle
} from 'lucide-react';
import { useState } from 'react';

export const CandidateDashboard = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  // Données mockées
  const stats = {
    applications: 12,
    saved: 8,
    notifications: 5
  };

  const applications = [
    { id: 1, position: 'Développeur Full Stack', company: 'TechBF Solutions', date: '2025-10-05', status: 'shortlisted', location: 'Ouagadougou' },
    { id: 2, position: 'Chef de Projet Digital', company: 'Orange Burkina', date: '2025-10-03', status: 'in_progress', location: 'Ouagadougou' },
    { id: 3, position: 'Data Analyst', company: 'SONABEL', date: '2025-10-01', status: 'received', location: 'Bobo-Dioulasso' },
    { id: 4, position: 'Marketing Manager', company: 'Coris Bank', date: '2025-09-28', status: 'rejected', location: 'Ouagadougou' },
  ];

  const recommendedJobs = [
    { id: 1, title: 'Développeur Mobile', company: 'StartupBF', location: 'Ouagadougou', type: 'CDI', salary: '400K - 600K FCFA' },
    { id: 2, title: 'UX/UI Designer', company: 'Digital Hub', location: 'Ouagadougou', type: 'CDD', salary: '350K - 500K FCFA' },
    { id: 3, title: 'DevOps Engineer', company: 'CloudTech', location: 'Remote', type: 'CDI', salary: '500K - 800K FCFA' },
    { id: 4, title: 'Business Analyst', company: 'BF Consulting', location: 'Ouagadougou', type: 'Stage', salary: '150K - 200K FCFA' },
  ];

  const notifications = [
    { id: 1, type: 'status', message: 'Votre candidature chez TechBF Solutions a été présélectionnée', time: '2h' },
    { id: 2, type: 'match', message: '3 nouvelles offres correspondent à votre profil', time: '5h' },
    { id: 3, type: 'reminder', message: 'Complétez votre profil pour augmenter vos chances (85%)', time: '1j' },
  ];

  const getStatusBadge = (status) => {
    const statuses = {
      received: { label: 'Reçue', color: 'bg-blue-100 text-blue-700', icon: Mail },
      in_progress: { label: 'En cours', color: 'bg-orange-100 text-orange-700', icon: Clock },
      shortlisted: { label: 'Présélectionnée', color: 'bg-green-100 text-green-700', icon: CheckCircle },
      rejected: { label: 'Refusée', color: 'bg-red-100 text-red-700', icon: XCircle }
    };
    const { label, color, icon: Icon } = statuses[status];
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${color}`}>
        <Icon className="w-3 h-3" />
        {label}
      </span>
    );
  };

  const filteredApplications = activeFilter === 'all' 
    ? applications 
    : applications.filter(app => app.status === activeFilter);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-orange-500 rounded-lg flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-green-600 to-orange-600 bg-clip-text text-transparent">
                JobBF
              </span>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher des offres..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex items-center gap-6">
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition">Accueil</a>
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition">Offres</a>
              <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition">Profil</a>
              <button className="relative p-2 text-gray-600 hover:text-green-600 transition">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full"></span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition">
                <LogOut className="w-4 h-4" />
                <span className="hidden lg:inline">Déconnexion</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bienvenue, Abdoul ! 👋</h1>
          <p className="text-gray-600">Voici un aperçu de vos activités de recherche d'emploi</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Candidatures en cours</p>
                <p className="text-3xl font-bold text-gray-900">{stats.applications}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-green-600">
              <TrendingUp className="w-4 h-4 mr-1" />
              +3 cette semaine
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Offres sauvegardées</p>
                <p className="text-3xl font-bold text-gray-900">{stats.saved}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Bookmark className="w-6 h-6 text-orange-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-orange-600">
              <Plus className="w-4 h-4 mr-1" />
              2 nouvelles aujourd'hui
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Notifications</p>
                <p className="text-3xl font-bold text-gray-900">{stats.notifications}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Bell className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
                <span className="text-sm font-medium text-gray-700">85%</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Profil complété</p>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-r from-green-500 to-orange-500 rounded-xl p-6 mb-8 text-white"
        >
          <h2 className="text-xl font-bold mb-4">Actions rapides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-lg p-4 text-left transition flex items-center gap-3">
              <FileText className="w-5 h-5" />
              <span className="font-medium">Créer un CV</span>
            </button>
            <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-lg p-4 text-left transition flex items-center gap-3">
              <Mail className="w-5 h-5" />
              <span className="font-medium">Nouvelle lettre</span>
            </button>
            <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-lg p-4 text-left transition flex items-center gap-3">
              <User className="w-5 h-5" />
              <span className="font-medium">Mettre à jour profil</span>
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Applications Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Mes candidatures</h2>
                <div className="flex gap-2">
                  {[
                    { key: 'all', label: 'Tout' },
                    { key: 'in_progress', label: 'En cours' },
                    { key: 'shortlisted', label: 'Présélectionnées' },
                  ].map((filter) => (
                    <button
                      key={filter.key}
                      onClick={() => setActiveFilter(filter.key)}
                      className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                        activeFilter === filter.key
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {filteredApplications.map((app, index) => (
                  <motion.div
                    key={app.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border border-gray-200 rounded-lg p-4 hover:border-green-300 hover:shadow-md transition"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{app.position}</h3>
                        <p className="text-gray-600 text-sm mb-2">{app.company}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {app.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {app.date}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        {getStatusBadge(app.status)}
                        <button className="text-green-600 hover:text-green-700 text-sm font-medium flex items-center gap-1">
                          Détails
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Notifications Section */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-4">Notifications</h2>
              <div className="space-y-4">
                {notifications.map((notif, index) => (
                  <motion.div
                    key={notif.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="flex gap-3 p-3 rounded-lg hover:bg-gray-50 transition cursor-pointer"
                  >
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      notif.type === 'status' ? 'bg-green-500' :
                      notif.type === 'match' ? 'bg-blue-500' : 'bg-orange-500'
                    }`}></div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-700">{notif.message}</p>
                      <p className="text-xs text-gray-500 mt-1">Il y a {notif.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <button className="w-full mt-4 text-green-600 hover:text-green-700 text-sm font-medium">
                Voir toutes les notifications
              </button>
            </motion.div>
          </div>
        </div>

        {/* Recommended Jobs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-8 bg-white rounded-xl shadow-sm border border-gray-100 p-6"
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6">Offres recommandées pour vous</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {recommendedJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="border border-gray-200 rounded-lg p-4 hover:border-green-300 hover:shadow-lg transition"
              >
                <div className="mb-3">
                  <h3 className="font-semibold text-gray-900 mb-1">{job.title}</h3>
                  <p className="text-sm text-gray-600">{job.company}</p>
                </div>
                <div className="space-y-2 mb-4">
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {job.location}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">{job.type}</span>
                  </div>
                  <p className="text-xs font-medium text-gray-700">{job.salary}</p>
                </div>
                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg text-sm font-medium transition">
                  Postuler
                </button>
              </motion.div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <button className="bg-gradient-to-r from-green-600 to-orange-600 hover:from-green-700 hover:to-orange-700 text-white px-8 py-3 rounded-lg font-medium transition inline-flex items-center gap-2">
              Chercher plus d'offres
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-sm">© 2025 JobBF. Tous droits réservés.</p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-600 hover:text-green-600 text-sm transition">FAQ</a>
              <a href="#" className="text-gray-600 hover:text-green-600 text-sm transition">Support</a>
              <a href="#" className="text-gray-600 hover:text-green-600 text-sm transition">Politique de confidentialité</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CandidateDashboard;