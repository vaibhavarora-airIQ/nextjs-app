"use client";

import React, { useState } from "react";
import {
  capitalize,
  truncate,
  slugify,
  unique,
  chunk,
  clamp,
  randomInt,
  formatDate,
  isWeekend,
  isValidEmail,
  isValidUrl,
  Card,
  Button,
  Badge,
} from "my-shared-utils";

export default function Home() {
  const [email, setEmail] = useState("");
  const [url, setUrl] = useState("");
  const [text, setText] = useState("");

  const handleEmailCheck = () => {
    alert(`${email} is ${isValidEmail(email) ? "valid" : "invalid"} email`);
  };

  const handleUrlCheck = () => {
    alert(`${url} is ${isValidUrl(url) ? "valid" : "invalid"} URL`);
  };

  const today = new Date();
  const randomNum = randomInt(1, 100);
  const clampedNum = clamp(randomNum, 10, 50);

  return (
    <main
      style={{
        padding: "2rem",
        fontFamily: "Arial, sans-serif",
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      <h1>Next.js Consumer App</h1>
      <p>This Next.js app uses shared utilities from GitHub via npm install</p>

      <div style={{ marginTop: "2rem" }}>
        <h2>String Utilities</h2>
        <div style={{ marginBottom: "1rem" }}>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text"
            style={{
              padding: "0.5rem",
              marginRight: "0.5rem",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
          <button
            onClick={() => alert(capitalize(text))}
            style={{
              padding: "0.5rem 1rem",
              margin: "0.25rem",
              cursor: "pointer",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
            }}
          >
            Capitalize
          </button>
          <button
            onClick={() => alert(truncate(text, 10))}
            style={{
              padding: "0.5rem 1rem",
              margin: "0.25rem",
              cursor: "pointer",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
            }}
          >
            Truncate
          </button>
          <button
            onClick={() => alert(slugify(text))}
            style={{
              padding: "0.5rem 1rem",
              margin: "0.25rem",
              cursor: "pointer",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
            }}
          >
            Slugify
          </button>
        </div>
      </div>

      <div style={{ marginTop: "2rem" }}>
        <h2>Validation Utilities</h2>
        <div style={{ marginBottom: "1rem" }}>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            style={{
              padding: "0.5rem",
              marginRight: "0.5rem",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
          <button
            onClick={handleEmailCheck}
            style={{
              padding: "0.5rem 1rem",
              margin: "0.25rem",
              cursor: "pointer",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
            }}
          >
            Check Email
          </button>
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter URL"
            style={{
              padding: "0.5rem",
              marginRight: "0.5rem",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
          <button
            onClick={handleUrlCheck}
            style={{
              padding: "0.5rem 1rem",
              margin: "0.25rem",
              cursor: "pointer",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
            }}
          >
            Check URL
          </button>
        </div>
      </div>

      <div style={{ marginTop: "2rem" }}>
        <h2>Number Utilities</h2>
        <p>Random number (1-100): {randomNum}</p>
        <p>Clamped (10-50): {clampedNum}</p>
      </div>

      <div style={{ marginTop: "2rem" }}>
        <h2>Date Utilities</h2>
        <p>Today: {formatDate(today)}</p>
        <p>Is weekend: {isWeekend(today) ? "Yes" : "No"}</p>
      </div>

      <div style={{ marginTop: "2rem" }}>
        <h2>Array Utilities</h2>
        <p>
          Unique from [1,2,2,3,3,4]:{" "}
          {JSON.stringify(unique([1, 2, 2, 3, 3, 4]))}
        </p>
        <p>
          Chunk [1,2,3,4,5] by 2: {JSON.stringify(chunk([1, 2, 3, 4, 5], 2))}
        </p>
      </div>

      <div style={{ marginTop: "2rem" }}>
        <h2>Shared React Components</h2>
        <div
          style={{
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
            marginBottom: "1rem",
          }}
        >
          <Card
            title="Default Card"
            variant="default"
            footer={
              <Button size="sm" onClick={() => alert("Default card clicked!")}>
                Action
              </Button>
            }
          >
            <p>This is a default card component from the shared package.</p>
          </Card>

          <Card
            title="Elevated Card"
            variant="elevated"
            footer={<Badge variant="success">New</Badge>}
          >
            <p>This card has an elevated shadow effect.</p>
          </Card>

          <Card title="Outlined Card" variant="outlined">
            <p>This card has an outlined border style.</p>
          </Card>
        </div>

        <div style={{ marginTop: "1rem" }}>
          <h3>Button Variants</h3>
          <div
            style={{
              display: "flex",
              gap: "0.5rem",
              flexWrap: "wrap",
              marginTop: "0.5rem",
            }}
          >
            <Button variant="primary" onClick={() => alert("Primary clicked")}>
              Primary
            </Button>
            <Button
              variant="secondary"
              onClick={() => alert("Secondary clicked")}
            >
              Secondary
            </Button>
            <Button variant="danger" onClick={() => alert("Danger clicked")}>
              Danger
            </Button>
            <Button variant="success" onClick={() => alert("Success clicked")}>
              Success
            </Button>
          </div>
        </div>

        <div style={{ marginTop: "1rem" }}>
          <h3>Badge Variants</h3>
          <div
            style={{
              display: "flex",
              gap: "0.5rem",
              flexWrap: "wrap",
              marginTop: "0.5rem",
            }}
          >
            <Badge variant="default">Default</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge variant="info">Info</Badge>
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: "2rem",
          padding: "1rem",
          backgroundColor: "#f0f0f0",
          borderRadius: "4px",
        }}
      >
        <h3>Installation in package.json:</h3>
        <pre
          style={{
            backgroundColor: "#fff",
            padding: "0.5rem",
            borderRadius: "4px",
            overflow: "auto",
          }}
        >
          {`"my-shared-utils": "github:your-username/my-shared-utils#main"`}
        </pre>
      </div>
    </main>
  );
}
