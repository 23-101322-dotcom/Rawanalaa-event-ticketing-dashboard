import { useState, useEffect } from "react";
import firstimg from "../assets/firstimg.png";
import secondimg from "../assets/secondimg.png";
import thirdimg from "../assets/thirdimg.png";
import fourthimg from "../assets/fourthimg.png";
import fifthimg from "../assets/fifthimg.png";
import lastimg from "../assets/lastimg.png";
const EVENTS = [
  { id: 1, title: "Cairokee Live in Concert", category: "Music", date: "2026-04-15", time: "8:00 PM", location: "Cairo Stadium", price: 250, sold: 3200, capacity: 5000, status: "Active", image: firstimg ,},
  { id: 2, title: "TEDx Cairo: Future Minds", category: "Conference", date: "2026-04-22", time: "6:00 PM", location: "AUC Tahrir Square", price: 300, sold: 285, capacity: 300, status: "Active", image: secondimg , },
  { id: 3, title: "Stand-Up Night with Ahmed Mandy", category: "Comedy", date: "2026-04-18", time: "9:00 PM", location: "Comedy Club Cairo", price: 180, sold: 180, capacity: 200, status: "Active", image: thirdimg , },
  { id: 4, title: "Photography Masterclass", category: "Workshop", date: "2026-04-25", time: "10:00 AM", location: "Greek Campus", price: 450, sold: 45, capacity: 50, status: "Active", image: fourthimg , },
  { id: 5, title: "Egyptian Food Festival", category: "Food & Drink", date: "2026-05-01", time: "12:00 PM", location: "Al-Azhar Park", price: 150, sold: 420, capacity: 1000, status: "Active", image: fifthimg , },
  { id: 6, title: "Startup Networking Meetup", category: "Networking", date: "2026-05-05", time: "7:00 PM", location: "The GrEEK Campus", price: 0, sold: 92, capacity: 100, status: "Active", image: lastimg , },
];

const BOOKINGS = [
  { id: "BK-2026-001", customer: "Sara Khalil", email: "sara@example.com", initials: "SK", event: "Cairokee Live in Concert", date: "2026-04-15", tickets: 2, amount: 500, status: "Confirmed" },
  { id: "BK-2026-002", customer: "Omar Farouk", email: "omar@example.com", initials: "OF", event: "TEDx Cairo: Future Minds", date: "2026-04-22", tickets: 1, amount: 300, status: "Confirmed" },
  { id: "BK-2026-003", customer: "Nour Hesham", email: "nour@example.com", initials: "NH", event: "Stand-Up Night", date: "2026-04-18", tickets: 3, amount: 540, status: "Pending" },
  { id: "BK-2026-004", customer: "Karim Adel", email: "karim@example.com", initials: "KA", event: "Photography Masterclass", date: "2026-04-25", tickets: 1, amount: 450, status: "Confirmed" },
  { id: "BK-2026-005", customer: "Layla Mohamed", email: "layla@example.com", initials: "LM", event: "Egyptian Food Festival", date: "2026-05-01", tickets: 4, amount: 600, status: "Confirmed" },
  { id: "BK-2026-006", customer: "Ahmed Hassan", email: "ahmed@example.com", initials: "AH", event: "Startup Networking Meetup", date: "2026-05-05", tickets: 1, amount: 0, status: "Confirmed" },
  { id: "BK-2026-007", customer: "Yasmine Ali", email: "yasmine@example.com", initials: "YA", event: "Cairokee Live in Concert", date: "2026-04-15", tickets: 2, amount: 500, status: "Cancelled" },
];

const USERS = [
  { id: 1, name: "Sara Khalil", email: "sara@example.com", phone: "+20 10 1234 5678", joined: "2025-11-15", initials: "SK", status: "Active", bookings: 8, spent: 2400, lastActive: "2 days ago" },
  { id: 2, name: "Omar Farouk", email: "omar@example.com", phone: "+20 11 2345 6789", joined: "2025-10-22", initials: "OF", status: "Active", bookings: 12, spent: 3600, lastActive: "1 day ago" },
  { id: 3, name: "Nour Hesham", email: "nour@example.com", phone: "+20 12 3456 7890", joined: "2026-01-08", initials: "NH", status: "Active", bookings: 5, spent: 1500, lastActive: "3 hours ago" },
  { id: 4, name: "Karim Adel", email: "karim@example.com", phone: "+20 10 4567 8901", joined: "2025-12-03", initials: "KA", status: "Active", bookings: 15, spent: 6750, lastActive: "5 days ago" },
  { id: 5, name: "Layla Mohamed", email: "layla@example.com", phone: "+20 11 5678 9012", joined: "2026-02-14", initials: "LM", status: "Active", bookings: 3, spent: 900, lastActive: "1 week ago" },
  { id: 6, name: "Ahmed Hassan", email: "ahmed@example.com", phone: "+20 12 6789 0123", joined: "2025-09-30", initials: "AH", status: "Active", bookings: 20, spent: 9000, lastActive: "12 hours ago" },
  { id: 7, name: "Yasmine Ali", email: "yasmine@example.com", phone: "+20 10 7890 1234", joined: "2025-11-28", initials: "YA", status: "Inactive", bookings: 6, spent: 1800, lastActive: "2 weeks ago" },
];

const TICKETS = [
  { id: "SUP-001", user: "Sara Khalil", email: "sara@example.com", initials: "SK", subject: "Unable to download ticket", category: "Technical", priority: "High", status: "Open", messages: 3, date: "2026-04-05" },
  { id: "SUP-002", user: "Omar Farouk", email: "omar@example.com", initials: "OF", subject: "Refund request for cancelled event", category: "Billing", priority: "Medium", status: "In Progress", messages: 5, date: "2026-04-04" },
  { id: "SUP-003", user: "Nour Hesham", email: "nour@example.com", initials: "NH", subject: "Event location changed", category: "General", priority: "Low", status: "Open", messages: 2, date: "2026-04-03" },
  { id: "SUP-004", user: "Karim Adel", email: "karim@example.com", initials: "KA", subject: "Payment failed but charged", category: "Billing", priority: "High", status: "In Progress", messages: 8, date: "2026-04-02" },
  { id: "SUP-005", user: "Layla Mohamed", email: "layla@example.com", initials: "LM", subject: "How to transfer ticket", category: "General", priority: "Low", status: "Resolved", messages: 4, date: "2026-04-01" },
  { id: "SUP-006", user: "Ahmed Hassan", email: "ahmed@example.com", initials: "AH", subject: "Account verification issue", category: "Account", priority: "Medium", status: "Open", messages: 6, date: "2026-03-31" },
];

