import { motion } from 'framer-motion';
import { pageVariants } from '../animations/motionVariants';
import AnimatedCard from '../components/AnimatedCard';
import { FileText, Download, Calendar, Filter } from 'lucide-react';

const Reports = () => {
  const reports = [
    {
      id: 1,
      title: 'Monthly Sales Report',
      date: '2024-01-15',
      type: 'Sales',
      status: 'Completed',
    },
    {
      id: 2,
      title: 'User Activity Report',
      date: '2024-01-14',
      type: 'Activity',
      status: 'Completed',
    },
    {
      id: 3,
      title: 'Revenue Analysis',
      date: '2024-01-13',
      type: 'Financial',
      status: 'Pending',
    },
    {
      id: 4,
      title: 'Performance Metrics',
      date: '2024-01-12',
      type: 'Performance',
      status: 'Completed',
    },
  ];

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="p-6"
    >
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
            Reports
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            View and manage your reports
          </p>
        </div>
        <div className="flex space-x-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <Filter size={18} />
            <span>Filter</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <FileText size={18} />
            <span>New Report</span>
          </motion.button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report, index) => (
          <AnimatedCard key={report.id} delay={index * 0.1}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                  {report.title}
                </h3>
                <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center space-x-1">
                    <Calendar size={16} />
                    <span>{report.date}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  report.status === 'Completed'
                    ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                    : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300'
                }`}
              >
                {report.status}
              </span>
              <div className="flex space-x-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  <Download size={18} />
                </motion.button>
              </div>
            </div>
          </AnimatedCard>
        ))}
      </div>

      {/* Empty state example */}
      {reports.length === 0 && (
        <AnimatedCard>
          <div className="text-center py-12">
            <FileText size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
              No Reports Found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Create your first report to get started
            </p>
          </div>
        </AnimatedCard>
      )}
    </motion.div>
  );
};

export default Reports;

