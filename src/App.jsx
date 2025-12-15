import React from "react";
import { motion } from "framer-motion";
import {
  Plane,
  Hotel,
  Coffee,
  MapPin,
  AlertTriangle,
  Users,
  Calendar,
  CreditCard,
} from "lucide-react";

export default function App() {
  return (
   <div
  style={{
    minHeight: "100vh",
    background:
      "linear-gradient(to bottom, rgba(11,18,32,0.95), rgba(14,26,43,0.9) 40%, rgba(0,0,0,0.95) 100%), url('/world-map.png') center / cover no-repeat",
    color: "#e5e7eb",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont",
  }}
>

      {/* HERO */}
      <section style={{ padding: "96px 24px", textAlign: "center" }}>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4rem)",
            fontWeight: 700,
          }}
        >
          Английский для путешествий
        </motion.h1>

        <p
          style={{
            maxWidth: 720,
            margin: "24px auto 0",
            color: "#94a3b8",
            fontSize: "1.125rem",
          }}
        >
          Курс, который помогает детям уверенно говорить по-английски за
          границей — от аэропорта до новых друзей в путешествиях.
        </p>
      </section>

      {/* ABOUT */}
      <section style={{ maxWidth: 960, margin: "0 auto", padding: "48px 24px" }}>
        <p style={{ fontSize: "1.05rem", lineHeight: 1.7 }}>
          Мечтаете, чтобы ваш ребёнок свободно общался за границей — от заказа
          кофе до поиска утраченного чемодана? Этот курс учит реальному
          разговорному английскому, который пригодится в отпуске, поездках и
          будущих путешествиях.
        </p>
      </section>

      {/* FOR WHO */}
      <section
        style={{
          maxWidth: 960,
          margin: "0 auto",
          padding: "48px 24px",
          display: "grid",
          gap: 16,
        }}
      >
        <h2>📌 Для кого курс</h2>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <Badge text="4–5 класс" />
          <Badge text="6–8 класс" />
        </div>
      </section>

      {/* PROGRAM */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px" }}>
        <h2 style={{ marginBottom: 32 }}>📚 Программа курса</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 20,
          }}
        >
          <Card icon={<Plane />} title="Аэропорт без стресса" />
          <Card icon={<Hotel />} title="В отеле" />
          <Card icon={<Coffee />} title="Кафе и рестораны" />
          <Card icon={<MapPin />} title="Ориентирование" />
          <Card icon={<AlertTriangle />} title="Экстренные случаи" />
          <Card icon={<Users />} title="Дружба в путешествиях" />
        </div>
      </section>

      {/* DETAILS */}
      <section
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "48px 24px",
          display: "grid",
          gap: 24,
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        }}
      >
        <Info icon={<Calendar />} title="Расписание">
          Четверг 15:00 — 4–5 класс<br />
          Пятница 15:30 — 6–8 класс
        </Info>

        <Info icon={<CreditCard />} title="Стоимость">
          Полный курс: 12 000 ₽<br />
          1 урок: 1 300 ₽
        </Info>

        <Info title="Формат">
          Маленькие группы до 6 детей<br />
          Уровень A2–B1 по окончании
        </Info>
      </section>

      {/* CTA */}
      <section style={{ padding: "96px 24px", textAlign: "center" }}>
        <button
          style={{
            fontSize: "1.25rem",
            padding: "20px 56px",
            borderRadius: 18,
            border: "none",
            cursor: "pointer",
            color: "#000",
            background:
              "linear-gradient(90deg, #2dd4bf 0%, #fbbf24 100%)",
            boxShadow: "0 0 40px rgba(45,212,191,.35)",
          }}
        >
          Записаться на курс
        </button>
      </section>
    </div>
  );
}

/* ===== Components ===== */

function Card({ icon, title }) {
  return (
    <div
      style={{
        padding: 24,
        borderRadius: 20,
        background: "rgba(15,23,42,.65)",
        boxShadow: "0 10px 30px rgba(0,0,0,.4)",
      }}
    >
      <div style={{ color: "#2dd4bf", marginBottom: 12 }}>{icon}</div>
      <strong>{title}</strong>
    </div>
  );
}

function Info({ icon, title, children }) {
  return (
    <div
      style={{
        padding: 24,
        borderRadius: 20,
        background: "rgba(15,23,42,.65)",
      }}
    >
      {icon && <div style={{ color: "#fbbf24", marginBottom: 12 }}>{icon}</div>}
      <strong>{title}</strong>
      <p style={{ marginTop: 8, color: "#cbd5f5" }}>{children}</p>
    </div>
  );
}

function Badge({ text }) {
  return (
    <span
      style={{
        padding: "10px 18px",
        borderRadius: 999,
        background: "rgba(45,212,191,.15)",
        color: "#5eead4",
        fontWeight: 500,
      }}
    >
      {text}
    </span>
  );
}