const FEEDBACK = [
  { id: 1, user: "Sara Khalil", email: "sara@example.com", initials: "SK", event: "Cairokee Live in Concert", rating: 5, date: "2026-04-16", comment: "Amazing concert! The sound quality was excellent and the venue was perfect. Highly recommend!", helpful: 12, tag: "Event Experience" },
  { id: 2, user: "Omar Farouk", email: "omar@example.com", initials: "OF", event: "TEDx Cairo: Future Minds", rating: 4, date: "2026-04-23", comment: "Great speakers and inspiring content. The only issue was the late start time.", helpful: 8, tag: "Event Experience" },
  { id: 3, user: "Nour Hesham", email: "nour@example.com", initials: "NH", event: "Stand-Up Night with Ahmed Mandy", rating: 5, date: "2026-04-19", comment: "Best comedy night ever! Ahmed was hilarious and the atmosphere was fantastic.", helpful: 15, tag: "Event Experience" },
  { id: 4, user: "Karim Adel", email: "karim@example.com", initials: "KA", event: "Photography Masterclass", rating: 3, date: "2026-04-26", comment: "Good content but the venue was too crowded. Hard to see the demonstrations.", helpful: 5, tag: "Venue" },
  { id: 5, user: "Layla Mohamed", email: "layla@example.com", initials: "LM", event: "Egyptian Food Festival", rating: 4, date: "2026-05-02", comment: "Delicious food and great variety. Would be better with more seating areas.", helpful: 10, tag: "Event Experience" },
  { id: 6, user: "Ahmed Hassan", email: "ahmed@example.com", initials: "AH", event: "Startup Networking Meetup", rating: 5, date: "2026-05-06", comment: "Met amazing people and made valuable connections. Well organized!", helpful: 7, tag: "Networking" },
];

const CATEGORIES = [
  { id: 1, name: "Music", description: "Concerts, festivals, and live music performances", color: "#FF6B9D", events: 12, revenue: 45000 },
  { id: 2, name: "Conference", description: "Business conferences, seminars, and professional gatherings", color: "#FFB800", events: 8, revenue: 32000 },
  { id: 3, name: "Comedy", description: "Stand-up comedy shows and entertainment nights", color: "#4ECDC4", events: 15, revenue: 28500 },
  { id: 4, name: "Workshop", description: "Educational workshops and skill-building sessions", color: "#4ECDC4", events: 20, revenue: 55000 },
  { id: 5, name: "Food & Drink", description: "Food festivals, tastings, and culinary experiences", color: "#A855F7", events: 6, revenue: 18000 },
  { id: 6, name: "Networking", description: "Professional networking events and meetups", color: "#FFB800", events: 10, revenue: 12500 },
];

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#", visible: true },
  { id: "events", label: "Events", href: "#events", visible: true },
  { id: "about", label: "About", href: "#about", visible: true },
  { id: "contact", label: "Contact", href: "#contact", visible: true },
  { id: "blog", label: "Blog", href: "#blog", visible: false },
  { id: "faq", label: "FAQ", href: "#faq", visible: true },
];

const SITE_PAGES = [
  { id: 1, title: "Homepage", type: "Landing Page", modified: "2028-04-01", views: 15234, status: "Published" },
  { id: 2, title: "About Us", type: "Informational", modified: "2026-03-28", views: 4521, status: "Published" },
  { id: 3, title: "Events Listing", type: "Dynamic", modified: "2026-04-05", views: 8932, status: "Published" },
  { id: 4, title: "Contact", type: "Form", modified: "2026-03-15", views: 2341, status: "Published" },
  { id: 5, title: "Privacy Policy", type: "Legal", modified: "2026-02-10", views: 1234, status: "Published" },
  { id: 6, title: "Terms & Conditions", type: "Legal", modified: "2026-02-10", views: 987, status: "Published" },
];

const gold = "#D4A017";
const goldLight = "#E8B84B";
const teal = "#4ECDC4";
const bg = "#0F0F0F";
const surface = "#1A1A1A";
const surface2 = "#222222";
const border = "#2A2A2A";
const textPrimary = "#FFFFFF";
const textSecondary = "#888888";

