<div align="center">

# 🎮 CS:S Server Dashboard

### Real-time Counter-Strike: Source Server Monitoring

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Python](https://img.shields.io/badge/Python-3.7+-green.svg)](https://www.python.org/)
[![React](https://img.shields.io/badge/React-18+-61DAFB.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5+-646CFF.svg)](https://vitejs.dev/)

![Dashboard Preview](image.png)

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Usage](#-usage) • [API](#-api-reference) • [Contributing](#-contributing)

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🔴 Real-time Monitoring
- Live server status updates
- Player count tracking
- Current map display
- Auto-refresh every 30 seconds

### 👥 Player Management
- Detailed player statistics
- Score-based rankings
- Connection time tracking
- Country identification

</td>
<td width="50%">

### 🎮 Steam Integration
- Steam profile linking
- Steam ID detection
- Bot identification
- SourceTV recognition

### 🎨 Modern Interface
- Dark/Light theme toggle
- Responsive design
- Smooth animations
- Glass-morphism effects

</td>
</tr>
</table>

---

## 🎬 Demo

<div align="center">

### Watch the Dashboard in Action

https://github.com/SyntX34/GetServerInfo/demo.mp4

*Experience the full feature set and interface*

</div>

---

## 📸 Screenshots

<div align="center">

<img src="image.png" alt="Dashboard Light Mode" width="48%">
<img src="image1.png" alt="Dashboard Dark Mode" width="48%">

*Dashboard showcasing both light and dark themes with real-time player data*

</div>

---

## 🚀 Installation

### Prerequisites

```bash
Python 3.7+
Node.js 16+
npm or yarn
```

### Quick Start

<details>
<summary><b>📦 Backend Setup</b></summary>

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Start the Flask server**
   ```bash
   python app.py
   ```
   
   ✅ Backend running at `http://localhost:5000`

</details>

<details>
<summary><b>⚛️ Frontend Setup</b></summary>

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install Node dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   
   ✅ Frontend running at `http://localhost:5173`

</details>

<details>
<summary><b>🐳 Docker Deployment (Alternative)</b></summary>

**Backend Container:**
```bash
cd backend
docker build -t css-dashboard-backend .
docker run -p 5000:5000 css-dashboard-backend
```

**Frontend Container:**
```bash
cd frontend
docker build -t css-dashboard-frontend .
docker run -p 80:80 css-dashboard-frontend
```

</details>

---

## 💻 Usage

### Getting Started

1. **Open the dashboard** in your browser at `http://localhost:5173`
2. **Enter your server details:**
   - Server IP address
   - Server port
   - RCON password (optional - for enhanced features)
3. **Click "Refresh"** or wait for automatic updates

### Example Configuration

```yaml
Server IP: 5.135.143.217
Port: 27035
RCON Password: [optional]
```

---

## 📡 API Reference

### `GET /status`

Retrieve comprehensive server status and player information.

#### Request Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `ip` | string | ✅ Yes | Server IP address |
| `port` | integer | ✅ Yes | Server port number |
| `rcon_password` | string | ❌ No | RCON password for enhanced data |

#### Response Example

```json
{
  "server_name": "Awesome CSS Server",
  "map": "de_dust2",
  "game": "Counter-Strike: Source",
  "player_count": 12,
  "max_players": 24,
  "players": [
    {
      "id": 1,
      "name": "PlayerName",
      "score": 15,
      "time": "25m 30s",
      "time_seconds": 1530,
      "steamid": "STEAM_0:1:12345678",
      "country": "US",
      "steam": true,
      "steam64": "76561198012345678",
      "steam_profile": "https://steamcommunity.com/profiles/76561198012345678",
      "player_type": "Steam"
    }
  ]
}
```

---

## 🏗️ Technical Architecture

<table>
<tr>
<td width="50%">

### Backend Stack
- **Framework:** Flask (Python)
- **Protocols:** A2S, RCON
- **Features:**
  - Efficient caching system
  - SteamID conversion
  - Real-time queries
  - Error handling

</td>
<td width="50%">

### Frontend Stack
- **Framework:** React 18+
- **Build Tool:** Vite
- **Styling:** TailwindCSS
- **Icons:** Lucide React
- **Features:**
  - Auto-refresh polling
  - Theme switching
  - Responsive layout

</td>
</tr>
</table>

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Fork** the repository ``https://github.com/SyntX34/GetServerInfo.git``
2. **Create** a feature branch
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit** your changes
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push** to the branch
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open** a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

<div align="center">

**Primary Developer:** [SyntX34](https://github.com/SyntX34)

Special thanks to all contributors who have helped improve this dashboard!

---

<sub>Built with ❤️ for the Counter-Strike: Source community</sub>

</div>