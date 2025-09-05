/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:4000';

export default function App() {
  const [log, setLog] = useState<string[]>([]);

  const push = (x: string) => setLog((s) => [x, ...s]);

  // === FETCH ===
  async function callPublicFetch() {
    const res = await fetch(`${API}/public`);
    push(`(fetch) GET /public → ${res.status}`);
    push(`(fetch) X-RateLimit-Remaining: ${res.headers.get('X-RateLimit-Remaining')}`);
    push(await res.text());
  }

  async function loginNoCredsFetch() {
    const res = await fetch(`${API}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    push(`(fetch) POST /login (no credentials) → ${res.status}`);
    push(await res.text());
  }

  async function loginWithCredsFetch() {
    const res = await fetch(`${API}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({}),
    });
    push(`(fetch) POST /login (with credentials) → ${res.status}`);
    push(await res.text());
  }

  async function getPrivateNoCredsFetch() {
    const res = await fetch(`${API}/private`);
    push(`(fetch) GET /private (no credentials) → ${res.status}`);
    push(await res.text());
  }

  async function getPrivateWithCredsFetch() {
    const res = await fetch(`${API}/private`, { credentials: 'include' });
    push(`(fetch) GET /private (with credentials) → ${res.status}`);
    push(await res.text());
  }

  async function deleteWithCustomHeaderFetch() {
    const res = await fetch(`${API}/need-preflight`, {
      method: 'DELETE',
      headers: { 'X-Demo-Header': '1' },
    });
    push(`(fetch) DELETE /need-preflight → ${res.status}`);
    push(await res.text());
  }

  // === AXIOS ===
  async function callPublicAxios() {
    const res = await axios.get(`${API}/public`);
    push(`(axios) GET /public → ${res.status}`);
    push(`(axios) X-RateLimit-Remaining: ${res.headers['x-ratelimit-remaining']}`);
    push(JSON.stringify(res.data));
  }

  async function loginNoCredsAxios() {
    const res = await axios.post(`${API}/login`, {}, { withCredentials: false });
    push(`(axios) POST /login (no credentials) → ${res.status}`);
    push(JSON.stringify(res.data));
  }

  async function loginWithCredsAxios() {
    const res = await axios.post(`${API}/login`, {}, { withCredentials: true });
    push(`(axios) POST /login (with credentials) → ${res.status}`);
    push(JSON.stringify(res.data));
  }

  async function getPrivateNoCredsAxios() {
    try {
      const res = await axios.get(`${API}/private`, { withCredentials: false });
      push(`(axios) GET /private (no credentials) → ${res.status}`);
      push(JSON.stringify(res.data));
    } catch (err: any) {
      push(`(axios) GET /private (no credentials) → error: ${err.response?.status}`);
    }
  }

  async function getPrivateWithCredsAxios() {
    try {
      const res = await axios.get(`${API}/private`, { withCredentials: true });
      push(`(axios) GET /private (with credentials) → ${res.status}`);
      push(JSON.stringify(res.data));
    } catch (err: any) {
      push(`(axios) GET /private (with credentials) → error: ${err.response?.status}`);
    }
  }

  async function deleteWithCustomHeaderAxios() {
    const res = await axios.delete(`${API}/need-preflight`, {
      headers: { 'X-Demo-Header': '1' },
      withCredentials: true,
    });
    push(`(axios) DELETE /need-preflight → ${res.status}`);
    push(JSON.stringify(res.data));
  }

  return (
    <div style={{ fontFamily: 'system-ui', padding: 24, lineHeight: 1.4 }}>
      <h1>CORS demo (fetch + axios)</h1>
      <p>API: {API}</p>

      <h2>Public</h2>
      <div style={{ display: 'flex', gap: 10 }}>
        <button onClick={callPublicFetch}>GET /public (fetch)</button>
        <button onClick={callPublicAxios}>GET /public (axios)</button>
      </div>
      <h2>Login</h2>
      <div style={{ display: 'flex', gap: 10 }}>
        <button onClick={loginNoCredsFetch}>POST /login (fetch, no creds)</button>
        <button onClick={loginWithCredsFetch}>POST /login (fetch, with creds)</button>
        <button onClick={loginNoCredsAxios}>POST /login (axios, no creds)</button>
        <button onClick={loginWithCredsAxios}>POST /login (axios, with creds)</button>
      </div>
      <h2>Private</h2>
      <div style={{ display: 'flex', gap: 10 }}>
        <button onClick={getPrivateNoCredsFetch}>GET /private (fetch, no creds)</button>
        <button onClick={getPrivateWithCredsFetch}>GET /private (fetch, with creds)</button>
        <button onClick={getPrivateNoCredsAxios}>GET /private (axios, no creds)</button>
        <button onClick={getPrivateWithCredsAxios}>GET /private (axios, with creds)</button>
      </div>
      <h2>Preflight</h2>
      <div style={{ display: 'flex', gap: 10 }}>
        <button onClick={deleteWithCustomHeaderFetch}>DELETE /need-preflight (fetch)</button>
        <button onClick={deleteWithCustomHeaderAxios}>DELETE /need-preflight (axios)</button>
      </div>
      <h2>Console</h2>
      <pre
        style={{
          background: '#111',
          color: '#ddd',
          padding: 12,
          borderRadius: 8,
          maxHeight: 380,
          overflow: 'auto',
        }}
      >
        {log.join('\n\n')}
      </pre>
    </div>
  );
}