const css = `
 

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  
  body { 
    background: ${bg}; 
    color: ${textPrimary}; 
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
  }

  .app { display: flex; min-height: 100vh; }

  .sidebar {
    width: 220px;
    min-height: 100vh;
    background: ${surface};
    border-right: 1px solid ${border};
    display: flex;
    flex-direction: column;
    padding: 24px 0;
    position: fixed;
    top: 0; left: 0; bottom: 0;
    z-index: 100;
  }
  .logo {
    padding: 0 20px 24px;
    font-family: 'Syne', sans-serif;
    font-size: 22px;
    font-weight: 800;
    letter-spacing: -0.5px;
  }
  .logo span:first-child { color: ${gold}; }
  .logo span:last-child { color: #fff; }
  .nav { flex: 1; padding: 0 10px; }
  .nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 14px;
    border-radius: 10px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    color: ${textSecondary};
    transition: all 0.15s;
    margin-bottom: 2px;
    border: none;
    background: none;
    width: 100%;
    text-align: left;
  }
  .nav-item:hover { color: #fff; background: ${surface2}; }
  .nav-item.active { background: ${gold}; color: #111; font-weight: 600; }
  .sidebar-footer {
    padding: 16px 10px 0;
    border-top: 1px solid ${border};
    margin-top: auto;
  }
  .logout-btn {
    display: flex; align-items: center; gap: 8px;
    padding: 10px 14px; border-radius: 10px; cursor: pointer;
    font-size: 14px; color: #FF6B6B; background: none; border: none;
    width: 100%; transition: background 0.15s;
  }
  .logout-btn:hover { background: rgba(255,107,107,0.1); }

  .main { margin-left: 220px; flex: 1; min-height: 100vh; }
  .page { padding: 32px; }
  .page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 28px; }
  .page-title { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 700; }
  .page-subtitle { color: ${textSecondary}; font-size: 13px; margin-top: 4px; }

  .btn {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 10px 18px; border-radius: 10px; font-size: 14px;
    font-weight: 600; cursor: pointer; border: none; transition: all 0.15s;
    font-family: 'DM Sans', sans-serif;
  }
  .btn-gold { background: ${gold}; color: #111; }
  .btn-gold:hover { background: ${goldLight}; }
  .btn-outline { background: transparent; color: #fff; border: 1px solid ${border}; }
  .btn-outline:hover { border-color: ${gold}; color: ${gold}; }
  .btn-sm { padding: 7px 14px; font-size: 13px; }

  .card {
    background: ${surface};
    border: 1px solid ${border};
    border-radius: 14px;
    padding: 20px;
  }

  .stats-row { display: grid; gap: 16px; margin-bottom: 24px; }
  .stats-4 { grid-template-columns: repeat(4, 1fr); }
  .stats-3 { grid-template-columns: repeat(3, 1fr); }
  .stat-card { background: ${surface}; border: 1px solid ${border}; border-radius: 14px; padding: 20px; }
  .stat-icon { width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 20px; margin-bottom: 12px; }
  .stat-value { font-family: 'Syne', sans-serif; font-size: 26px; font-weight: 700; }
  .stat-label { color: ${textSecondary}; font-size: 12px; margin-top: 2px; }
  .stat-change { font-size: 12px; color: #4ECDC4; margin-top: 6px; }

  .search-row { display: flex; gap: 10px; margin-bottom: 20px; }
  .search-box {
    flex: 1; display: flex; align-items: center; gap: 10px;
    background: ${surface}; border: 1px solid ${border}; border-radius: 10px; padding: 10px 14px;
  }
  .search-box input {
    background: none; border: none; outline: none; color: #fff;
    font-size: 14px; width: 100%; font-family: 'DM Sans', sans-serif;
  }
  .search-box input::placeholder { color: ${textSecondary}; }

  .table-wrap { background: ${surface}; border: 1px solid ${border}; border-radius: 14px; overflow: hidden; }
  table { width: 100%; border-collapse: collapse; }
  thead tr { border-bottom: 1px solid ${border}; }
  th { padding: 14px 16px; text-align: left; font-size: 12px; font-weight: 600; color: ${textSecondary}; text-transform: uppercase; letter-spacing: 0.5px; }
  tbody tr { border-bottom: 1px solid ${border}; transition: background 0.1s; }
  tbody tr:last-child { border-bottom: none; }
  tbody tr:hover { background: ${surface2}; }
  td { padding: 14px 16px; font-size: 13px; }

  .badge { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; }
  .badge-green { background: rgba(74,222,128,0.15); color: #4ADE80; }
  .badge-yellow { background: rgba(251,191,36,0.15); color: #FBBf24; }
  .badge-red { background: rgba(248,113,113,0.15); color: #F87171; }
  .badge-blue { background: rgba(96,165,250,0.15); color: #60A5FA; }
  .badge-gray { background: rgba(156,163,175,0.15); color: #9CA3AF; }
  .badge-teal { background: rgba(78,205,196,0.15); color: #4ECDC4; }

  .avatar { width: 36px; height: 36px; border-radius: 50%; background: ${gold}; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: #111; flex-shrink: 0; }

  .events-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .event-card { background: ${surface}; border: 1px solid ${border}; border-radius: 14px; overflow: hidden; }
  .event-img { width: 100%; height: 160px; object-fit: cover; }
  .event-body { padding: 16px; }
  .event-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; }
  .event-title { font-weight: 600; font-size: 15px; flex: 1; margin-right: 8px; }
  .event-meta { font-size: 12px; color: ${textSecondary}; display: flex; align-items: center; gap: 6px; margin-bottom: 4px; }
  .event-price { font-size: 13px; color: ${gold}; font-weight: 600; margin-bottom: 8px; }
  .progress-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; font-size: 12px; color: ${textSecondary}; }
  .progress-pct { color: ${gold}; font-weight: 600; }
  .progress-bar { height: 4px; background: ${border}; border-radius: 2px; margin-bottom: 14px; }
  .progress-fill { height: 100%; border-radius: 2px; background: ${gold}; }
  .event-actions { display: flex; gap: 8px; }

  .users-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .user-card { background: ${surface}; border: 1px solid ${border}; border-radius: 14px; padding: 20px; }
  .user-header { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
  .user-info h3 { font-size: 15px; font-weight: 600; }
  .user-meta { font-size: 12px; color: ${textSecondary}; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }
  .user-stats { background: ${surface2}; border-radius: 10px; padding: 12px; margin-bottom: 14px; display: flex; justify-content: space-between; }
  .user-stat-label { font-size: 11px; color: ${textSecondary}; }
  .user-stat-value { font-size: 15px; font-weight: 700; margin-top: 2px; }
  .user-stat-value.gold { color: ${gold}; }
  .user-actions { display: flex; gap: 8px; }

  .cat-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .cat-card { background: ${surface}; border: 1px solid ${border}; border-radius: 14px; padding: 20px; }
  .cat-icon-wrap { width: 52px; height: 52px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 22px; margin-bottom: 14px; }
  .cat-name { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; margin-bottom: 6px; }
  .cat-desc { font-size: 12px; color: ${textSecondary}; margin-bottom: 16px; line-height: 1.5; }
  .cat-stat-row { display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 13px; }
  .cat-revenue { font-weight: 700; color: ${gold}; }
  .cat-progress { height: 3px; border-radius: 2px; margin-top: 10px; }

  .feedback-list { display: flex; flex-direction: column; gap: 12px; }
  .feedback-card { background: ${surface}; border: 1px solid ${border}; border-radius: 14px; padding: 20px; }
  .feedback-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; }
  .feedback-user { display: flex; align-items: center; gap: 10px; }
  .feedback-event { font-size: 12px; color: ${gold}; margin-top: 2px; }
  .stars { color: ${gold}; font-size: 14px; }
  .feedback-text { font-size: 14px; color: #ccc; line-height: 1.6; margin-bottom: 12px; }
  .feedback-footer { display: flex; justify-content: space-between; align-items: center; }
  .helpful-btns { display: flex; gap: 12px; font-size: 12px; color: ${textSecondary}; }
  .helpful-btn { background: none; border: none; color: ${textSecondary}; cursor: pointer; font-size: 12px; font-family: 'DM Sans', sans-serif; }

  .priority-high { color: #F87171; }
  .priority-medium { color: #FBBf24; }
  .priority-low { color: #4ADE80; }

  .bar-chart { display: flex; align-items: flex-end; gap: 8px; height: 120px; padding: 0 4px; }
  .bar { flex: 1; border-radius: 6px 6px 0 0; transition: opacity 0.2s; }
  .bar:hover { opacity: 0.8; }
  .chart-labels { display: flex; gap: 8px; padding: 6px 4px 0; }
  .chart-label { flex: 1; text-align: center; font-size: 11px; color: ${textSecondary}; }

  .page-list { display: flex; flex-direction: column; gap: 8px; }
  .page-item { display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; background: ${surface2}; border-radius: 10px; }
  .page-item-left { display: flex; align-items: center; gap: 12px; }
  .page-globe { width: 36px; height: 36px; border-radius: 10px; background: rgba(212,160,23,0.15); display: flex; align-items: center; justify-content: center; font-size: 16px; }
  .page-title-text { font-size: 14px; font-weight: 600; }
  .page-meta { font-size: 11px; color: ${textSecondary}; }
  .page-right { display: flex; align-items: center; gap: 12px; }
  .page-views { font-size: 12px; color: ${textSecondary}; }

  .nav-item-row { display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; background: ${surface2}; border-radius: 10px; margin-bottom: 8px; }
  .toggle { width: 40px; height: 22px; border-radius: 11px; border: none; cursor: pointer; position: relative; transition: background 0.2s; }
  .toggle.on { background: ${gold}; }
  .toggle.off { background: ${border}; }
  .toggle::after { content: ''; width: 16px; height: 16px; border-radius: 50%; background: #fff; position: absolute; top: 3px; transition: left 0.2s; }
  .toggle.on::after { left: 21px; }
  .toggle.off::after { left: 3px; }

  .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 1000; display: flex; align-items: center; justify-content: center; }
  .modal { background: ${surface}; border: 1px solid ${border}; border-radius: 16px; padding: 28px; width: 520px; max-height: 80vh; overflow-y: auto; }
  .modal h2 { font-family: 'Syne', sans-serif; font-size: 20px; margin-bottom: 20px; }
  .form-group { margin-bottom: 16px; }
  .form-label { font-size: 13px; color: ${textSecondary}; margin-bottom: 6px; display: block; }
  .form-input { width: 100%; background: ${surface2}; border: 1px solid ${border}; border-radius: 10px; padding: 10px 14px; color: #fff; font-size: 14px; font-family: 'DM Sans', sans-serif; outline: none; }
  .form-input:focus { border-color: ${gold}; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .modal-actions { display: flex; gap: 10px; margin-top: 20px; justify-content: flex-end; }

  .donut-chart { display: flex; align-items: center; gap: 20px; }
  .donut-wrap { flex-shrink: 0; }
  .donut-legend { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .legend-item { display: flex; align-items: center; gap: 6px; font-size: 12px; }
  .legend-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }

  .banner-row { display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; background: ${surface2}; border-radius: 10px; margin-bottom: 8px; }
  .banner-info { flex: 1; }
  .banner-title { font-size: 14px; font-weight: 600; }
  .banner-meta { font-size: 11px; color: ${textSecondary}; margin-top: 2px; }
  .banner-stats { display: flex; gap: 20px; align-items: center; }
  .banner-stat { text-align: center; }
  .banner-stat-val { font-size: 15px; font-weight: 700; }
  .banner-stat-val.teal { color: ${teal}; }
  .banner-stat-label { font-size: 10px; color: ${textSecondary}; }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: ${border}; border-radius: 3px; }

  .rating-row { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
  .rating-label { font-size: 13px; width: 24px; display: flex; align-items: center; gap: 4px; }
  .rating-bar-bg { flex: 1; height: 6px; background: ${border}; border-radius: 3px; }
  .rating-bar-fill { height: 100%; border-radius: 3px; }
  .rating-count { font-size: 12px; color: ${textSecondary}; width: 60px; text-align: right; }

  .section-title { font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 700; margin-bottom: 16px; }

  .booking-id { color: ${gold}; font-weight: 600; font-size: 12px; }
  .booking-date { font-size: 11px; color: ${textSecondary}; }

  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  .page { animation: fadeIn 0.2s ease; }
`;

