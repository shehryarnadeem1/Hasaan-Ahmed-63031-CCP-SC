import { motion } from 'framer-motion';
import { pageVariants, chartVariants } from '../animations/motionVariants';
import AnimatedCard from '../components/AnimatedCard';
import { analyticsAPI } from '../services/api';
import { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const Analytics = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCharts = async () => {
      try {
        const response = await analyticsAPI.getCharts();
        setChartData(response.data);
      } catch (error) {
        console.error('Error fetching charts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCharts();
  }, []);

  // Default data if API fails
  const defaultLineData = [
    { name: 'Jan', value: 4000 },
    { name: 'Feb', value: 3000 },
    { name: 'Mar', value: 5000 },
    { name: 'Apr', value: 4800 },
    { name: 'May', value: 6000 },
    { name: 'Jun', value: 5500 },
  ];

  const defaultBarData = [
    { name: 'Product A', value: 4000 },
    { name: 'Product B', value: 3000 },
    { name: 'Product C', value: 5000 },
    { name: 'Product D', value: 4800 },
  ];

  const defaultPieData = [
    { name: 'Category A', value: 400 },
    { name: 'Category B', value: 300 },
    { name: 'Category C', value: 300 },
    { name: 'Category D', value: 200 },
  ];

  const COLORS = ['#0ea5e9', '#8b5cf6', '#ec4899', '#f59e0b'];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  const lineData = chartData?.lineChart || defaultLineData;
  const barData = chartData?.barChart || defaultBarData;
  const pieData = chartData?.pieChart || defaultPieData;

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="p-6"
    >
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
          Analytics
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Detailed analytics and visualizations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Line Chart */}
        <AnimatedCard delay={0.1}>
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
            Trends Over Time
          </h2>
          <motion.div variants={chartVariants} initial="initial" animate="animate">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-700" />
                <XAxis dataKey="name" className="text-gray-600 dark:text-gray-400" />
                <YAxis className="text-gray-600 dark:text-gray-400" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#0ea5e9"
                  strokeWidth={2}
                  dot={{ fill: '#0ea5e9' }}
                  animationDuration={1000}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </AnimatedCard>

        {/* Bar Chart */}
        <AnimatedCard delay={0.2}>
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
            Comparison Chart
          </h2>
          <motion.div variants={chartVariants} initial="initial" animate="animate">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-700" />
                <XAxis dataKey="name" className="text-gray-600 dark:text-gray-400" />
                <YAxis className="text-gray-600 dark:text-gray-400" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="value" fill="#0ea5e9" animationDuration={1000} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </AnimatedCard>
      </div>

      {/* Pie Chart */}
      <AnimatedCard delay={0.3}>
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
          Distribution
        </h2>
        <motion.div variants={chartVariants} initial="initial" animate="animate">
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
                animationDuration={1000}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </AnimatedCard>
    </motion.div>
  );
};

export default Analytics;

