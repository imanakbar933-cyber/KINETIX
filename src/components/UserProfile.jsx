
import React, { useState } from "react";
import {
  User, Mail, Phone, CalendarDays, CreditCard, ShieldCheck,
  Clock, Dumbbell, Utensils, Flame, Beef, Droplets, Wheat,
  CheckCircle, XCircle, Edit3, X, Save, Target, Apple,
  Activity, Award, Crown, CalendarCheck, MapPin, Cake, UserRound, PhoneCall, ContactRound, ChevronDown,
} from "lucide-react";
import "./UserProfile.css";

const defaultUser = {
  name: "Enaya Imran",
  email: "enaya@gmail.com",
  age: 22,
  phone: "+92 300 1234567",
  membership: "Premium",
  paymentStatus: "Paid",
  startDate: "01 November 2026",
  expiryDate: "01 December 2026",
  trainer: "Alex Morgan",
  trainerRole: "Certified Personal Trainer",
  trainerExperience: "5 Years Experience",
  dietPlan: "Muscle Building Diet",
  fitnessGoal: "Muscle Gain",
  calories: 2200,
  protein: 140,
  carbs: 250,
  water: 3,
  gender: "",
  city: "",
  dateOfBirth: "",
  emergencyContactName: "",
  emergencyContactPhone: "",
};

const meals = [
  {
    time: "08:00 AM", name: "Breakfast", detail: "Oatmeal, 2 boiled eggs and banana",
    portion: "1 bowl oatmeal, 2 eggs, 1 medium banana",
    ingredients: "Oats, milk, boiled eggs and banana",
    benefits: "Provides slow-release carbohydrates and protein to support energy and muscle recovery.",
  },
  {
    time: "11:00 AM", name: "Morning Snack", detail: "Greek yogurt and almonds",
    portion: "1 cup Greek yogurt and a small handful of almonds",
    ingredients: "Plain Greek yogurt and unsalted almonds",
    benefits: "A protein-rich snack with healthy fats to help keep you satisfied between meals.",
  },
  {
    time: "02:00 PM", name: "Lunch", detail: "Grilled chicken, brown rice and vegetables",
    portion: "1 serving grilled chicken, 1 cup cooked brown rice and 1 cup vegetables",
    ingredients: "Grilled chicken breast, brown rice and mixed vegetables",
    benefits: "Combines lean protein, carbohydrates and fibre for recovery and sustained energy.",
  },
  {
    time: "05:00 PM", name: "Evening Snack", detail: "Protein shake and an apple",
    portion: "1 serving protein shake and 1 medium apple",
    ingredients: "Protein powder mixed with water or milk, plus an apple",
    benefits: "Convenient protein and carbohydrates to support your daily training nutrition.",
  },
  {
    time: "08:00 PM", name: "Dinner", detail: "Grilled fish, salad and sweet potato",
    portion: "1 serving grilled fish, 1 medium sweet potato and a bowl of salad",
    ingredients: "Grilled fish, sweet potato, lettuce, cucumber and tomato",
    benefits: "Provides protein, fibre and carbohydrates as part of a balanced evening meal.",
  },
];

function loadUser() {
  try {
    const saved = localStorage.getItem("kinetix-user-profile");
    const parsed = saved ? JSON.parse(saved) : {};
    const assignedTrainer = localStorage.getItem("kinetix-assigned-trainer");

    return {
      ...defaultUser,
      ...parsed,
      // Admin-assigned trainer is read-only on the member profile.
      trainer: assignedTrainer || parsed.trainer || defaultUser.trainer,
    };
  } catch {
    return defaultUser;
  }
}

function parseExpiryDate(value) {
  if (!value) return null;

  // Supports YYYY-MM-DD
  const iso = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (iso) {
    return new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
  }

  // Supports dates such as "01 December 2026"
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;

  return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
}

function getMembershipStatus(user) {
  if (user.paymentStatus !== "Paid") return "Payment Due";

  const expiry = parseExpiryDate(user.expiryDate);
  if (!expiry) return "Date Unavailable";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return expiry >= today ? "Active" : "Expired";
}

