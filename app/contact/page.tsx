"use client"

import type React from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import WhatsAppButton from "@/components/WhatsAppButton"
import { useState } from "react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Page Header */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-secondary/30 border-b border-border">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">Get in Touch</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            We're here to help! Reach out for inquiries, bookings, or custom packages.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-8">Contact Information</h2>

              <div className="space-y-8">
                {/* WhatsApp */}
                <div>
                  <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="text-2xl">💬</span> WhatsApp (Preferred)
                  </h3>
                  <a
                    href="https://wa.me/919876543210"
                    className="text-accent hover:text-accent/80 transition-colors text-lg"
                  >
                    +91 6294910181
                  </a>
                  <p className="text-muted-foreground text-sm mt-2">
                    Instant replies • 24/7 availability • Custom quotes
                  </p>
                </div>

                {/* Email */}
                <div>
                  <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="text-2xl">📧</span> Email
                  </h3>
                  <a
                    href="mailto:info@sikkimtourism.com"
                    className="text-accent hover:text-accent/80 transition-colors text-lg"
                  >
                    info@sikkimtourism.com
                  </a>
                  <p className="text-muted-foreground text-sm mt-2">Support team • Response within 24 hours</p>
                </div>

                {/* Office */}
                <div>
                  <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="text-2xl">📍</span> Office
                  </h3>
                  <p className="text-lg text-foreground">
                    Gangtok, Sikkim
                    <br />
                    India - 737001
                  </p>
                  <p className="text-muted-foreground text-sm mt-2">☎ +91-3592-XXX-XXX</p>
                </div>

                {/* Hours */}
                <div>
                  <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="text-2xl">🕐</span> Operating Hours
                  </h3>
                  <p className="text-foreground">
                    Monday - Sunday
                    <br />
                    8:00 AM - 8:00 PM IST
                  </p>
                  <p className="text-muted-foreground text-sm mt-2">WhatsApp available 24/7</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-8">Send us a Message</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your travel plans..."
                    rows={5}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    alert("Thank you for reaching out! We will respond soon.")
                    setFormData({ name: "", email: "", phone: "", message: "" })
                  }}
                  className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  Send Message
                </button>
              </form>

              <p className="text-muted-foreground text-sm mt-4 text-center">
                For faster response, chat with us on WhatsApp!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Gateway UI Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-2 text-center">
              Secure Payment Options
            </h2>
            <p className="text-center text-muted-foreground mb-8 leading-relaxed">
              Multiple payment methods available - All transactions are secure and encrypted
            </p>

            {/* Coming Soon Notice */}
            <div className="bg-accent/10 border border-accent rounded-lg p-6 mb-8 text-center">
              <p className="text-lg font-semibold text-accent mb-2">Coming Soon</p>
              <p className="text-foreground">
                Our secure online payment gateway is launching soon. For now, please proceed with WhatsApp booking.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* UPI Payment */}
            <div className="bg-card rounded-lg p-6 shadow-sm border border-border">
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <span className="text-2xl">📱</span> UPI Payment
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">UPI ID</label>
                  <input
                    type="text"
                    placeholder="yourname@bankupi"
                    disabled
                    className="w-full px-4 py-2 rounded-lg border border-border bg-muted text-muted-foreground cursor-not-allowed"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Coming Soon</p>
                </div>
                <button
                  disabled
                  className="w-full bg-muted text-muted-foreground py-2 rounded-lg font-medium cursor-not-allowed opacity-50"
                >
                  Pay via UPI
                </button>
              </div>
            </div>

            {/* Card Payment */}
            <div className="bg-card rounded-lg p-6 shadow-sm border border-border">
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <span className="text-2xl">💳</span> Card Payment
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    disabled
                    className="w-full px-4 py-2 rounded-lg border border-border bg-muted text-muted-foreground cursor-not-allowed"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Expiry</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      disabled
                      className="w-full px-4 py-2 rounded-lg border border-border bg-muted text-muted-foreground cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      disabled
                      className="w-full px-4 py-2 rounded-lg border border-border bg-muted text-muted-foreground cursor-not-allowed"
                    />
                  </div>
                </div>
                <button
                  disabled
                  className="w-full bg-muted text-muted-foreground py-2 rounded-lg font-medium cursor-not-allowed opacity-50"
                >
                  Pay by Card
                </button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Coming Soon</p>
            </div>

            {/* Net Banking */}
            <div className="bg-card rounded-lg p-6 shadow-sm border border-border">
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <span className="text-2xl">🏦</span> Net Banking
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Select Bank</label>
                  <select
                    disabled
                    className="w-full px-4 py-2 rounded-lg border border-border bg-muted text-muted-foreground cursor-not-allowed"
                  >
                    <option>Choose your bank...</option>
                    <option>HDFC Bank</option>
                    <option>ICICI Bank</option>
                    <option>SBI</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">User ID</label>
                  <input
                    type="text"
                    placeholder="Your User ID"
                    disabled
                    className="w-full px-4 py-2 rounded-lg border border-border bg-muted text-muted-foreground cursor-not-allowed"
                  />
                </div>
                <button
                  disabled
                  className="w-full bg-muted text-muted-foreground py-2 rounded-lg font-medium cursor-not-allowed opacity-50"
                >
                  Pay via Net Banking
                </button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Coming Soon</p>
            </div>
          </div>

          {/* Note */}
          <div className="mt-8 p-4 bg-primary/10 border border-primary/20 rounded-lg text-center">
            <p className="text-foreground text-sm leading-relaxed">
              <strong>Preferred Method:</strong> For now, please complete your booking via WhatsApp and proceed with
              payment details through our secure chat. This ensures personalized assistance for your Sikkim adventure!
            </p>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
