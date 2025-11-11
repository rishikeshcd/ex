import React, { useState } from "react";

export default function ContactsApp() {
  const [search, setSearch] = useState("");
  const [contacts] = useState(
    Array.from({ length: 5000 }, (_, i) => ({
      id: i,
      name: `User ${i}`,
      email: `user${i}@example.com`,
    }))
  );

  const filtered = contacts.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Contacts ({filtered.length})</h2>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search contacts..."
        style={{ padding: "8px", marginBottom: "10px", width: "100%" }}
      />
      <ul>
        {filtered.map((c) => (
          <Contact key={c.id} contact={c} />
        ))}
      </ul>
    </div>
  );
}

function Contact({ contact }) {
  console.count("Contact rendered");
  return (
    <li style={{ padding: "6px 0", borderBottom: "1px solid #eee" }}>
      <strong>{contact.name}</strong> – {contact.email}
    </li>
  );
}