export default function UserProfile() {
  const [user, setUser] = useState(loadUser);
  const [editing, setEditing] = useState(false);
  const [expandedMeal, setExpandedMeal] = useState(null);
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    age: user.age,
    phone: user.phone,
    gender: user.gender || "",
    city: user.city || "",
    dateOfBirth: user.dateOfBirth || "",
    emergencyContactName: user.emergencyContactName || "",
    emergencyContactPhone: user.emergencyContactPhone || "",
  });

  const status = getMembershipStatus(user);
  const isActive = status === "Active";

  const openEdit = () => {
    setForm({
      name: user.name,
      email: user.email,
      age: user.age,
      phone: user.phone,
      gender: user.gender || "",
      city: user.city || "",
      dateOfBirth: user.dateOfBirth || "",
      emergencyContactName: user.emergencyContactName || "",
      emergencyContactPhone: user.emergencyContactPhone || "",
    });
    setEditing(true);
  };

  const saveProfile = (event) => {
    event.preventDefault();

    const updated = {
      ...user,
      name: form.name.trim(),
      email: form.email.trim(),
      age: Number(form.age),
      phone: form.phone.trim(),
      gender: form.gender.trim(),
      city: form.city.trim(),
      dateOfBirth: form.dateOfBirth,
      emergencyContactName: form.emergencyContactName.trim(),
      emergencyContactPhone: form.emergencyContactPhone.trim(),
    };

    setUser(updated);
    localStorage.setItem("kinetix-user-profile", JSON.stringify(updated));
    setEditing(false);
  };

  return (
    <main className="up-page">
      <div className="up-container">

        {/* PAGE TITLE */}
        <header className="up-page-heading">
          <div>
            <span className="up-overline">KINETIX FITNESS CLUB</span>
            <h1>My Profile</h1>
            <p>View your personal details, membership and fitness progress.</p>
          </div>

          <button className="up-edit-button" onClick={openEdit}>
            <Edit3 size={18} />
            Edit Profile
          </button>
        </header>

        {/* MAIN PROFILE LAYOUT */}
        <div className="up-layout">

          {/* LEFT PROFILE PANEL */}
          <aside className="up-sidebar">
            <div className="up-member-card">
              <div className="up-avatar">
                <User size={48} />
              </div>

              <span className="up-member-label">KINETIX MEMBER</span>
              <h2>{user.name}</h2>
              <p className="up-member-id">MEMBER ID: MEM-001</p>

              <div className={`up-status-pill ${isActive ? "is-active" : "is-expired"}`}>
                {isActive ? <CheckCircle size={16} /> : <XCircle size={16} />}
                {status}
              </div>

              <div className="up-sidebar-divider" />

              <div className="up-personal-detail">
                <Mail size={18} />
                <div>
                  <span>Email Address</span>
                  <strong>{user.email}</strong>
                </div>
              </div>

              <div className="up-personal-detail">
                <Phone size={18} />
                <div>
                  <span>Phone Number</span>
                  <strong>{user.phone}</strong>
                </div>
              </div>

              <div className="up-personal-detail">
                <CalendarDays size={18} />
                <div>
                  <span>Age</span>
                  <strong>{user.age} Years</strong>
                </div>
              </div>
            </div>

            {/* TRAINER CARD - VIEW ONLY */}
            <div className="up-trainer-card">
              <div className="up-card-heading">
                <div className="up-small-icon"><Dumbbell size={19} /></div>
                <span>YOUR ASSIGNED TRAINER</span>
              </div>

              <div className="up-trainer-avatar">
                <User size={30} />
              </div>

              <h3>{user.trainer || "Not Assigned Yet"}</h3>
              <p>{user.trainerRole}</p>

              <div className="up-trainer-experience">
                <Award size={16} />
                {user.trainerExperience}
              </div>

              <div className="up-view-only">
                <ShieldCheck size={15} />
                Trainer assigned by gym administration
              </div>
            </div>

            {/* ADDITIONAL PROFILE INFORMATION */}
            <div className="up-additional-card">
              <div className="up-card-heading">
                <div className="up-small-icon"><ContactRound size={19} /></div>
                <span>ADDITIONAL PROFILE INFORMATION</span>
              </div>

              <div className="up-additional-detail">
                <UserRound size={18} />
                <div>
                  <span>Gender</span>
                  <strong>{user.gender || "Not added yet"}</strong>
                </div>
              </div>

              <div className="up-additional-detail">
                <MapPin size={18} />
                <div>
                  <span>City / Address</span>
                  <strong>{user.city || "Not added yet"}</strong>
                </div>
              </div>

              <div className="up-additional-detail">
                <Cake size={18} />
                <div>
                  <span>Date of Birth</span>
                  <strong>{user.dateOfBirth || "Not added yet"}</strong>
                </div>
              </div>

              <div className="up-additional-divider" />

              <div className="up-emergency-heading">
                <PhoneCall size={17} />
                <span>EMERGENCY CONTACT</span>
              </div>

              <div className="up-additional-detail">
                <UserRound size={18} />
                <div>
                  <span>Contact Person</span>
                  <strong>{user.emergencyContactName || "Not added yet"}</strong>
                </div>
              </div>

              <div className="up-additional-detail">
                <Phone size={18} />
                <div>
                  <span>Contact Number</span>
                  <strong>{user.emergencyContactPhone || "Not added yet"}</strong>
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT CONTENT */}
          <div className="up-main-content">

            {/* MEMBERSHIP */}
            <section className="up-section">
              <div className="up-section-title">
                <div>
                  <span className="up-overline">YOUR SUBSCRIPTION</span>
                  <h2>Membership Details</h2>
                </div>
                <Crown size={25} />
              </div>

              <div className="up-membership-banner">
                <div className="up-plan-symbol"><Crown size={30} /></div>
                <div className="up-plan-info">
                  <span>CURRENT MEMBERSHIP PLAN</span>
                  <h3>{user.membership}</h3>
                  <p>Enjoy your KINETIX fitness membership.</p>
                </div>
                <div className="up-plan-status">
                  <span>MEMBERSHIP STATUS</span>
                  <strong className={isActive ? "green-text" : "red-text"}>{status}</strong>
                </div>
              </div>

              <div className="up-membership-grid">
                <div className="up-detail-box">
                  <span><CreditCard size={17} /> PAYMENT STATUS</span>
                  <strong className={user.paymentStatus === "Paid" ? "green-text" : "red-text"}>
                    {user.paymentStatus}
                  </strong>
                </div>

                <div className="up-detail-box">
                  <span><CalendarCheck size={17} /> START DATE</span>
                  <strong>{user.startDate}</strong>
                </div>

                <div className="up-detail-box">
                  <span><Clock size={17} /> EXPIRY DATE</span>
                  <strong className={isActive ? "green-text" : "red-text"}>
                    {user.expiryDate}
                  </strong>
                </div>
              </div>
            </section>

            {/* DIET PLAN */}
            <section className="up-section">
              <div className="up-section-title">
                <div>
                  <span className="up-overline">TRAINER RECOMMENDATION</span>
                  <h2>My Diet Plan</h2>
                </div>
                <Utensils size={25} />
              </div>

              <div className="up-diet-banner">
                <div className="up-diet-symbol"><Apple size={29} /></div>
                <div>
                  <span>ASSIGNED NUTRITION PLAN</span>
                  <h3>{user.dietPlan}</h3>
                  <p>This diet plan has been assigned by your trainer.</p>
                </div>
                <div className="up-goal">
                  <Target size={20} />
                  <span>FITNESS GOAL</span>
                  <strong>{user.fitnessGoal}</strong>
                </div>
              </div>

              <div className="up-nutrition-grid">
                <div className="up-nutrition-card">
                  <div className="up-nutrition-icon"><Flame size={22} /></div>
                  <span>Daily Calories</span>
                  <strong>{user.calories} <small>kcal</small></strong>
                </div>

                <div className="up-nutrition-card">
                  <div className="up-nutrition-icon"><Beef size={22} /></div>
                  <span>Protein</span>
                  <strong>{user.protein} <small>grams</small></strong>
                </div>

                <div className="up-nutrition-card">
                  <div className="up-nutrition-icon"><Wheat size={22} /></div>
                  <span>Carbohydrates</span>
                  <strong>{user.carbs} <small>grams</small></strong>
                </div>

                <div className="up-nutrition-card">
                  <div className="up-nutrition-icon"><Droplets size={22} /></div>
                  <span>Daily Water</span>
                  <strong>{user.water} <small>litres</small></strong>
                </div>
              </div>

              {/* MEAL TIMETABLE */}
              <div className="up-meals">
                <div className="up-meals-heading">
                  <div>
                    <h3>Daily Meal Schedule</h3>
                    <p>Your recommended daily meals</p>
                  </div>
                  <Activity size={23} />
                </div>

                {meals.map((meal, index) => {
                  const isExpanded = expandedMeal === meal.name;

                  return (
                    <div className={`up-meal-item ${isExpanded ? "is-expanded" : ""}`} key={meal.name}>
                      <button
                        type="button"
                        className="up-meal-row up-meal-toggle"
                        onClick={() => setExpandedMeal(isExpanded ? null : meal.name)}
                        aria-expanded={isExpanded}
                      >
                        <div className="up-meal-number">{String(index + 1).padStart(2, "0")}</div>
                        <div className="up-meal-time">{meal.time}</div>
                        <div className="up-meal-description">
                          <strong>{meal.name}</strong>
                          <span>{meal.detail}</span>
                        </div>
                        <ChevronDown className={`up-meal-arrow ${isExpanded ? "rotated" : ""}`} size={20} />
                      </button>

                      {isExpanded && (
                        <div className="up-meal-detail-panel">
                          <div>
                            <span>RECOMMENDED PORTION</span>
                            <p>{meal.portion}</p>
                          </div>
                          <div>
                            <span>INGREDIENTS</span>
                            <p>{meal.ingredients}</p>
                          </div>
                          <div>
                            <span>WHY THIS MEAL?</span>
                            <p>{meal.benefits}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* EDIT PERSONAL DETAILS ONLY */}
      {editing && (
        <div className="up-modal-overlay" onClick={() => setEditing(false)}>
          <div className="up-modal" onClick={(e) => e.stopPropagation()}>
            <div className="up-modal-heading">
              <div>
                <span>ACCOUNT SETTINGS</span>
                <h2>Edit Personal Details</h2>
              </div>
              <button type="button" onClick={() => setEditing(false)}>
                <X size={21} />
              </button>
            </div>

            <form onSubmit={saveProfile}>
              <label>
                Full Name
                <input
                  name="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </label>

              <label>
                Email Address
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </label>

              <label>
                Age
                <input
                  type="number"
                  name="age"
                  min="1"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                  required
                />
              </label>

              <label>
                Phone Number
                <input
                  name="phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </label>

              <div className="up-form-subheading">Additional Profile Information</div>

              <label>
                Gender
                <select
                  name="gender"
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}
                >
                  <option value="">Select gender</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </label>

              <label>
                City / Address
                <input
                  name="city"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Enter your city or address"
                />
              </label>

              <label>
                Date of Birth
                <input
                  type="date"
                  name="dateOfBirth"
                  value={form.dateOfBirth}
                  onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
                />
              </label>

              <div className="up-form-subheading">Emergency Contact</div>

              <label>
                Contact Person Name
                <input
                  name="emergencyContactName"
                  value={form.emergencyContactName}
                  onChange={(e) => setForm({ ...form, emergencyContactName: e.target.value })}
                  placeholder="Enter emergency contact name"
                />
              </label>

              <label>
                Emergency Contact Number
                <input
                  type="tel"
                  name="emergencyContactPhone"
                  value={form.emergencyContactPhone}
                  onChange={(e) => setForm({ ...form, emergencyContactPhone: e.target.value })}
                  placeholder="e.g. +92 300 1234567"
                />
              </label>

              <div className="up-readonly-note">
                <ShieldCheck size={17} />
                Trainer, membership and diet plan are managed by gym administration.
              </div>

              <div className="up-modal-actions">
                <button type="button" className="up-cancel" onClick={() => setEditing(false)}>
                  Cancel
                </button>
                <button type="submit" className="up-save">
                  <Save size={17} /> Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