function StatusBadge({ status }) {
  const map = {
    Confirmed: "badge-green", Active: "badge-green", Published: "badge-green", Resolved: "badge-green",
    Pending: "badge-yellow", "In Progress": "badge-blue", Open: "badge-yellow",
    Cancelled: "badge-red", Inactive: "badge-gray",
  };
  return <span className={`badge ${map[status] || "badge-gray"}`}>{status}</span>;
}

function Stars({ rating }) {
  return (
    <span className="stars">
      {[1,2,3,4,5].map(i => <span key={i}>{i <= rating ? "★" : "☆"}</span>)}
    </span>
  );
}

function BarChart({ data, color = gold }) {
  const max = Math.max(...data.map(d => d.value));
  return (
    <div>
      <div className="bar-chart">
        {data.map((d, i) => (
          <div key={i} className="bar" style={{ height: `${(d.value / max) * 100}%`, background: color }} title={d.value} />
        ))}
      </div>
      <div className="chart-labels">
        {data.map((d, i) => <div key={i} className="chart-label">{d.label}</div>)}
      </div>
    </div>
  );
}

function DonutChart({ data, size = 120 }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  let cumulative = 0;
  const r = 40, cx = size / 2, cy = size / 2;
  const circumference = 2 * Math.PI * r;
  const segments = data.map(d => {
    const pct = d.value / total;
    const offset = circumference * (1 - cumulative);
    cumulative += pct;
    return { ...d, pct, strokeDasharray: `${pct * circumference} ${circumference}`, strokeDashoffset: offset };
  });
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={surface2} strokeWidth="16" />
      {segments.map((s, i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={s.color} strokeWidth="16"
          strokeDasharray={s.strokeDasharray} strokeDashoffset={s.strokeDashoffset}
          transform={`rotate(-90 ${cx} ${cy})`} />
      ))}
    </svg>
  );
}

