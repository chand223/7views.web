import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { base44 } from '@/api/base44Client';
import { User, Mail, Phone, Edit2, Save, LogOut } from 'lucide-react';
import AnimatedCard from '@/components/ui/AnimatedCard';
import { createPageUrl } from '@/utils';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ phone: '' });

  useEffect(() => {
    const fetchUser = async () => {
      const currentUser = await base44.auth.me();
      setUser(currentUser);
      setEditData({ phone: currentUser.phone || '' });
      setIsLoading(false);
    };
    fetchUser();
  }, []);

  const handleSave = async () => {
    await base44.auth.updateMe({ phone: editData.phone });
    setUser({ ...user, phone: editData.phone });
    setIsEditing(false);
    toast.success("Profile updated successfully!");
  };

  const handleLogout = () => {
    base44.auth.logout(createPageUrl('Login'));
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-12 px-4 md:px-6">
        <div className="max-w-2xl mx-auto space-y-8">
          <Skeleton className="h-32 w-32 rounded-full mx-auto" />
          <Skeleton className="h-64 w-full rounded-3xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-12 px-4 md:px-6">
      <div className="max-w-2xl mx-auto">
        {/* Profile Header */}
        <AnimatedCard>
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <Avatar className="w-32 h-32 mx-auto mb-6 border-4 border-white shadow-2xl shadow-gray-200/50">
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white text-4xl font-bold">
                  {getInitials(user?.full_name)}
                </AvatarFallback>
              </Avatar>
            </motion.div>
            <h1 className="text-3xl font-bold text-gray-800">{user?.full_name || 'User'}</h1>
            <p className="text-gray-500 mt-1">{user?.email}</p>
          </div>
        </AnimatedCard>

        <div className="space-y-6">
          {/* Account Details */}
          <AnimatedCard delay={0.1}>
            <Card className="border-0 shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden">
              <CardHeader className="border-b border-gray-100 p-6 flex flex-row items-center justify-between">
                <CardTitle className="text-lg font-semibold text-gray-800">Account Details</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditing(!isEditing)}
                  className="rounded-xl border-gray-200"
                >
                  {isEditing ? 'Cancel' : <><Edit2 className="w-4 h-4 mr-2" /> Edit</>}
                </Button>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <Label className="text-gray-500 text-sm">Full Name</Label>
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <User className="w-5 h-5 text-orange-500" />
                    </div>
                    <span className="text-gray-800 font-medium">{user?.full_name || 'Not set'}</span>
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label className="text-gray-500 text-sm">Email Address</Label>
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <Mail className="w-5 h-5 text-orange-500" />
                    </div>
                    <span className="text-gray-800 font-medium">{user?.email}</span>
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label className="text-gray-500 text-sm">Phone Number</Label>
                  {isEditing ? (
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-400" />
                      <Input
                        value={editData.phone}
                        onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                        placeholder="Enter your phone number"
                        className="pl-12 h-14 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl bg-white"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                      <div className="p-2 bg-orange-100 rounded-lg">
                        <Phone className="w-5 h-5 text-orange-500" />
                      </div>
                      <span className="text-gray-800 font-medium">{user?.phone || 'Not set'}</span>
                    </div>
                  )}
                </div>

                {isEditing && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Button
                      onClick={handleSave}
                      className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-500/30"
                    >
                      <Save className="w-5 h-5 mr-2" />
                      Save Changes
                    </Button>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </AnimatedCard>

          {/* Account Status */}
          <AnimatedCard delay={0.2}>
            <Card className="border-0 shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-800 font-medium">Account Status</p>
                    <p className="text-sm text-gray-500">Your account is active</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-green-600 font-medium">Active</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimatedCard>

          {/* Logout */}
          <AnimatedCard delay={0.3}>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full h-14 border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 rounded-xl text-lg font-medium"
            >
              <LogOut className="w-5 h-5 mr-2" />
              Log Out
            </Button>
          </AnimatedCard>
        </div>
      </div>
    </div>
  );
}