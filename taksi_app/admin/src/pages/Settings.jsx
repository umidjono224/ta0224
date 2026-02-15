import React, { useState } from 'react';
import { Settings as SettingsIcon, Save, Bell, Lock, Globe, Database } from 'lucide-react';

function Settings() {
  const [settings, setSettings] = useState({
    appName: 'TAKSI',
    commissionRate: 15,
    minRideAmount: 25,
    maxRideDistance: 500,
    enableNotifications: true,
    enableSMS: true,
    enableEmail: true,
    maintenanceMode: false,
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    console.log('[v0] Saving settings:', settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const SettingGroup = ({ title, icon: Icon, children }) => (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
      <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
        <Icon size={20} className="text-blue-400" />
        {title}
      </h3>
      {children}
    </div>
  );

  const SettingItem = ({ label, description, children }) => (
    <div className="mb-6 last:mb-0">
      <label className="block text-sm font-medium text-white mb-2">{label}</label>
      {description && <p className="text-gray-400 text-xs mb-3">{description}</p>}
      {children}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-white flex items-center gap-2">
          <SettingsIcon size={32} className="text-gray-400" />
          Platform Settings
        </h2>
        <p className="text-gray-400 mt-2">Manage platform configuration and preferences</p>
      </div>

      {/* Success Message */}
      {saved && (
        <div className="p-4 bg-green-900/30 border border-green-700/50 rounded-lg text-green-200 flex items-center gap-2">
          <span>✓</span>
          Settings saved successfully
        </div>
      )}

      {/* General Settings */}
      <SettingGroup title="General Settings" icon={Globe}>
        <SettingItem label="Application Name" description="The name displayed throughout the platform">
          <input
            type="text"
            value={settings.appName}
            onChange={(e) => handleChange('appName', e.target.value)}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-orange-500"
          />
        </SettingItem>

        <div className="border-t border-gray-700 pt-6">
          <SettingItem label="Maintenance Mode" description="Disable platform access for maintenance">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.maintenanceMode}
                onChange={(e) => handleChange('maintenanceMode', e.target.checked)}
                className="w-5 h-5 rounded accent-orange-500"
              />
              <span className="text-gray-400">Enable maintenance mode</span>
            </label>
          </SettingItem>
        </div>
      </SettingGroup>

      {/* Pricing Settings */}
      <SettingGroup title="Pricing & Rates" icon={Database}>
        <SettingItem label="Commission Rate (%)" description="Percentage commission taken from each ride">
          <div className="flex items-center gap-4">
            <input
              type="number"
              min="0"
              max="50"
              value={settings.commissionRate}
              onChange={(e) => handleChange('commissionRate', parseInt(e.target.value))}
              className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-orange-500"
            />
            <span className="text-gray-400">%</span>
          </div>
        </SettingItem>

        <SettingItem label="Minimum Ride Amount" description="Minimum fare for a ride to be accepted">
          <div className="flex items-center gap-4">
            <input
              type="number"
              min="0"
              value={settings.minRideAmount}
              onChange={(e) => handleChange('minRideAmount', parseInt(e.target.value))}
              className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-orange-500"
            />
            <span className="text-gray-400">₩</span>
          </div>
        </SettingItem>

        <SettingItem label="Maximum Ride Distance" description="Maximum distance allowed for a single ride">
          <div className="flex items-center gap-4">
            <input
              type="number"
              min="0"
              value={settings.maxRideDistance}
              onChange={(e) => handleChange('maxRideDistance', parseInt(e.target.value))}
              className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-orange-500"
            />
            <span className="text-gray-400">km</span>
          </div>
        </SettingItem>
      </SettingGroup>

      {/* Notification Settings */}
      <SettingGroup title="Notifications" icon={Bell}>
        <SettingItem label="Email Notifications" description="Send notifications via email">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.enableEmail}
              onChange={(e) => handleChange('enableEmail', e.target.checked)}
              className="w-5 h-5 rounded accent-orange-500"
            />
            <span className="text-gray-400">Enabled</span>
          </label>
        </SettingItem>

        <SettingItem label="SMS Notifications" description="Send notifications via SMS">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.enableSMS}
              onChange={(e) => handleChange('enableSMS', e.target.checked)}
              className="w-5 h-5 rounded accent-orange-500"
            />
            <span className="text-gray-400">Enabled</span>
          </label>
        </SettingItem>

        <SettingItem label="Push Notifications" description="Send push notifications to mobile app">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.enableNotifications}
              onChange={(e) => handleChange('enableNotifications', e.target.checked)}
              className="w-5 h-5 rounded accent-orange-500"
            />
            <span className="text-gray-400">Enabled</span>
          </label>
        </SettingItem>
      </SettingGroup>

      {/* Security Settings */}
      <SettingGroup title="Security" icon={Lock}>
        <div className="space-y-4">
          <div className="p-4 bg-gray-700/30 rounded-lg">
            <p className="text-white font-medium mb-2">Change Admin Password</p>
            <button className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition text-sm font-medium">
              Update Password
            </button>
          </div>

          <div className="p-4 bg-gray-700/30 rounded-lg">
            <p className="text-white font-medium mb-2">API Keys</p>
            <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-lg transition text-sm font-medium">
              Manage API Keys
            </button>
          </div>

          <div className="p-4 bg-gray-700/30 rounded-lg">
            <p className="text-white font-medium mb-2">Session Management</p>
            <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition text-sm font-medium">
              Logout All Sessions
            </button>
          </div>
        </div>
      </SettingGroup>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold rounded-lg hover:shadow-lg transition"
        >
          <Save size={18} />
          Save Settings
        </button>
      </div>
    </div>
  );
}

export default Settings;
