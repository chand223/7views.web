import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { base44 } from '@/api/base44Client';
import { Sun, Moon, Bell, Save, Settings as SettingsIcon } from 'lucide-react';
import AnimatedCard from '@/components/ui/AnimatedCard';

export default function Settings() {
  const [settings, setSettings] = useState({
    dark_mode: false,
    notifications_enabled: true
  });
  const [isSaving, setIsSaving] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const currentUser = await base44.auth.me();
      setUser(currentUser);
      
      const userSettings = await base44.entities.UserSettings.filter({ user_email: currentUser.email });
      if (userSettings.length > 0) {
        setSettings({
          dark_mode: userSettings[0].dark_mode || false,
          notifications_enabled: userSettings[0].notifications_enabled ?? true
        });
      }
    };
    fetchData();
  }, []);

  const handleSaveSettings = async () => {
    if (!user) return;
    
    setIsSaving(true);
    
    const existingSettings = await base44.entities.UserSettings.filter({ user_email: user.email });
    
    if (existingSettings.length > 0) {
      await base44.entities.UserSettings.update(existingSettings[0].id, {
        dark_mode: settings.dark_mode,
        notifications_enabled: settings.notifications_enabled
      });
    } else {
      await base44.entities.UserSettings.create({
        user_email: user.email,
        dark_mode: settings.dark_mode,
        notifications_enabled: settings.notifications_enabled
      });
    }
    
    toast.success("Settings saved successfully!");
    setIsSaving(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-12 px-4 md:px-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <AnimatedCard>
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-4">
              <SettingsIcon className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800">Settings</h1>
            <p className="text-gray-500 mt-2">Customize your app experience</p>
          </div>
        </AnimatedCard>

        <div className="space-y-6">
          {/* Appearance Settings */}
          <AnimatedCard delay={0.1}>
            <Card className="border-0 shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden">
              <CardHeader className="border-b border-gray-100 p-6">
                <CardTitle className="text-lg font-semibold text-gray-800">Appearance</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl transition-colors ${settings.dark_mode ? 'bg-gray-800' : 'bg-orange-100'}`}>
                      {settings.dark_mode ? (
                        <Moon className="w-6 h-6 text-orange-400" />
                      ) : (
                        <Sun className="w-6 h-6 text-orange-500" />
                      )}
                    </div>
                    <div>
                      <Label className="text-gray-800 font-medium">Dark Mode</Label>
                      <p className="text-sm text-gray-500">Switch between light and dark themes</p>
                    </div>
                  </div>
                  <Switch
                    checked={settings.dark_mode}
                    onCheckedChange={(checked) => setSettings({ ...settings, dark_mode: checked })}
                    className="data-[state=checked]:bg-blue-600"
                  />
                </div>

                {/* Theme Preview */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-6 p-6 rounded-2xl transition-colors ${
                    settings.dark_mode ? 'bg-gray-900' : 'bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-xl ${settings.dark_mode ? 'bg-gray-700' : 'bg-white'}`} />
                    <div className="space-y-1">
                      <div className={`h-3 w-24 rounded ${settings.dark_mode ? 'bg-gray-700' : 'bg-gray-300'}`} />
                      <div className={`h-2 w-16 rounded ${settings.dark_mode ? 'bg-gray-800' : 'bg-gray-200'}`} />
                    </div>
                  </div>
                  <p className={`text-sm ${settings.dark_mode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Preview: {settings.dark_mode ? 'Dark' : 'Light'} theme
                  </p>
                </motion.div>
              </CardContent>
            </Card>
          </AnimatedCard>

          {/* Notification Settings */}
          <AnimatedCard delay={0.2}>
            <Card className="border-0 shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden">
              <CardHeader className="border-b border-gray-100 p-6">
                <CardTitle className="text-lg font-semibold text-gray-800">Notifications</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl transition-colors ${settings.notifications_enabled ? 'bg-green-100' : 'bg-gray-100'}`}>
                      <Bell className={`w-6 h-6 ${settings.notifications_enabled ? 'text-green-500' : 'text-gray-400'}`} />
                    </div>
                    <div>
                      <Label className="text-gray-800 font-medium">Push Notifications</Label>
                      <p className="text-sm text-gray-500">Receive updates about your appointments</p>
                    </div>
                  </div>
                  <Switch
                    checked={settings.notifications_enabled}
                    onCheckedChange={(checked) => setSettings({ ...settings, notifications_enabled: checked })}
                    className="data-[state=checked]:bg-blue-600"
                  />
                </div>
              </CardContent>
            </Card>
          </AnimatedCard>

          {/* Save Button */}
          <AnimatedCard delay={0.3}>
            <Button
              onClick={handleSaveSettings}
              disabled={isSaving}
              className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/40 text-lg font-medium"
            >
              {isSaving ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                />
              ) : (
                <>
                  <Save className="w-5 h-5 mr-2" />
                  Save Settings
                </>
              )}
            </Button>
          </AnimatedCard>
        </div>
      </div>
    </div>
  );
}