import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  HelpCircle, Phone, Mail, MessageCircle, ChevronRight, 
  Calendar, AlertCircle, CheckCircle2, ExternalLink 
} from 'lucide-react';
import AnimatedCard from '@/components/ui/AnimatedCard';

const faqs = [
  {
    question: "How do I book an appointment?",
    answer: "You can book a free consultation by navigating to the 'Appointment' page. Select your preferred date and time, fill in your details, and submit the form. You'll receive a confirmation immediately."
  },
  {
    question: "What if my appointment booking fails?",
    answer: "If you're experiencing issues with booking, please ensure all required fields are filled correctly. If the problem persists, contact us directly via WhatsApp at 1234567890 or email us at adhfvd@gmail.com."
  },
  {
    question: "Can I reschedule my appointment?",
    answer: "Yes, you can reschedule your appointment by contacting us at least 24 hours in advance. Reach out via WhatsApp or email with your current booking details and preferred new time."
  },
  {
    question: "What services does 7Views offer?",
    answer: "We offer comprehensive interior design services including residential design, commercial spaces, kitchen & bathroom remodeling, space planning, and smart home integration."
  },
  {
    question: "Is the initial consultation really free?",
    answer: "Yes! Your first consultation is completely free. We'll discuss your vision, requirements, and provide initial design concepts without any obligation."
  }
];

export default function Support() {
  const [expandedFaq, setExpandedFaq] = useState(null);

  const openWhatsApp = () => {
    window.open('https://wa.me/1234567890', '_blank');
  };

  const openEmail = () => {
    window.location.href = 'mailto:adhfvd@gmail.com';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-12 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <AnimatedCard>
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-4">
              <HelpCircle className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800">Help & Support</h1>
            <p className="text-gray-500 mt-2">We're here to help you with any questions</p>
          </div>
        </AnimatedCard>

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {/* Contact Cards */}
          <AnimatedCard delay={0.1}>
            <Card 
              className="border-0 shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden hover:shadow-2xl transition-shadow cursor-pointer group"
              onClick={openWhatsApp}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-green-100 rounded-2xl group-hover:bg-green-200 transition-colors">
                    <MessageCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">WhatsApp</h3>
                    <p className="text-gray-500 text-sm">Quick response</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 ml-auto group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          </AnimatedCard>

          <AnimatedCard delay={0.15}>
            <Card 
              className="border-0 shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden hover:shadow-2xl transition-shadow cursor-pointer group"
              onClick={() => window.location.href = 'tel:1234567890'}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-blue-100 rounded-2xl group-hover:bg-blue-200 transition-colors">
                    <Phone className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Call Us</h3>
                    <p className="text-gray-500 text-sm">1234567890</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 ml-auto group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          </AnimatedCard>

          <AnimatedCard delay={0.2}>
            <Card 
              className="border-0 shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden hover:shadow-2xl transition-shadow cursor-pointer group"
              onClick={openEmail}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-orange-100 rounded-2xl group-hover:bg-orange-200 transition-colors">
                    <Mail className="w-8 h-8 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Email</h3>
                    <p className="text-gray-500 text-sm">adhfvd@gmail.com</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 ml-auto group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          </AnimatedCard>
        </div>

        {/* Booking Issue Alert */}
        <AnimatedCard delay={0.25}>
          <Card className="border-0 shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden mb-8 bg-gradient-to-r from-orange-50 to-orange-100/50">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-orange-200 rounded-xl">
                  <AlertCircle className="w-6 h-6 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 mb-1">Having trouble booking an appointment?</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    If you're experiencing issues with the online booking system, please contact us directly and we'll help you schedule your consultation.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button
                      onClick={openWhatsApp}
                      className="h-10 bg-green-600 hover:bg-green-700 text-white rounded-xl shadow-lg shadow-green-500/30"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      WhatsApp Support
                    </Button>
                    <Button
                      onClick={openEmail}
                      variant="outline"
                      className="h-10 border-orange-300 text-orange-600 hover:bg-orange-50 rounded-xl"
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Email Us
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </AnimatedCard>

        {/* FAQs */}
        <AnimatedCard delay={0.3}>
          <Card className="border-0 shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden mb-8">
            <CardHeader className="border-b border-gray-100 p-6">
              <CardTitle className="text-xl font-bold text-gray-800">Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <Accordion type="single" collapsible className="space-y-3">
                {faqs.map((faq, idx) => (
                  <AccordionItem
                    key={idx}
                    value={`faq-${idx}`}
                    className="border border-gray-100 rounded-2xl px-4 data-[state=open]:bg-blue-50/50 transition-colors"
                  >
                    <AccordionTrigger className="text-left font-medium text-gray-800 hover:no-underline py-4">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </AnimatedCard>

        {/* Organization Details */}
        <AnimatedCard delay={0.35}>
          <Card className="border-0 shadow-xl shadow-gray-200/50 rounded-3xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 p-6">
              <CardTitle className="text-white">About 7Views</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <CheckCircle2 className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Founder</p>
                    <p className="font-semibold text-gray-800">Gopichand</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="p-3 bg-orange-100 rounded-xl">
                    <Phone className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Contact Number</p>
                    <p className="font-semibold text-gray-800">1234567890</p>
                    <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                      <MessageCircle className="w-3 h-3" /> WhatsApp Available
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <Mail className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email Address</p>
                    <p className="font-semibold text-gray-800">adhfvd@gmail.com</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <p className="text-center text-gray-500 text-sm">
                    © 2024 7Views Interior Design. All rights reserved.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </AnimatedCard>
      </div>
    </div>
  );
}