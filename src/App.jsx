
import { useState } from "react";
import "./App.css";

const initialStudents = [
  { id: 1, name: "Ananya", room: "101", phone: "9876543210", fee: 5000, paid: 5000 },
  { id: 2, name: "Sneha", room: "101", phone: "9876543211", fee: 5000, paid: 2500 },
  { id: 3, name: "Priya", room: "102", phone: "9876543212", fee: 5000, paid: 0 },
  { id: 4, name: "Kavya", room: "103", phone: "9876543213", fee: 5000, paid: 5000 },
  { id: 5, name: "Harika", room: "104", phone: "9876543214", fee: 5000, paid: 0 },
  { id: 6, name: "Divya", room: "105", phone: "9876543215", fee: 5000, paid: 2500 },
];

const roomPhotos = [
  { number: "101", capacity: 3, image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=900" },
  { number: "102", capacity: 3, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900" },
  { number: "103", capacity: 2, image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900" },
  { number: "104", capacity: 3, image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900" },
  { number: "105", capacity: 2, image: "https://images.unsplash.com/photo-1617104678098-de229db51175?w=900" },
  { number: "106", capacity: 3, image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=900" },
];

const weeklyMenu = {
  Tiffin: {
    icon: "🥞",
    days: [
      ["Monday", "Idli, Sambar, Chutney"],
      ["Tuesday", "Plain Dosa, Chutney"],
      ["Wednesday", "Poori, Potato Curry"],
      ["Thursday", "Upma, Chutney"],
      ["Friday", "Pesarattu, Ginger Chutney"],
      ["Saturday", "Pongal, Sambar"],
      ["Sunday", "Masala Dosa, Chutney"],
    ],
  },
  Lunch: {
    icon: "🍛",
    days: [
      ["Monday", "Rice, Dal, Beans Curry, Rasam"],
      ["Tuesday", "Rice, Sambar, Potato Fry"],
      ["Wednesday", "Rice, Tomato Pappu, Cabbage Curry"],
      ["Thursday", "Rice, Sambar, Ladies Finger Fry"],
      ["Friday", "Rice, Dal, Egg Curry"],
      ["Saturday", "Veg Pulao, Raita"],
      ["Sunday", "Rice, Chicken Curry / Veg Curry"],
    ],
  },
  "Evening Snacks": {
    icon: "☕",
    days: [
      ["Monday", "Tea and Biscuits"],
      ["Tuesday", "Onion Bajji"],
      ["Wednesday", "Tea and Puffs"],
      ["Thursday", "Samosa"],
      ["Friday", "Punugulu"],
      ["Saturday", "Tea and Mixture"],
      ["Sunday", "Bonda"],
    ],
  },
  Dinner: {
    icon: "🌙",
    days: [
      ["Monday", "Chapati, Vegetable Curry"],
      ["Tuesday", "Rice, Dal, Fry"],
      ["Wednesday", "Dosa, Sambar, Chutney"],
      ["Thursday", "Rice, Rasam, Potato Curry"],
      ["Friday", "Chapati, Paneer Curry"],
      ["Saturday", "Tomato Rice, Raita"],
      ["Sunday", "Pulao, Raita"],
    ],
  },
};

const facilities = [
  {
    name: "Comfortable Rooms",
    detail: "Clean and comfortable shared accommodation.",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900",
  },
  {
    name: "Dining Area",
    detail: "A common place for daily meals.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",
  },
  {
    name: "Study Space",
    detail: "A quiet place for studying and reading.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900",
  },
  {
    name: "Wi-Fi",
    detail: "Internet access for study and daily use.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
  },
];

const menuItems = [
  { name: "Overview", icon: "▦" },
  { name: "Students", icon: "♙" },
  { name: "Rooms", icon: "⌂" },
  { name: "Fee Management", icon: "₹" },
  { name: "Food Menu", icon: "☷" },
  { name: "Facilities", icon: "✧" },
  { name: "Settings", icon: "⚙" },
];

function getStatus(student) {
  if (student.paid >= student.fee) return "Paid";
  if (student.paid > 0) return "Partial";
  return "Pending";
}

function App() {
  const [started, setStarted] = useState(false);
  const [students, setStudents] = useState(initialStudents);
  const [activePage, setActivePage] = useState("Overview");
  const [showAddForm, setShowAddForm] = useState(false);
  const [expandedMeal, setExpandedMeal] = useState("Tiffin");
  const [menuData, setMenuData] = useState(() =>
    Object.fromEntries(
      Object.entries(weeklyMenu).map(([meal, data]) => [
        meal,
        { ...data, days: data.days.map(([day, dishes]) => [day, dishes]) },
      ])
    )
  );
  const [editingMenu, setEditingMenu] = useState(false);
  const [newStudent, setNewStudent] = useState({
    name: "",
    room: "101",
    phone: "",
    fee: "5000",
  });

  const totalStudents = students.length;
  const paidCount = students.filter((s) => getStatus(s) === "Paid").length;
  const pendingCount = students.filter((s) => getStatus(s) !== "Paid").length;
  const totalCollected = students.reduce((sum, s) => sum + s.paid, 0);
  const totalPending = students.reduce(
    (sum, s) => sum + Math.max(0, s.fee - s.paid),
    0
  );

  const roomCount = (room) =>
    students.filter((s) => s.room === room).length;

  const availableRooms = roomPhotos.filter(
    (room) => roomCount(room.number) < room.capacity
  );

  const availableBeds = roomPhotos.reduce(
    (sum, room) => sum + Math.max(0, room.capacity - roomCount(room.number)),
    0
  );

  const updateStudent = (id, changes) => {
    setStudents((current) =>
      current.map((student) =>
        student.id === id ? { ...student, ...changes } : student
      )
    );
  };

  const deleteStudent = (student) => {
    const confirmed = window.confirm(
      `Delete ${student.name}'s record? This will also update room occupancy and fee totals.`
    );
    if (!confirmed) return;
    setStudents((current) =>
      current.filter((item) => item.id !== student.id)
    );
  };

  const updateMenuDish = (meal, dayIndex, dishes) => {
    setMenuData((current) => ({
      ...current,
      [meal]: {
        ...current[meal],
        days: current[meal].days.map(([day, oldDishes], index) =>
          index === dayIndex ? [day, dishes] : [day, oldDishes]
        ),
      },
    }));
  };

  const addStudent = (e) => {
    e.preventDefault();

    if (!newStudent.name.trim() || !newStudent.phone.trim()) {
      alert("Please enter student name and phone number.");
      return;
    }

    if (availableRooms.length === 0) {
      alert("No vacant beds are available.");
      return;
    }

    const selectedRoom = roomPhotos.find(
      (room) => room.number === newStudent.room
    );

    if (
      !selectedRoom ||
      roomCount(newStudent.room) >= selectedRoom.capacity
    ) {
      alert("This room is full. Please select an available room.");
      return;
    }

    const nextStudents = [
      ...students,
      {
        id: Date.now(),
        name: newStudent.name.trim(),
        room: newStudent.room,
        phone: newStudent.phone.trim(),
        fee: Number(newStudent.fee),
        paid: 0,
      },
    ];

    setStudents(nextStudents);

    const nextAvailableRoom = roomPhotos.find((room) => {
      const occupied = nextStudents.filter(
        (student) => student.room === room.number
      ).length;
      return occupied < room.capacity;
    });

    setNewStudent({
      name: "",
      room: nextAvailableRoom?.number || "",
      phone: "",
      fee: "5000",
    });

    setShowAddForm(false);
  };

  const markPaid = (student) => {
    updateStudent(student.id, { paid: student.fee });
  };

  const openAddForm = () => {
    const firstAvailableRoom = roomPhotos.find(
      (room) => roomCount(room.number) < room.capacity
    );

    setNewStudent((current) => ({
      ...current,
      room: firstAvailableRoom?.number || "",
    }));

    setShowAddForm(true);
  };

  if (!started) {
    return (
      <div className="welcome-screen">
        <div className="welcome-doodle doodle-one">✿</div>
        <div className="welcome-doodle doodle-two">♡</div>
        <div className="welcome-doodle doodle-three">✦</div>
        <div className="welcome-doodle doodle-four">☁</div>
        <div className="welcome-doodle doodle-five">✧</div>

        <div className="welcome-card">
          <div className="welcome-logo">M</div>
          <span className="welcome-label">A LITTLE SPACE, A LOT OF CARE</span>
          <h1>Hi Karthik! <span>♡</span></h1>
          <h2>Welcome to MSR Women's PG</h2>
          <p>
            Your little space to manage everything beautifully.
          </p>
          <button
            className="start-button"
            onClick={() => setStarted(true)}
          >
            Let's get started <span>→</span>
          </button>
          <div className="welcome-bottom">Made with care · MSR Women's PG</div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">M</div>
          <div>
            <h2>MSR Women's PG</h2>
            <span>Stay • Comfort • Care</span>
          </div>
        </div>

        <div className="side-label">YOUR WORKSPACE ✿</div>

        <nav className="nav-menu">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <span className="nav-symbol">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">♡ ✦</div>
            <strong>You're doing great!</strong>
            <p>One little step at a time. Keep your PG running smoothly.</p>
          </div>
          <div className="sidebar-footer">
            © 2026 MSR Women's PG
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <div className="top-eyebrow">
              MSR WOMEN'S PG / OWNER SPACE
            </div>
            <h1>{activePage}</h1>
          </div>

          <div className="owner-profile">
            <div className="owner-avatar">K</div>
            <div>
              <strong>Karthik</strong>
              <span>PG Owner ♡</span>
            </div>
          </div>
        </header>

        {activePage === "Overview" && (
          <section className="page-section">
            <div className="welcome-banner">
              <div className="banner-decoration-left">✿</div>
              <div className="banner-content">
                <span className="banner-small">A LOVELY DAY TO YOU, KARTHIK ♡</span>
                <h2>Manage your PG with ease.</h2>
                <p>Here's what's happening at MSR Women's PG today.</p>
              </div>
              <div className="banner-decoration">☁</div>
              <div className="banner-sparkle">✦</div>
            </div>

            <div className="section-heading">
              <div>
                <h2>Your PG at a glance ✿</h2>
                <p>A little overview of your management space.</p>
              </div>
            </div>

            <div className="stats-grid">
              <StatCard icon="♙" label="Total Students" value={totalStudents} color="green" />
              <StatCard icon="♡" label="Fees Paid" value={paidCount} color="pink" />
              <StatCard icon="◷" label="Pending Payments" value={pendingCount} color="orange" />
              <StatCard icon="₹" label="Total Collection" value={`₹${totalCollected.toLocaleString("en-IN")}`} color="purple" />
            </div>

            <div className="dashboard-grid">
              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Recent Students</h3>
                    <p>Your latest resident details</p>
                  </div>
                  <button
                    className="text-button"
                    onClick={() => setActivePage("Students")}
                  >
                    View all →
                  </button>
                </div>
                <StudentTable students={students.slice(0, 5)} compact />
              </div>

              <div className="panel collection-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Fee Summary</h3>
                    <p>Your payment overview</p>
                  </div>
                  <span className="summary-icon">₹</span>
                </div>
                <div className="summary-amount">
                  ₹{totalCollected.toLocaleString("en-IN")}
                </div>
                <span className="muted-text">Total collected</span>
                <div className="summary-line">
                  <span>Pending amount</span>
                  <strong>₹{totalPending.toLocaleString("en-IN")}</strong>
                </div>
                <div className="summary-line">
                  <span>Paid students</span>
                  <strong>{paidCount} / {totalStudents}</strong>
                </div>
                <button
                  className="primary-button full-button"
                  onClick={() => setActivePage("Fee Management")}
                >
                  Manage Fees →
                </button>
              </div>
            </div>

            <div className="quick-note">
              <span>🌷</span>
              <div>
                <strong>A little reminder</strong>
                <p>You have {availableBeds} vacant beds across your rooms.</p>
              </div>
              <button
                className="text-button"
                onClick={() => setActivePage("Rooms")}
              >
                View rooms →
              </button>
            </div>
          </section>
        )}

        {activePage === "Students" && (
          <section className="page-section">
            <div className="section-heading">
              <div>
                <h2>Student Management</h2>
                <p>Manage resident information and room allocation.</p>
              </div>
              <button className="primary-button" onClick={openAddForm}>
                + Add Student
              </button>
            </div>

            <div className="stats-grid small-stats">
              <StatCard icon="♙" label="Total Students" value={totalStudents} color="green" />
              <StatCard icon="♡" label="Paid" value={paidCount} color="pink" />
              <StatCard icon="◷" label="Pending / Partial" value={pendingCount} color="orange" />
            </div>

            <div className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Student Details</h3>
                  <p>All registered residents</p>
                </div>
                <span className="soft-tag">{totalStudents} residents</span>
              </div>
              <StudentTable students={students} onDelete={deleteStudent} />
            </div>
          </section>
        )}

        {activePage === "Rooms" && (
          <section className="page-section">
            <div className="section-heading">
              <div>
                <h2>Rooms & Occupancy</h2>
                <p>Room availability and current residents.</p>
              </div>
            </div>

            <div className="stats-grid small-stats">
              <StatCard icon="⌂" label="Total Rooms" value={roomPhotos.length} color="green" />
              <StatCard icon="♙" label="Occupied Beds" value={totalStudents} color="pink" />
              <StatCard icon="✿" label="Available Beds" value={availableBeds} color="orange" />
            </div>

            <div className="photo-grid room-grid">
              {roomPhotos.map((room) => {
                const occupied = roomCount(room.number);
                const available = Math.max(0, room.capacity - occupied);

                return (
                  <article className="photo-card room-card" key={room.number}>
                    <img src={room.image} alt={`Shared PG room ${room.number}`} />
                    <div className="photo-card-content">
                      <div className="room-title-row">
                        <h3>Room {room.number}</h3>
                        <span className={`status-pill ${available === 0 ? "status-full" : "status-available"}`}>
                          {available === 0 ? "Full" : "Available"}
                        </span>
                      </div>
                      <div className="room-details">
                        <span>{occupied} / {room.capacity} beds occupied</span>
                        <strong>{available} available</strong>
                      </div>
                      <div className="occupancy-track">
                        <div style={{ width: `${Math.min(100, (occupied / room.capacity) * 100)}%` }} />
                      </div>
                      <p className="room-residents">
                        {students
                          .filter((s) => s.room === room.number)
                          .map((s) => s.name)
                          .join(", ") || "No students assigned"}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {activePage === "Fee Management" && (
          <section className="page-section">
            <div className="section-heading">
              <div>
                <h2>Fee Management</h2>
                <p>Track monthly fees and payment status.</p>
              </div>
            </div>

            <div className="stats-grid">
              <StatCard icon="₹" label="Collected Amount" value={`₹${totalCollected.toLocaleString("en-IN")}`} color="green" />
              <StatCard icon="◷" label="Pending Amount" value={`₹${totalPending.toLocaleString("en-IN")}`} color="orange" />
              <StatCard icon="♡" label="Fully Paid" value={paidCount} color="pink" />
              <StatCard icon="♙" label="Students" value={totalStudents} color="purple" />
            </div>

            <div className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Payment Details</h3>
                  <p>Update each student's payment status.</p>
                </div>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Room</th>
                      <th>Total Fee</th>
                      <th>Paid</th>
                      <th>Balance</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student) => (
                      <tr key={student.id}>
                        <td><strong>{student.name}</strong></td>
                        <td>{student.room}</td>
                        <td>₹{student.fee.toLocaleString("en-IN")}</td>
                        <td>₹{student.paid.toLocaleString("en-IN")}</td>
                        <td>₹{Math.max(0, student.fee - student.paid).toLocaleString("en-IN")}</td>
                        <td><StatusBadge status={getStatus(student)} /></td>
                        <td>
                          {getStatus(student) === "Paid" ? (
                            <span className="paid-label">Completed ✓</span>
                          ) : (
                            <button
                              className="small-action"
                              onClick={() => markPaid(student)}
                            >
                              Mark Paid
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                    {students.length === 0 && (
                      <tr>
                        <td colSpan="7" className="empty-state">
                          No student records available.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {activePage === "Food Menu" && (
          <section className="page-section">
            <div className="section-heading">
              <div>
                <h2>Food Menu</h2>
                <p>Manage the weekly meal schedule at MSR Women's PG.</p>
              </div>
              <div className="menu-heading-actions">
                <span className="sample-label">Weekly Menu ✿</span>
                {!editingMenu && (
                  <button
                    className="primary-button"
                    onClick={() => setEditingMenu(true)}
                  >
                    Edit Menu
                  </button>
                )}
              </div>
            </div>

            <div className="food-intro">
              <div>
                <span className="banner-small">GOOD FOOD, GOOD DAYS ♡</span>
                <h2>Fresh meals, every day.</h2>
                <p>Tap a meal below to view the menu from Monday to Sunday.</p>
              </div>
              <div className="food-intro-icon">🍲</div>
            </div>

            {editingMenu && (
              <div className="panel menu-editor">
                <div className="panel-heading">
                  <div>
                    <h3>Edit Weekly Menu</h3>
                    <p>Update the dishes for each day.</p>
                  </div>
                </div>

                {Object.entries(menuData).map(([meal, data]) => (
                  <div className="menu-edit-meal" key={meal}>
                    <h4>{data.icon} {meal}</h4>
                    <div className="menu-edit-grid">
                      {data.days.map(([day, dishes], index) => (
                        <label className="menu-edit-row" key={day}>
                          <span>{day}</span>
                          <input
                            className="menu-edit-input"
                            value={dishes}
                            onChange={(e) =>
                              updateMenuDish(meal, index, e.target.value)
                            }
                            placeholder={`Enter ${day} ${meal.toLowerCase()}`}
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="editor-actions">
                  <button
                    className="secondary-button"
                    onClick={() => {
                      setMenuData(
                        Object.fromEntries(
                          Object.entries(weeklyMenu).map(([meal, data]) => [
                            meal,
                            {
                              ...data,
                              days: data.days.map(([day, dishes]) => [day, dishes]),
                            },
                          ])
                        )
                      );
                      setEditingMenu(false);
                    }}
                  >
                    Reset & Cancel
                  </button>
                  <button
                    className="primary-button"
                    onClick={() => setEditingMenu(false)}
                  >
                    Save Menu
                  </button>
                </div>
                <p className="menu-note">
                  Menu edits are temporary and reset when the page is refreshed.
                </p>
              </div>
            )}

            <div className="meal-list">
              {Object.entries(menuData).map(([meal, data]) => (
                <div
                  className={`meal-card ${expandedMeal === meal ? "meal-open" : ""}`}
                  key={meal}
                >
                  <button
                    className="meal-toggle"
                    onClick={() =>
                      setExpandedMeal(expandedMeal === meal ? "" : meal)
                    }
                    aria-expanded={expandedMeal === meal}
                  >
                    <span className="meal-icon">{data.icon}</span>
                    <span className="meal-name">
                      <strong>{meal}</strong>
                      <small>Weekly schedule · 7 days</small>
                    </span>
                    <span className="meal-chevron">
                      {expandedMeal === meal ? "−" : "+"}
                    </span>
                  </button>

                  {expandedMeal === meal && (
                    <div className="weekly-days">
                      {data.days.map(([day, dishes]) => (
                        <div className="day-row" key={day}>
                          <strong>{day}</strong>
                          <span>{dishes || "Menu to be announced"}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <p className="menu-note">
              * This is a sample menu for demonstration. Actual meals may vary.
            </p>
          </section>
        )}

        {activePage === "Facilities" && (
          <section className="page-section">
            <div className="section-heading">
              <div>
                <h2>Facilities</h2>
                <p>Comforts and amenities available at the PG.</p>
              </div>
            </div>

            <div className="photo-grid">
              {facilities.map((facility) => (
                <article className="photo-card" key={facility.name}>
                  <img src={facility.image} alt={facility.name} />
                  <div className="photo-card-content">
                    <h3>{facility.name}</h3>
                    <p>{facility.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {activePage === "Settings" && (
          <section className="page-section">
            <div className="section-heading">
              <div>
                <h2>Settings</h2>
                <p>PG information and management details.</p>
              </div>
            </div>

            <div className="panel settings-panel">
              <div className="settings-row">
                <span>PG Name</span>
                <strong>MSR Women's PG</strong>
              </div>
              <div className="settings-row">
                <span>Owner Name</span>
                <strong>Karthik</strong>
              </div>
              <div className="settings-row">
                <span>Website Type</span>
                <strong>Owner Management Demo</strong>
              </div>
              <div className="settings-row">
                <span>Student Records</span>
                <strong>{totalStudents} sample records</strong>
              </div>
              <div className="settings-row">
                <span>Monthly Fee Example</span>
                <strong>₹5,000</strong>
              </div>
              <div className="settings-row">
                <span>Available Beds</span>
                <strong>{availableBeds}</strong>
              </div>
            </div>

            <p className="menu-note">
              This is a demonstration website. Information is stored temporarily
              in the browser session.
            </p>
          </section>
        )}

        <footer className="main-footer">
          MSR Women's PG <span>♡</span> A Place to Stay, A Place to Belong.
        </footer>
      </main>

      {showAddForm && (
        <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <h2>Add New Student ✿</h2>
                <p>Enter the resident's details below.</p>
              </div>
              <button
                className="close-button"
                onClick={() => setShowAddForm(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={addStudent}>
              <label>Student Name</label>
              <input
                value={newStudent.name}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, name: e.target.value })
                }
                placeholder="Enter student name"
                required
              />

              <label>Phone Number</label>
              <input
                value={newStudent.phone}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, phone: e.target.value })
                }
                placeholder="Enter phone number"
                required
              />

              <label>Available Room</label>
              <select
                value={newStudent.room}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, room: e.target.value })
                }
                required
                disabled={availableRooms.length === 0}
              >
                {availableRooms.length === 0 ? (
                  <option value="">No vacant rooms available</option>
                ) : (
                  availableRooms.map((room) => (
                    <option key={room.number} value={room.number}>
                      Room {room.number} — {room.capacity - roomCount(room.number)} vacant bed(s)
                    </option>
                  ))
                )}
              </select>

              {availableRooms.length === 0 && (
                <p className="menu-note">All rooms are currently full.</p>
              )}

              <label>Monthly Fee (₹)</label>
              <input
                type="number"
                min="0"
                value={newStudent.fee}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, fee: e.target.value })
                }
                required
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShowAddForm(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="primary-button"
                  disabled={availableRooms.length === 0}
                >
                  Add Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <div>
        <p>{label}</p>
        <h2>{value}</h2>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  return (
    <span className={`status-pill status-${status.toLowerCase()}`}>
      {status}
    </span>
  );
}

function StudentTable({ students, compact = false, onDelete }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Room</th>
            {!compact && <th>Phone</th>}
            <th>Monthly Fee</th>
            <th>Paid</th>
            <th>Status</th>
            {onDelete && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td><strong>{student.name}</strong></td>
              <td>{student.room}</td>
              {!compact && <td>{student.phone}</td>}
              <td>₹{student.fee.toLocaleString("en-IN")}</td>
              <td>₹{student.paid.toLocaleString("en-IN")}</td>
              <td><StatusBadge status={getStatus(student)} /></td>
              {onDelete && (
                <td>
                  <button
                    className="delete-button"
                    onClick={() => onDelete(student)}
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
          {students.length === 0 && (
            <tr>
              <td
                colSpan={onDelete ? 7 : compact ? 5 : 6}
                className="empty-state"
              >
                No students added yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