function Dashboard() {
  const revenueData = [
    { label: "Jan", value: 13000 }, { label: "Feb", value: 16000 }, { label: "Mar", value: 17500 },
    { label: "Apr", value: 22000 }, { label: "May", value: 19500 }, { label: "Jun", value: 26000 },
  ];
  const bookingData = [
    { label: "Jan", value: 42 }, { label: "Feb", value: 51 }, { label: "Mar", value: 63 },
    { label: "Apr", value: 76 }, { label: "May", value: 71 }, { label: "Jun", value: 85 },
  ];
  const catData = [
    { value: 12, color: "#FF6B9D" }, { value: 8, color: "#FFB800" }, { value: 15, color: "#4ECDC4" },
    { value: 20, color: "#4ECDC4" }, { value: 6, color: "#A855F7" }, { value: 10, color: "#FFB800" },
  ];
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Welcome back! Here's what's happening.</p>
        </div>
      </div>

      <div className="stats-row stats-4" style={{ marginBottom: 24 }}>
        {[
          { label: "Total Bookings", value: "7", change: "+23%", bg: "rgba(212,160,23,0.15)" },
          { label: "Active Events", value: "6", change: "+8%", bg: "rgba(78,205,196,0.15)" },
          { label: "Total Users", value: "7", change: "+12%", bg: "rgba(168,85,247,0.15)" },
          { label: "Revenue", value: "2,890", change: "+18%", bg: "rgba(74,222,128,0.15)" },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon" style={{ background: s.bg }}></div>
            <div className="stat-value" style={{ fontSize: i === 3 ? 20 : 28 }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-change">+{s.change}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 20, marginBottom: 20 }}>
        <div className="card">
          <div className="section-title">Revenue Overview</div>
          <BarChart data={revenueData} color={gold} />
        </div>
        <div className="card">
          <div className="section-title">Events by Category</div>
          <div style={{ display: "flex", justifyContent: "center", padding: "10px 0" }}>
            <DonutChart data={catData} size={140} />
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 20, marginBottom: 24 }}>
        <div className="card">
          <div className="section-title">Bookings Trend</div>
          <BarChart data={bookingData} color={teal} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            { label: "Active Users", value: 6 },
            { label: "Avg Rating", value: "4.3" },
            { label: "Confirmed Bookings", value: 5 },
            { label: "Active Events", value: 6 },
          ].map((s, i) => (
            <div key={i} className="card" style={{ padding: "14px 16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 12, color: textSecondary, marginBottom: 4 }}>{s.label}</div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontSize: 22, fontWeight: 700 }}>{s.value}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="section-title">Recent Bookings</div>
        <table>
          <thead><tr>
            <th>Customer</th><th>Event</th><th>Tickets</th><th>Amount</th><th>Status</th>
          </tr></thead>
          <tbody>
            {BOOKINGS.slice(0, 4).map(b => (
              <tr key={b.id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div className="avatar">{b.initials}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{b.customer}</div>
                      <div style={{ fontSize: 11, color: textSecondary }}>{b.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ fontSize: 13 }}>{b.event}</td>
                <td>{b.tickets}</td>
                <td style={{ fontWeight: 600 }}>{b.amount > 0 ? b.amount.toLocaleString() : "Free"}</td>
                <td><StatusBadge status={b.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Events() {
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: "", category: "", date: "", time: "", location: "", price: "" });

  const filtered = EVENTS.filter(e => e.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Events</h1>
          <p className="page-subtitle">Manage and monitor all your events</p>
        </div>
        <button className="btn btn-gold" onClick={() => setShowCreate(true)}>+ Create Event</button>
      </div>

      <div className="search-row">
        <div className="search-box">
          <input placeholder="Search events..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <button className="btn btn-outline btn-sm">Filter</button>
        <button className="btn btn-outline btn-sm">Category</button>
      </div>

      <div className="events-grid">
        {filtered.map(ev => {
          const pct = Math.round((ev.sold / ev.capacity) * 100);
          return (
            <div key={ev.id} className="event-card">
              <img src={ev.image} alt={ev.title} className="event-img" />
              <div className="event-body">
                <div className="event-header">
                  <span className="event-title">{ev.title}</span>
                  <StatusBadge status={ev.status} />
                </div>
                <span style={{ background: "rgba(212,160,23,0.15)", color: gold, borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 600 }}>{ev.category}</span>
                <div style={{ marginTop: 10 }}>
                  <div className="event-meta">{ev.date} · {ev.time}</div>
                  <div className="event-meta">{ev.location}</div>
                  <div className="event-price">{ev.price > 0 ? ev.price : "Free"}</div>
                </div>
                <div className="progress-row">
                  <span>{ev.sold.toLocaleString()} / {ev.capacity.toLocaleString()} tickets</span>
                  <span className="progress-pct">{pct}%</span>
                </div>
                <div className="progress-bar"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
                <div className="event-actions">
                  <button className="btn btn-outline btn-sm" style={{ flex: 1 }}>View Details</button>
                  <button className="btn btn-gold btn-sm" style={{ flex: 1 }}>Edit</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showCreate && (
        <div className="modal-overlay" onClick={() => setShowCreate(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Create New Event</h2>
            <div className="form-group">
              <label className="form-label">Event Title</label>
              <input className="form-input" placeholder="Enter event title" value={newEvent.title} onChange={e => setNewEvent({ ...newEvent, title: e.target.value })} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-input" value={newEvent.category} onChange={e => setNewEvent({ ...newEvent, category: e.target.value })}>
                  <option value="">Select category</option>
                  {CATEGORIES.map(c => <option key={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Price</label>
                <input className="form-input" type="number" placeholder="0 for free" value={newEvent.price} onChange={e => setNewEvent({ ...newEvent, price: e.target.value })} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Date</label>
                <input className="form-input" type="date" value={newEvent.date} onChange={e => setNewEvent({ ...newEvent, date: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Time</label>
                <input className="form-input" type="time" value={newEvent.time} onChange={e => setNewEvent({ ...newEvent, time: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Location</label>
              <input className="form-input" placeholder="Venue name" value={newEvent.location} onChange={e => setNewEvent({ ...newEvent, location: e.target.value })} />
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowCreate(false)}>Cancel</button>
              <button className="btn btn-gold" onClick={() => setShowCreate(false)}>Create Event</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Bookings() {
  const [search, setSearch] = useState("");
  const filtered = BOOKINGS.filter(b =>
    b.customer.toLowerCase().includes(search.toLowerCase()) ||
    b.event.toLowerCase().includes(search.toLowerCase()) ||
    b.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Bookings</h1>
          <p className="page-subtitle">View and manage all ticket bookings</p>
        </div>
        <button className="btn btn-gold">Export Data</button>
      </div>

      <div className="stats-row stats-4">
        {[
          { label: "Total Bookings", value: 7, bg: "rgba(78,205,196,0.2)", color: teal },
          { label: "Confirmed", value: 5, bg: "rgba(78,205,196,0.2)", color: teal },
          { label: "Pending", value: 1, bg: "rgba(251,191,36,0.2)", color: "#FBBf24" },
          { label: "Total Revenue", value: "2,890", bg: "rgba(212,160,23,0.2)", color: gold },
        ].map((s, i) => (
          <div key={i} className="stat-card" style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 20px" }}>
            <div className="stat-icon" style={{ background: s.bg, margin: 0, color: s.color, fontSize: 22 }}></div>
            <div>
              <div style={{ fontFamily: "Syne, sans-serif", fontSize: i === 3 ? 18 : 26, fontWeight: 700, color: i === 3 ? gold : "#fff" }}>{s.value}</div>
              <div style={{ fontSize: 12, color: textSecondary }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="search-row">
        <div className="search-box">
          <input placeholder="Search by booking ID, user, or event..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <button className="btn btn-outline btn-sm">Filters</button>
      </div>

      <div className="table-wrap">
        <table>
          <thead><tr>
            <th>Booking ID</th><th>Customer</th><th>Event</th><th>Event Date</th><th>Tickets</th><th>Amount</th><th>Status</th>
          </tr></thead>
          <tbody>
            {filtered.map(b => (
              <tr key={b.id}>
                <td>
                  <div className="booking-id">{b.id}</div>
                  <div className="booking-date">{b.date}</div>
                </td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div className="avatar">{b.initials}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{b.customer}</div>
                      <div style={{ fontSize: 11, color: textSecondary }}>{b.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ fontSize: 13 }}>{b.event}</td>
                <td style={{ fontSize: 13 }}>{b.date}</td>
                <td>{b.tickets}</td>
                <td style={{ fontWeight: 600 }}>{b.amount > 0 ? b.amount.toLocaleString() : "Free"}</td>
                <td><StatusBadge status={b.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16, fontSize: 13, color: textSecondary }}>
        <span>Showing 1 to {filtered.length} of {filtered.length} bookings</span>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-outline btn-sm">Previous</button>
          <button className="btn btn-gold btn-sm">1</button>
          <button className="btn btn-outline btn-sm">Next</button>
        </div>
      </div>
    </div>
  );
}

function CategoriesPage() {
  const [showAdd, setShowAdd] = useState(false);
  const total = CATEGORIES.reduce((s, c) => s + c.events, 0);
  const catData = CATEGORIES.map(c => ({ value: c.events, color: c.color }));

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Categories</h1>
          <p className="page-subtitle">Organize your events by categories</p>
        </div>
        <button className="btn btn-gold" onClick={() => setShowAdd(true)}>+ Add Category</button>
      </div>

      <div className="stats-row stats-3">
        {[
          { label: "Total Categories", value: 6, color: textPrimary },
          { label: "Total Events", value: 71, color: textPrimary },
          { label: "Total Revenue", value: "191,000", color: gold },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div style={{ fontSize: 13, color: textSecondary, marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontFamily: "Syne, sans-serif", fontSize: 28, fontWeight: 700, color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="search-row">
        <div className="search-box">
          <input placeholder="Search categories..." />
        </div>
      </div>

      <div className="cat-grid" style={{ marginBottom: 24 }}>
        {CATEGORIES.map(cat => {
          const pct = Math.round((cat.events / total) * 100);
          return (
            <div key={cat.id} className="cat-card">
              <div className="cat-icon-wrap" style={{ background: cat.color + "25" }}></div>
              <div className="cat-name">{cat.name}</div>
              <div className="cat-desc">{cat.description}</div>
              <div className="cat-stat-row">
                <span style={{ color: textSecondary, fontSize: 13 }}>Active Events</span>
                <span style={{ fontWeight: 700 }}>{cat.events}</span>
              </div>
              <div className="cat-stat-row">
                <span style={{ color: textSecondary, fontSize: 13 }}>Total Revenue</span>
                <span className="cat-revenue">{cat.revenue.toLocaleString()}</span>
              </div>
              <div className="cat-progress" style={{ background: border }}>
                <div style={{ height: "100%", borderRadius: 2, background: cat.color, width: `${pct}%` }} />
              </div>
              <div style={{ fontSize: 11, color: textSecondary, marginTop: 6 }}>{pct}% of total events</div>
            </div>
          );
        })}
      </div>

      <div className="card">
        <div className="section-title">Category Distribution</div>
        <div className="donut-chart">
          <div className="donut-wrap">
            <DonutChart data={catData} size={160} />
          </div>
          <div className="donut-legend">
            {CATEGORIES.map(c => (
              <div key={c.id} className="legend-item">
                <div className="legend-dot" style={{ background: c.color }} />
                <span>{c.name} ({c.events})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showAdd && (
        <div className="modal-overlay" onClick={() => setShowAdd(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Add Category</h2>
            <div className="form-group"><label className="form-label">Name</label><input className="form-input" placeholder="Category name" /></div>
            <div className="form-group"><label className="form-label">Description</label><input className="form-input" placeholder="Brief description" /></div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowAdd(false)}>Cancel</button>
              <button className="btn btn-gold" onClick={() => setShowAdd(false)}>Add Category</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function UsersPage() {
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const filtered = USERS.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));
  const growthData = [
    { label: "Sep", value: 1 }, { label: "Oct", value: 2 }, { label: "Nov", value: 3 },
    { label: "Dec", value: 4 }, { label: "Jan", value: 5 }, { label: "Feb", value: 6 },
    { label: "Mar", value: 7 }, { label: "Apr", value: 7 },
  ];
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">Manage your registered users and customers</p>
        </div>
        <button className="btn btn-gold" onClick={() => setShowAdd(true)}>+ Add User</button>
      </div>

      <div className="stats-row stats-4">
        {[
          { label: "Total Users", value: 7, change: "+12%" },
          { label: "Active Users", value: 6, change: "+8%" },
          { label: "Total Bookings", value: 69, change: "+23%" },
          { label: "Total Revenue", value: "26,950", change: "+18%" },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div style={{ fontSize: 13, color: textSecondary, marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontFamily: "Syne, sans-serif", fontSize: i === 3 ? 18 : 26, fontWeight: 700, color: i === 3 ? gold : "#fff" }}>{s.value}</div>
            <div style={{ fontSize: 12, color: teal, marginTop: 4 }}>{s.change}</div>
          </div>
        ))}
      </div>

      <div className="search-row">
        <div className="search-box">
          <input placeholder="Search users by name, email, or phone..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <button className="btn btn-outline btn-sm">Filters</button>
      </div>

      <div className="users-grid" style={{ marginBottom: 20 }}>
        {filtered.slice(0, 6).map(u => (
          <div key={u.id} className="user-card">
            <div className="user-header">
              <div className="avatar" style={{ width: 44, height: 44, fontSize: 15 }}>{u.initials}</div>
              <div>
                <div className="user-info"><h3>{u.name}</h3></div>
                <StatusBadge status={u.status} />
              </div>
            </div>
            <div className="user-meta">{u.email}</div>
            <div className="user-meta">{u.phone}</div>
            <div className="user-meta">Joined {u.joined}</div>
            <div className="user-stats">
              <div>
                <div className="user-stat-label">Total Bookings</div>
                <div className="user-stat-value">{u.bookings}</div>
              </div>
              <div>
                <div className="user-stat-label">Total Spent</div>
                <div className="user-stat-value gold">{u.spent.toLocaleString()}</div>
              </div>
            </div>
            <div style={{ fontSize: 12, color: textSecondary, marginBottom: 12 }}>Last active: {u.lastActive}</div>
            <div className="user-actions">
              <button className="btn btn-outline btn-sm" style={{ flex: 1 }}>View Profile</button>
              <button className="btn btn-gold btn-sm" style={{ flex: 1 }}>Message</button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length > 6 && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {filtered.slice(6).map(u => (
            <div key={u.id} className="user-card">
              <div className="user-header">
                <div className="avatar" style={{ width: 44, height: 44, fontSize: 15 }}>{u.initials}</div>
                <div>
                  <h3 style={{ fontSize: 15, fontWeight: 600 }}>{u.name}</h3>
                  <StatusBadge status={u.status} />
                </div>
              </div>
              <div className="user-meta">{u.email}</div>
              <div className="user-meta">{u.phone}</div>
              <div className="user-stats">
                <div><div className="user-stat-label">Total Bookings</div><div className="user-stat-value">{u.bookings}</div></div>
                <div><div className="user-stat-label">Total Spent</div><div className="user-stat-value gold">{u.spent.toLocaleString()}</div></div>
              </div>
              <div className="user-actions">
                <button className="btn btn-outline btn-sm" style={{ flex: 1 }}>View Profile</button>
                <button className="btn btn-gold btn-sm" style={{ flex: 1 }}>Message</button>
              </div>
            </div>
          ))}
          <div className="card">
            <div className="section-title">User Growth Trend</div>
            <BarChart data={growthData} color={gold} />
          </div>
        </div>
      )}

      {showAdd && (
        <div className="modal-overlay" onClick={() => setShowAdd(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Add New User</h2>
            <div className="form-row">
              <div className="form-group"><label className="form-label">First Name</label><input className="form-input" placeholder="First name" /></div>
              <div className="form-group"><label className="form-label">Last Name</label><input className="form-input" placeholder="Last name" /></div>
            </div>
            <div className="form-group"><label className="form-label">Email</label><input className="form-input" placeholder="email@example.com" /></div>
            <div className="form-group"><label className="form-label">Phone</label><input className="form-input" placeholder="+20 10 0000 0000" /></div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowAdd(false)}>Cancel</button>
              <button className="btn btn-gold" onClick={() => setShowAdd(false)}>Add User</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SupportPage() {
  const [search, setSearch] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const filtered = TICKETS.filter(t =>
    t.user.toLowerCase().includes(search.toLowerCase()) ||
    t.subject.toLowerCase().includes(search.toLowerCase()) ||
    t.id.toLowerCase().includes(search.toLowerCase())
  );
  const responseData = [
    { label: "Mon", value: 24 }, { label: "Tue", value: 18 }, { label: "Wed", value: 15 },
    { label: "Thu", value: 12 }, { label: "Fri", value: 8 }, { label: "Sat", value: 6 }, { label: "Sun", value: 4 },
  ];
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Support</h1>
          <p className="page-subtitle">Manage customer support tickets and inquiries</p>
        </div>
      </div>

      <div className="stats-row stats-4">
        {[
          { label: "Total Tickets", value: 6, bg: "rgba(212,160,23,0.2)" },
          { label: "Open", value: 3, bg: "rgba(251,191,36,0.2)" },
          { label: "In Progress", value: 2, bg: "rgba(96,165,250,0.2)" },
          { label: "Resolved", value: 1, bg: "rgba(74,222,128,0.2)" },
        ].map((s, i) => (
          <div key={i} className="stat-card" style={{ display: "flex", gap: 16, alignItems: "center", padding: "16px 20px" }}>
            <div className="stat-icon" style={{ background: s.bg, margin: 0, fontSize: 22 }}></div>
            <div>
              <div style={{ fontFamily: "Syne, sans-serif", fontSize: 26, fontWeight: 700 }}>{s.value}</div>
              <div style={{ fontSize: 12, color: textSecondary }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="search-row">
        <div className="search-box">
          <input placeholder="Search tickets by ID, user, or subject..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <button className="btn btn-outline btn-sm">Filters</button>
      </div>

      <div className="table-wrap" style={{ marginBottom: 24 }}>
        <table>
          <thead><tr>
            <th>Ticket ID</th><th>User</th><th>Subject</th><th>Category</th><th>Priority</th><th>Status</th><th>Messages</th><th>Actions</th>
          </tr></thead>
          <tbody>
            {filtered.map(t => (
              <tr key={t.id}>
                <td>
                  <div style={{ color: gold, fontWeight: 600, fontSize: 12 }}>{t.id}</div>
                  <div style={{ fontSize: 11, color: textSecondary }}>{t.date}</div>
                </td>
                <td>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{t.user}</div>
                  <div style={{ fontSize: 11, color: textSecondary }}>{t.email}</div>
                </td>
                <td style={{ fontSize: 13, maxWidth: 160 }}>{t.subject}</td>
                <td><span style={{ background: surface2, padding: "3px 8px", borderRadius: 6, fontSize: 11 }}>{t.category}</span></td>
                <td><span className={`priority-${t.priority.toLowerCase()}`} style={{ fontSize: 13, fontWeight: 600 }}>{t.priority}</span></td>
                <td><StatusBadge status={t.status} /></td>
                <td style={{ fontSize: 13 }}>{t.messages}</td>
                <td>
                  <button className="btn btn-gold btn-sm" onClick={() => setReplyTo(t)}>Reply</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="section-title">Quick Response Templates</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
          {[
            { title: "Technical Issue – Ticket Download", desc: "Standard response for ticket download problems" },
            { title: "Refund Process", desc: "Explain refund policy and timeline" },
            { title: "Ticket Transfer", desc: "Instructions for transferring tickets" },
          ].map((t, i) => (
            <div key={i} style={{ background: surface2, padding: "16px", borderRadius: 10, cursor: "pointer" }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{t.title}</div>
              <div style={{ fontSize: 12, color: textSecondary }}>{t.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="section-title">Average Response Time (Hours)</div>
        <BarChart data={responseData} color={gold} />
      </div>

      {replyTo && (
        <div className="modal-overlay" onClick={() => setReplyTo(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Reply to {replyTo.user}</h2>
            <div style={{ background: surface2, padding: 14, borderRadius: 10, marginBottom: 16 }}>
              <div style={{ fontSize: 12, color: textSecondary, marginBottom: 4 }}>{replyTo.id} — {replyTo.subject}</div>
              <div style={{ fontSize: 13 }}>Category: {replyTo.category} | Priority: {replyTo.priority}</div>
            </div>
            <div className="form-group">
              <label className="form-label">Your Reply</label>
              <textarea className="form-input" rows={5} placeholder="Type your response here..." style={{ resize: "vertical" }} />
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setReplyTo(null)}>Cancel</button>
              <button className="btn btn-gold" onClick={() => setReplyTo(null)}>Send Reply</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FeedbackPage() {
  const ratingCounts = [3, 2, 1, 0, 0];
  const ratingColors = ["#4ADE80", "#4ECDC4", "#FBBf24", "#F87171", "#9CA3AF"];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Feedback</h1>
          <p className="page-subtitle">Customer reviews and ratings for your events</p>
        </div>
      </div>

      <div className="stats-row stats-4">
        {[
          { label: "Average Rating", value: "4.3", bg: "rgba(212,160,23,0.2)" },
          { label: "Total Reviews", value: "6", bg: "rgba(96,165,250,0.2)" },
          { label: "Positive Feedback", value: "83%", bg: "rgba(74,222,128,0.2)" },
          { label: "vs Last Month", value: "+18%", bg: "rgba(78,205,196,0.2)" },
        ].map((s, i) => (
          <div key={i} className="stat-card" style={{ display: "flex", gap: 16, alignItems: "center", padding: "16px 20px" }}>
            <div className="stat-icon" style={{ background: s.bg, margin: 0, fontSize: 22 }}></div>
            <div>
              <div style={{ fontFamily: "Syne, sans-serif", fontSize: 24, fontWeight: 700, color: i === 0 ? gold : "#fff" }}>{s.value}</div>
              <div style={{ fontSize: 12, color: textSecondary }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="section-title">Rating Distribution</div>
        {[5, 4, 3, 2, 1].map((r, i) => (
          <div key={r} className="rating-row">
            <div className="rating-label">{r}</div>
            <div className="rating-bar-bg">
              <div className="rating-bar-fill" style={{ width: `${(ratingCounts[i] / 6) * 100}%`, background: ratingColors[i] }} />
            </div>
            <div className="rating-count">{ratingCounts[i]} reviews</div>
          </div>
        ))}
      </div>

      <div className="search-row">
        <div className="search-box">
          <input placeholder="Search feedback by user, event, or keywords..." />
        </div>
      </div>

      <div className="feedback-list">
        {FEEDBACK.map(f => (
          <div key={f.id} className="feedback-card">
            <div className="feedback-header">
              <div className="feedback-user">
                <div className="avatar">{f.initials}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{f.user}</div>
                  <div style={{ fontSize: 12, color: textSecondary }}>{f.email}</div>
                  <div className="feedback-event">{f.event}</div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <Stars rating={f.rating} />
                <div style={{ fontSize: 11, color: textSecondary, marginTop: 4 }}>{f.date}</div>
              </div>
            </div>
            <p className="feedback-text">{f.comment}</p>
            <div className="feedback-footer">
              <div className="helpful-btns">
                <button className="helpful-btn">Helpful ({f.helpful})</button>
                <button className="helpful-btn">Not Helpful</button>
              </div>
              <span style={{ background: surface2, padding: "3px 10px", borderRadius: 6, fontSize: 11, color: textSecondary }}>{f.tag}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <div className="section-title">Feedback Trends</div>
        <div style={{ display: "flex", gap: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ position: "relative", width: 90, height: 90 }}>
              <DonutChart data={[{ value: 83, color: teal }, { value: 17, color: border }]} size={90} />
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700 }}>83%</div>
            </div>
            <div style={{ fontSize: 12, color: textSecondary }}>Overall Sentiment<br /><span style={{ color: teal, fontWeight: 600 }}>Positive</span></div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 32px" }}>
            <div>
              <div style={{ fontSize: 12, color: textSecondary, marginBottom: 6 }}>Top Mentions</div>
              {[["Excellent Service", "45%"], ["Great Atmosphere", "38%"], ["Value for Money", "32%"], ["Well Organized", "28%"]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                  <span>{k}</span><span style={{ color: teal }}>{v}</span>
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontSize: 12, color: textSecondary, marginBottom: 6 }}>Areas to Improve</div>
              {[["Parking", "18%"], ["Queue Times", "15%"], ["Seating", "12%"], ["Start Time", "10%"]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                  <span>{k}</span><span style={{ color: "#F87171" }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SiteContentPage() {
  const [navItems, setNavItems] = useState(NAV_ITEMS);
  const [showAddBanner, setShowAddBanner] = useState(false);
  const [editingPage, setEditingPage] = useState(null);

  const toggleNav = (id) => {
    setNavItems(items => items.map(item => item.id === id ? { ...item, visible: !item.visible } : item));
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Site Content</h1>
          <p className="page-subtitle">Manage pages, banners, and website content</p>
        </div>
        <button className="btn btn-gold">+ Add Content</button>
      </div>

      <div className="stats-row stats-4">
        {[
          { label: "Total Pages", value: "6" },
          { label: "Total Views", value: "33,249" },
          { label: "Active Banners", value: "3" },
          { label: "Avg. Page Load", value: "1.2s", color: gold },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div style={{ fontFamily: "Syne, sans-serif", fontSize: 26, fontWeight: 700, color: s.color || "#fff" }}>{s.value}</div>
            <div style={{ fontSize: 12, color: textSecondary, marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div className="section-title" style={{ marginBottom: 0 }}>Website Pages</div>
            <button className="btn btn-outline btn-sm">Page Settings</button>
          </div>
          <div className="page-list">
            {SITE_PAGES.map(p => (
              <div key={p.id} className="page-item">
                <div className="page-item-left">
                  <div className="page-globe"></div>
                  <div>
                    <div className="page-title-text">{p.title}</div>
                    <div className="page-meta">Type: {p.type} · Modified: {p.modified}</div>
                  </div>
                </div>
                <div className="page-right">
                  <div className="page-views">{p.views.toLocaleString()}</div>
                  <StatusBadge status={p.status} />
                  <button className="helpful-btn" onClick={() => setEditingPage(p)} style={{ fontSize: 13 }}>Edit</button>
                  <button className="helpful-btn" style={{ fontSize: 13, color: "#F87171" }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="section-title">Navigation Menu</div>
          <p style={{ fontSize: 13, color: textSecondary, marginBottom: 16 }}>Toggle visibility of navigation items on the landing page.</p>
          {navItems.map(item => (
            <div key={item.id} className="nav-item-row">
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{item.label}</div>
                <div style={{ fontSize: 11, color: textSecondary }}>{item.href}</div>
              </div>
              <button className={`toggle ${item.visible ? "on" : "off"}`} onClick={() => toggleNav(item.id)} />
            </div>
          ))}
          <button className="btn btn-gold btn-sm" style={{ marginTop: 8 }}>+ Add Nav Item</button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div className="section-title" style={{ marginBottom: 0 }}>Active Banners & Promotions</div>
          <button className="btn btn-outline btn-sm" onClick={() => setShowAddBanner(true)}>+ Create Banner</button>
        </div>
        {[
          { title: "Summer Festival 2026", location: "Homepage Hero", ctr: "22.46%", clicks: 3421, impressions: 15234 },
          { title: "Early Bird Discount", location: "Events Page", ctr: "19.73%", clicks: 892, impressions: 4521 },
          { title: "Newsletter Signup", location: "Footer", ctr: "10.00%", clicks: 1234, impressions: 12341 },
        ].map((b, i) => (
          <div key={i} className="banner-row">
            <div style={{ width: 40, height: 40, background: surface, borderRadius: 8, marginRight: 14 }}></div>
            <div className="banner-info">
              <div className="banner-title">{b.title}</div>
              <div className="banner-meta">Location: {b.location} &nbsp; CTR: <span style={{ color: gold }}>{b.ctr}</span></div>
            </div>
            <div className="banner-stats">
              <div className="banner-stat"><div className="banner-stat-val">{b.clicks.toLocaleString()}</div><div className="banner-stat-label">Clicks</div></div>
              <div className="banner-stat"><div className="banner-stat-val teal">{b.impressions.toLocaleString()}</div><div className="banner-stat-label">Impressions</div></div>
              <StatusBadge status="Active" />
              <button className="helpful-btn" style={{ fontSize: 13 }}>Edit</button>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="section-title">SEO Performance</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
          {[
            { label: "Organic Traffic", value: "24,521", sub: "+15% vs last month", color: teal },
            { label: "Search Keywords", value: "142", sub: "+8 new keywords", color: textPrimary },
            { label: "Avg. Page Score", value: "87/100", sub: "+3 points improved", color: gold },
          ].map((s, i) => (
            <div key={i}>
              <div style={{ fontSize: 13, color: textSecondary }}>{s.label}</div>
              <div style={{ fontFamily: "Syne, sans-serif", fontSize: 26, fontWeight: 700, color: s.color, margin: "6px 0" }}>{s.value}</div>
              <div style={{ fontSize: 12, color: teal }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {showAddBanner && (
        <div className="modal-overlay" onClick={() => setShowAddBanner(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Create Banner</h2>
            <div className="form-group"><label className="form-label">Title</label><input className="form-input" placeholder="Banner title" /></div>
            <div className="form-group"><label className="form-label">Location</label>
              <select className="form-input"><option>Homepage Hero</option><option>Events Page</option><option>Footer</option></select>
            </div>
            <div className="form-group"><label className="form-label">Link URL</label><input className="form-input" placeholder="https://..." /></div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowAddBanner(false)}>Cancel</button>
              <button className="btn btn-gold" onClick={() => setShowAddBanner(false)}>Create</button>
            </div>
          </div>
        </div>
      )}

      {editingPage && (
        <div className="modal-overlay" onClick={() => setEditingPage(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Edit Page: {editingPage.title}</h2>
            <div className="form-group"><label className="form-label">Page Title</label><input className="form-input" defaultValue={editingPage.title} /></div>
            <div className="form-group"><label className="form-label">Page Type</label><input className="form-input" defaultValue={editingPage.type} /></div>
            <div className="form-group"><label className="form-label">Status</label>
              <select className="form-input" defaultValue={editingPage.status}><option>Published</option><option>Draft</option><option>Archived</option></select>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setEditingPage(null)}>Cancel</button>
              <button className="btn btn-gold" onClick={() => setEditingPage(null)}>Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);

  return (
    <div style={{
      minHeight: "100vh", background: bg, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", padding: 24,
    }}>
      <div style={{ fontFamily: "Syne, sans-serif", fontSize: 40, fontWeight: 800, marginBottom: 40, letterSpacing: -1 }}>
        <span style={{ color: gold }}>Wave</span>{" "}
        <span style={{ color: "#fff" }}>Ticket</span>
      </div>
      <div style={{ width: "100%", maxWidth: 480, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ background: surface, border: `1px solid ${gold}`, borderRadius: 12, padding: "14px 18px" }}>
          <input
            style={{ background: "none", border: "none", outline: "none", color: "#fff", width: "100%", fontSize: 15, fontFamily: "DM Sans, sans-serif" }}
            placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)}
          />
        </div>
        <div style={{ background: surface, border: `1px solid ${gold}`, borderRadius: 12, padding: "14px 18px", display: "flex", alignItems: "center" }}>
          <input
            type={showPw ? "text" : "password"}
            style={{ background: "none", border: "none", outline: "none", color: "#fff", flex: 1, fontSize: 15, fontFamily: "DM Sans, sans-serif" }}
            placeholder="Password" value={password} onChange={e => setPassword(e.target.value)}
          />
          <button onClick={() => setShowPw(!showPw)} style={{ background: "none", border: "none", cursor: "pointer", color: gold, fontSize: 13 }}>
            {showPw ? "Hide" : "Show"}
          </button>
        </div>
        <button
          className="btn btn-gold"
          style={{ padding: "14px", fontSize: 16, borderRadius: 12, marginTop: 8 }}
          onClick={() => onLogin()}
        >
          Sign In
        </button>
      </div>
    </div>
  );
}

const NAV = [
  { id: "dashboard", label: "Dashboard" },
  { id: "events", label: "Events" },
  { id: "bookings", label: "Bookings" },
  { id: "categories", label: "Categories" },
  { id: "users", label: "Users" },
  { id: "support", label: "Support" },
  { id: "feedback", label: "Feedback" },
  { id: "site-content", label: "Site Content" },
];

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard");

  if (!loggedIn) return (
    <>
      <style>{css}</style>
      <Login onLogin={() => setLoggedIn(true)} />
    </>
  );

  const pages = {
    dashboard: <Dashboard />,
    events: <Events />,
    bookings: <Bookings />,
    categories: <CategoriesPage />,
    users: <UsersPage />,
    support: <SupportPage />,
    feedback: <FeedbackPage />,
    "site-content": <SiteContentPage />,
  };

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <aside className="sidebar">
          <div className="logo"><span>Wave</span> <span>Ticket</span></div>
          <nav className="nav">
            {NAV.map(n => (
              <button key={n.id} className={`nav-item ${page === n.id ? "active" : ""}`} onClick={() => setPage(n.id)}>
                {n.label}
              </button>
            ))}
          </nav>
          <div className="sidebar-footer">
            <button className="logout-btn" onClick={() => setLoggedIn(false)}>Logout</button>
          </div>
        </aside>
        <main className="main">{pages[page]}</main>
      </div>
    </>
  );
}