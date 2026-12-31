'use client';

import {
  Activity,
  Award,
  CalendarCheck,
  CheckCircle2,
  Clock,
  HeartPulse,
  MapPin,
  Phone,
  ShieldPlus,
  Stethoscope,
  UserRound,
} from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

const DEPARTMENTS = [
  {
    name: 'Cardiology',
    desc: 'Comprehensive heart diagnostics, interventional care, and preventive cardiology.',
    icon: HeartPulse,
  },
  {
    name: 'Neurology',
    desc: 'Specialized stroke, spine, and neurological disorder treatment.',
    icon: Activity,
  },
  {
    name: 'General & Internal Medicine',
    desc: 'Primary diagnostics, chronic condition management, and executive checkups.',
    icon: Stethoscope,
  },
  {
    name: 'Emergency & Trauma',
    desc: '24/7 rapid-response emergency care with dedicated surgical suites.',
    icon: ShieldPlus,
  },
];

const DOCTORS = [
  {
    name: 'Dr. Elena Vance, MD',
    specialty: 'Cardiology',
    experience: '14+ years experience',
  },
  {
    name: 'Dr. Marcus Chen, MD',
    specialty: 'Neurology',
    experience: '12+ years experience',
  },
  {
    name: 'Dr. Priya Nair, MD',
    specialty: 'General & Internal Medicine',
    experience: '10+ years experience',
  },
];

export function ModernHealthcareHospitalDemo() {
  const [selectedDept, setSelectedDept] = useState('All');
  const [booked, setBooked] = useState(false);

  const filteredDoctors =
    selectedDept === 'All'
      ? DOCTORS
      : DOCTORS.filter((d) => d.specialty === selectedDept);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F2942]">
      <div className="bg-[#0F2942] px-4 py-2 text-center text-xs text-teal-200">
        24/7 Emergency &amp; Trauma Care &bull; Direct Helpline:{' '}
        <strong className="text-white">+1 (800) 555-0199</strong>
      </div>

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">
              <HeartPulse className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">
              Aurelia Medical
            </span>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#departments" className="hover:text-teal-700">
              Departments
            </a>
            <a href="#doctors" className="hover:text-teal-700">
              Doctors
            </a>
            <a href="#appointment" className="hover:text-teal-700">
              Appointments
            </a>
          </nav>
          <a
            href="#appointment"
            className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-teal-700"
          >
            Book Appointment
          </a>
        </div>
      </header>

      {/* Hero with Hospital & Physician Photography */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-white via-[#F0FDFA] to-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-3.5 py-1 text-xs font-semibold text-teal-800">
              <Award className="h-3.5 w-3.5" />
              JCI Accredited Multi-Specialty Hospital
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-[#0F2942] sm:text-5xl">
              Compassionate Care Backed by Modern Medicine.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
              Board-certified specialists, advanced diagnostic imaging, and
              patient-first care under one roof.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#appointment"
                className="rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
              >
                Schedule a Visit
              </a>
              <a
                href="#departments"
                className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0F2942] transition hover:border-teal-600"
              >
                Explore Departments
              </a>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
              <div>
                <p className="font-display text-2xl font-bold text-teal-700">24/7</p>
                <p className="text-xs text-slate-500">Emergency Care</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-teal-700">45+</p>
                <p className="text-xs text-slate-500">Specialists</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-teal-700">98%</p>
                <p className="text-xs text-slate-500">Patient Satisfaction</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src="/images/photos/hospital-hero.jpg"
                alt="Aurelia Medical modern hospital facility"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 320px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-4">
              <div className="relative aspect-[4/4] overflow-hidden rounded-3xl shadow-lg">
                <Image
                  src="/images/photos/hospital-doctor.jpg"
                  alt="Aurelia Medical lead physician"
                  fill
                  sizes="(max-width: 1024px) 100vw, 320px"
                  className="object-cover"
                />
              </div>
              <div className="rounded-2xl border border-teal-200 bg-teal-50 p-4">
                <p className="flex items-center gap-2 text-xs font-semibold text-teal-900">
                  <Clock className="h-4 w-4 text-teal-600" />
                  Same-Day Diagnostics Available
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section id="departments" className="border-b border-slate-200 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-bold">
            Clinical Departments &amp; Services
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DEPARTMENTS.map((dept) => {
              const Icon = dept.icon;
              return (
                <div
                  key={dept.name}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-teal-400 hover:shadow-md"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold">
                    {dept.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {dept.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section id="doctors" className="border-b border-slate-200 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-3xl font-bold">Our Specialists</h2>
            <div className="flex flex-wrap gap-2">
              {['All', 'Cardiology', 'Neurology', 'General & Internal Medicine'].map(
                (spec) => (
                  <button
                    key={spec}
                    type="button"
                    onClick={() => setSelectedDept(spec)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                      selectedDept === spec
                        ? 'bg-[#0F2942] text-white'
                        : 'border border-slate-300 bg-white text-slate-600'
                    }`}
                  >
                    {spec}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {filteredDoctors.map((doc) => (
              <div
                key={doc.name}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                  <UserRound className="h-7 w-7" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold">
                  {doc.name}
                </h3>
                <p className="text-sm font-medium text-teal-700">
                  {doc.specialty}
                </p>
                <p className="mt-1 text-xs text-slate-500">{doc.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Booking */}
      <section id="appointment" className="border-b border-slate-200 py-16">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-display text-3xl font-bold">
              Book an Appointment
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Select your preferred department and date. Our patient care
              coordinators will confirm your slot promptly.
            </p>
            <div className="mt-6 space-y-3 text-sm text-slate-700">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-teal-600" />
                <span>+1 (800) 555-0199</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-teal-600" />
                <span>900 Wellness Parkway</span>
              </p>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              {booked ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-teal-600" />
                  <h3 className="mt-3 font-display text-xl font-bold">
                    Appointment Request Received
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Thank you! Our desk will send confirmation details shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBooked(false)}
                    className="mt-5 text-xs font-semibold text-teal-700 underline"
                  >
                    Book another visit
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setBooked(true);
                  }}
                  className="space-y-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      required
                      type="text"
                      placeholder="Patient Full Name"
                      className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-teal-600"
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Phone Number"
                      className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-teal-600"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <select className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-teal-600">
                      <option>Cardiology</option>
                      <option>Neurology</option>
                      <option>General &amp; Internal Medicine</option>
                    </select>
                    <input
                      required
                      type="date"
                      className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-teal-600"
                    />
                  </div>
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    <span>Request Appointment</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-white py-8 text-center text-xs text-slate-500">
        &copy; 2026 Aurelia Medical Center &bull; 900 Wellness Parkway
      </footer>
    </div>
  );
}
