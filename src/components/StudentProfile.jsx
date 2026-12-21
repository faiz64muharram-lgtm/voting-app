function StudentProfile({ name, grade, role, skills = [], avatar, isActive }) {
  return (
    <div className="profile">
      <div className="profile-avatar">{avatar}</div>
      <h3>{name}</h3>
      <p className="profile-meta">
        Kelas {grade} · {role}
      </p>
      <span className={`profile-status ${isActive ? "on" : "off"}`}>
        {isActive ? "Aktif" : "Tidak aktif"}
      </span>
      <ul className="profile-skills">
        {skills.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </div>
  );
}

export default StudentProfile;
