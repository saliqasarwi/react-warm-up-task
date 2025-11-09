import { useState } from 'react';
const MEMBERS = [
  { id: 1, name: "Carolien Bloeme", selected: false },
  { id: 2, name: "Sun Jun", selected: true },
  { id: 3, name: "Song Bao", selected: false },
  { id: 4, name: "Olivia Arribas", selected: true },
  { id: 5, name: "Boingkonksi Maldiana", selected: false },
  { id: 6, name: "Arina Belomestnykh", selected: true },
  { id: 7, name: "Jacqueline Likoki", selected: true },
];
// Title
function Title() {
  return (
    <h1 style={{
      fontSize: "18px",
      fontWeight: "700",
      color: "#850E35",
      textAlign: "left"
      ,marginBottom:"18px"
    }}>
      Add members to Front-end development team
    </h1>
  );
}

// SearchBar
function SearchBar({ searchText, onSearchChange }) {
  return (
    <div style={{ position: "relative", marginBottom: "16px" }}>
      <svg
        style={{
          position: "absolute",
          left: "14px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "18px",
          height: "18px",
          color: "#850E35"
        }}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          xmlns="http://www.w3.org/2000/svg"
          d="M11 6C13.7614 6 16 8.23858 16 11M16.6588 16.6549L21 21M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z"
          stroke="#000000"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <input
        type="text"
        placeholder="find members"
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
        style={{
          width: "100%",
          padding: "12px 16px 12px 44px",
          fontSize: "15px",
          color: "#850E35",
          backgroundColor: "#fff",
          border: "1px solid #850E35",
          borderRadius: "8px",
          outline: "none",
          boxSizing: "border-box"
        }}
      />
    </div>
  );
}

function PersonIcon() {
  return (
    <svg style={{ width: "20px", height: "20px", marginRight: "12px" }} fill="#92487A" viewBox="0 0 24 24">
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg style={{ width: "20px", height: "20px" }} fill="#10b981" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function CircleIcon() {
  return (
    <svg style={{ width: "20px", height: "20px" }} fill="none" stroke="#d1d5db" strokeWidth={2} viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
}

function MemberRow({ member, isSelected, onToggle }) {
  return (
    <label
      style={{
        display: "flex",
        alignItems: "center",
        padding: "12px 16px",
        marginBottom: "8px",
        backgroundColor: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        cursor: "pointer",
        transition: "background-color .15s ease"
      }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#FCE7EF")}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fff")}
      onClick={() => onToggle(member.id)}
    >
      <PersonIcon />
      <span style={{ flex: 1, fontSize: "15px", color: "#374151", fontWeight: "500" }}>
        {member.name}
      </span>
      {isSelected ? <CheckIcon /> : <CircleIcon />}
    </label>
  );
}

function MemberList({ members, selectedIds, onToggle }) {
  return (
    <div>
      {members.map((member) => (
        <MemberRow
          key={member.id}
          member={member}
          isSelected={selectedIds.includes(member.id)}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}

function Footer() {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "24px" }}>
      <button
        style={{
          padding: "10px 20px",
          fontSize: "14px",
          fontWeight: "500",
          borderRadius: "8px",
          border: "1px solid #d1d5db",
          backgroundColor: "transparent",
          color: "#6b7280",
          cursor: "pointer"
        }}
      >
        Cancel
      </button>
      <button
        style={{
          padding: "10px 20px",
          fontSize: "14px",
          fontWeight: "600",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#850E35",   
          color: "#fff",
          cursor: "pointer"
        }}
      >
        Save
      </button>
    </div>
  );
}

export default function TeamMemberAdder() {
  const [searchText, setSearchText] = useState("");
  const [selectedIds, setSelectedIds] = useState([2, 4, 6, 7]);

  const filtered = MEMBERS.filter((m) =>
    m.name.toLowerCase().includes(searchText.toLowerCase())
  );
  const toggle = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#FCF5EE",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "25px"
      }}
    >
      <div style={{ width: "100%", maxWidth: "420px" }}>
        <Title />
        <SearchBar searchText={searchText} onSearchChange={setSearchText} />
        <MemberList members={filtered} selectedIds={selectedIds} onToggle={toggle} />
        <Footer />
      </div>
    </div>
  );
}
