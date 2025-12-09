import { motion } from 'framer-motion';
import { pageVariants } from '../animations/motionVariants';
import AnimatedCard from '../components/AnimatedCard';
import { useTheme } from '../context/ThemeContext';
import { User, Bell, Shield, Database } from 'lucide-react';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();

  const settingsSections = [
    {
      title: 'Profile Settings',
      icon: User,
      items: [
        { label: 'Full Name', value: 'John Doe', editable: true },
        { label: 'Email', value: 'john.doe@example.com', editable: true },
        { label: 'Role', value: 'Administrator', editable: false },
      ],
    },
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        { label: 'Email Notifications', value: 'Enabled', editable: true },
        { label: 'Push Notifications', value: 'Disabled', editable: true },
        { label: 'SMS Alerts', value: 'Disabled', editable: true },
      ],
    },
    {
      title: 'Security',
      icon: Shield,
      items: [
        { label: 'Two-Factor Authentication', value: 'Enabled', editable: true },
        { label: 'Password', value: '••••••••', editable: true },
        { label: 'Session Timeout', value: '30 minutes', editable: true },
      ],
    },
    {
      title: 'Data & Storage',
      icon: Database,
      items: [
        { label: 'Data Retention', value: '1 year', editable: true },
        { label: 'Backup Frequency', value: 'Daily', editable: true },
        { label: 'Storage Used', value: '2.5 GB / 10 GB', editable: false },
      ],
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
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
          Settings
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="space-y-6">
        {settingsSections.map((section, sectionIndex) => {
          const Icon = section.icon;
          return (
            <AnimatedCard key={section.title} delay={sectionIndex * 0.1}>
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-primary-100 dark:bg-primary-900 rounded-lg">
                  <Icon className="text-primary-600 dark:text-primary-400" size={24} />
                </div>
                <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                  {section.title}
                </h2>
              </div>

              <div className="space-y-4">
                {section.items.map((item, itemIndex) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: sectionIndex * 0.1 + itemIndex * 0.05 }}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-gray-800 dark:text-gray-200">
                        {item.label}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {item.value}
                      </p>
                    </div>
                    {item.editable && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 text-sm text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900 rounded-lg transition-colors"
                      >
                        Edit
                      </motion.button>
                    )}
                  </motion.div>
                ))}
              </div>
            </AnimatedCard>
          );
        })}

        {/* Theme Toggle Card */}
        <AnimatedCard delay={0.4}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-1">
                Appearance
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Switch between light and dark mode
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              {theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
            </motion.button>
          </div>
        </AnimatedCard>
      </div>
    </motion.div>
  );
};

export default Settings;

