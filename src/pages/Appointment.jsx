import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { base44 } from '@/api/base44Client';
import { User, Mail, CalendarDays, Clock, CheckCircle2, Sparkles } from 'lucide-react';
import AnimatedCard from '@/components/ui/AnimatedCard';
import { format } from 'date-fns';

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
];

export default function Appointment() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    customer_type: '',
    appointment_date: null,
    appointment_time: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.customer_type || !formData.appointment_date || !formData.appointment_time) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    const appointmentData = {
      ...formData,
      appointment_date: format(formData.appointment_date, 'yyyy-MM-dd'),
      status: 'pending'
    };

    await base44.entities.Appointment.create(appointmentData);
    
    // Send email notification
    await base44.integrations.Core.SendEmail({
      from_name: '7Views Interior Design',
      to: 'ygopichand2001@gmail.com',
      subject: `New Appointment Booking - ${formData.name}`,
      body: `
        New appointment booking received:
        
        Name: ${formData.name}
        Email: ${formData.email}
        Customer Type: ${formData.customer_type === 'new_customer' ? 'New Customer' : 'Existing Customer'}
        Date: ${format(formData.appointment_date, 'MMMM d, yyyy')}
        Time: ${formData.appointment_time}
        Notes: ${formData.notes || 'N/A'}
        
        Please confirm this appointment with the customer.
      `
    });
    
    setIsSubmitting(false);
    setIsSuccess(true);
    toast.success("Appointment booked successfully!");
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      customer_type: '',
      appointment_date: null,
      appointment_time: '',
      notes: ''
    });
    setIsSuccess(false);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center p-4">
        <AnimatedCard>
          <Card className="max-w-md w-full border-0 shadow-2xl shadow-gray-200/50 rounded-3xl overflow-hidden">
            <CardContent className="p-12 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 className="w-12 h-12 text-green-500" />
              </motion.div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Booking Confirmed!</h2>
              <p className="text-gray-500 mb-8">
                Your free consultation has been scheduled for {format(formData.appointment_date, 'MMMM d, yyyy')} at {formData.appointment_time}
              </p>
              <Button
                onClick={resetForm}
                className="h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-500/30"
              >
                Book Another Appointment
              </Button>
            </CardContent>
          </Card>
        </AnimatedCard>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-12 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <AnimatedCard>
          <div className="text-center mb-12">
            <span className="text-orange-500 font-medium tracking-widest uppercase text-sm">Book Now</span>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-4">
              Free Consultation
            </h1>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Schedule a free appointment with our expert designers and start your journey to a beautiful space
            </p>
          </div>
        </AnimatedCard>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Calendar Section */}
          <AnimatedCard delay={0.1}>
            <Card className="border-0 shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 p-6">
                <CardTitle className="text-white flex items-center gap-3">
                  <CalendarDays className="w-6 h-6" />
                  Select Date & Time
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex justify-center mb-6">
                  <Calendar
                    mode="single"
                    selected={formData.appointment_date}
                    onSelect={(date) => setFormData({ ...formData, appointment_date: date })}
                    disabled={(date) => date < new Date() || date.getDay() === 0}
                    className="rounded-xl border-0"
                  />
                </div>
                
                <div className="space-y-4">
                  <Label className="text-gray-600 font-medium flex items-center gap-2">
                    <Clock className="w-4 h-4 text-orange-500" />
                    Select Time Slot
                  </Label>
                  <div className="grid grid-cols-4 gap-2">
                    {timeSlots.map((time) => (
                      <Button
                        key={time}
                        type="button"
                        variant={formData.appointment_time === time ? "default" : "outline"}
                        className={`h-12 text-sm rounded-xl transition-all ${
                          formData.appointment_time === time
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                            : 'border-gray-200 hover:border-blue-500 hover:text-blue-600'
                        }`}
                        onClick={() => setFormData({ ...formData, appointment_time: time })}
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimatedCard>

          {/* Form Section */}
          <AnimatedCard delay={0.2}>
            <Card className="border-0 shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-orange-500 to-orange-600 p-6">
                <CardTitle className="text-white flex items-center gap-3">
                  <User className="w-6 h-6" />
                  Your Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-gray-600 font-medium">Full Name *</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-400" />
                      <Input
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your full name"
                        className="pl-11 h-12 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl bg-gray-50/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-gray-600 font-medium">Email Address *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-400" />
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Enter your email"
                        className="pl-11 h-12 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl bg-gray-50/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-gray-600 font-medium">Customer Type *</Label>
                    <Select
                      value={formData.customer_type}
                      onValueChange={(value) => setFormData({ ...formData, customer_type: value })}
                    >
                      <SelectTrigger className="h-12 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl bg-gray-50/50">
                        <SelectValue placeholder="Select customer type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new_customer">New Customer</SelectItem>
                        <SelectItem value="existing_customer">Existing Customer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-gray-600 font-medium">Additional Notes</Label>
                    <Textarea
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Tell us about your project or any special requirements..."
                      className="min-h-[100px] border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl bg-gray-50/50"
                    />
                  </div>

                  {/* Summary */}
                  {formData.appointment_date && formData.appointment_time && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-blue-50 rounded-xl border border-blue-100"
                    >
                      <p className="text-sm text-blue-600 font-medium mb-1">Appointment Summary</p>
                      <p className="text-gray-700">
                        {format(formData.appointment_date, 'EEEE, MMMM d, yyyy')} at {formData.appointment_time}
                      </p>
                    </motion.div>
                  )}

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/40 text-lg font-medium"
                  >
                    {isSubmitting ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Sparkles className="w-5 h-5" />
                      </motion.div>
                    ) : (
                      "Book Free Appointment"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </AnimatedCard>
        </div>
      </div>
    </div>
  );
}